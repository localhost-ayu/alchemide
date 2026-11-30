use std::cmp::Ordering;
use std::collections::HashSet;
use std::path::Path;

use ignore::WalkBuilder;
use serde::Serialize;

#[derive(Debug, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Entry {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
    pub ignored: bool,
}

fn children(dir: &Path, respect_ignores: bool) -> Vec<ignore::DirEntry> {
    WalkBuilder::new(dir)
        .max_depth(Some(1))
        .hidden(false)
        .require_git(false)
        .standard_filters(respect_ignores)
        .hidden(false)
        .filter_entry(|entry| entry.file_name() != ".git")
        .build()
        .filter_map(|result| result.ok())
        .filter(|entry| entry.depth() == 1)
        .collect()
}

pub fn list_dir(dir: &Path) -> Vec<Entry> {
    let kept: HashSet<_> = children(dir, true)
        .into_iter()
        .map(|entry| entry.into_path())
        .collect();
    let mut entries: Vec<Entry> = children(dir, false)
        .into_iter()
        .map(|entry| Entry {
            name: entry.file_name().to_string_lossy().into_owned(),
            path: entry.path().to_string_lossy().into_owned(),
            is_dir: entry.file_type().is_some_and(|kind| kind.is_dir()),
            ignored: !kept.contains(entry.path()),
        })
        .collect();
    entries.sort_by(compare_entries);
    entries
}

pub const PROJECT_FILE_LIMIT: usize = 20_000;

#[derive(Debug, PartialEq, Serialize)]
pub struct ProjectFile {
    pub path: String,
    pub relative: String,
}

pub fn project_files(root: &Path, limit: usize) -> Vec<ProjectFile> {
    let walker = WalkBuilder::new(root)
        .hidden(false)
        .require_git(false)
        .filter_entry(|entry| entry.file_name() != ".git")
        .build();
    let mut files: Vec<ProjectFile> = walker
        .filter_map(|result| result.ok())
        .filter(|entry| entry.file_type().is_some_and(|kind| kind.is_file()))
        .filter_map(|entry| {
            let relative = entry.path().strip_prefix(root).ok()?;
            let relative = relative
                .components()
                .map(|part| part.as_os_str().to_string_lossy())
                .collect::<Vec<_>>()
                .join("/");
            Some(ProjectFile {
                path: entry.path().to_string_lossy().into_owned(),
                relative,
            })
        })
        .take(limit)
        .collect();
    files.sort_by(|a, b| a.relative.cmp(&b.relative));
    files
}

fn compare_entries(a: &Entry, b: &Entry) -> Ordering {
    b.is_dir
        .cmp(&a.is_dir)
        .then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase()))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;
    use tempfile::TempDir;

    fn names(entries: &[Entry]) -> Vec<&str> {
        entries.iter().map(|entry| entry.name.as_str()).collect()
    }

    fn ignored(entries: &[Entry]) -> Vec<&str> {
        entries
            .iter()
            .filter(|entry| entry.ignored)
            .map(|entry| entry.name.as_str())
            .collect()
    }

    fn project() -> TempDir {
        let dir = TempDir::new().expect("temp dir");
        fs::create_dir_all(dir.path().join("src/nested")).expect("src");
        fs::create_dir_all(dir.path().join("dist")).expect("dist");
        fs::create_dir_all(dir.path().join(".git")).expect(".git");
        fs::create_dir_all(dir.path().join(".github")).expect(".github");
        fs::write(dir.path().join(".gitignore"), "dist\n*.log\n").expect(".gitignore");
        fs::write(dir.path().join("README.md"), "").expect("readme");
        fs::write(dir.path().join("app.log"), "").expect("log");
        fs::write(dir.path().join("b.ts"), "").expect("b");
        fs::write(dir.path().join("src/main.ts"), "").expect("main");
        fs::write(dir.path().join("src/debug.log"), "").expect("debug");
        dir
    }

    #[test]
    fn lists_folders_first_then_files_by_name() {
        let dir = project();
        assert_eq!(
            names(&list_dir(dir.path())),
            [
                ".github",
                "dist",
                "src",
                ".gitignore",
                "app.log",
                "b.ts",
                "README.md"
            ]
        );
    }

    #[test]
    fn marks_gitignored_entries_and_hides_the_git_folder() {
        let dir = project();
        fs::write(dir.path().join(".env"), "SECRET=1").expect(".env");
        fs::write(dir.path().join(".gitignore"), "dist\n*.log\n.env\n").expect(".gitignore");
        let entries = list_dir(dir.path());
        assert_eq!(ignored(&entries), ["dist", ".env", "app.log"]);
        assert!(!names(&entries).contains(&".git"));
        assert!(entries
            .iter()
            .any(|entry| entry.name == "b.ts" && !entry.ignored));
    }

    #[test]
    fn applies_the_root_gitignore_inside_subfolders() {
        let dir = project();
        let entries = list_dir(&dir.path().join("src"));
        assert_eq!(names(&entries), ["nested", "debug.log", "main.ts"]);
        assert_eq!(ignored(&entries), ["debug.log"]);
    }

    #[test]
    fn lists_project_files_recursively_with_relative_paths() {
        let dir = project();
        let relative: Vec<String> = project_files(dir.path(), 100)
            .into_iter()
            .map(|file| file.relative)
            .collect();
        assert_eq!(relative, [".gitignore", "README.md", "b.ts", "src/main.ts"]);
    }

    #[test]
    fn stops_at_the_file_limit() {
        let dir = project();
        assert_eq!(project_files(dir.path(), 2).len(), 2);
    }

    #[test]
    fn marks_folders_and_keeps_full_paths() {
        let dir = project();
        let entries = list_dir(dir.path());
        let src = entries
            .iter()
            .find(|entry| entry.name == "src")
            .expect("src");
        assert!(src.is_dir);
        assert_eq!(Path::new(&src.path), dir.path().join("src"));
    }
}
