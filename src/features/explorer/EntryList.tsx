import { useState } from "react";
import { useT } from "../../lib/i18n";
import type { Entry } from "../../lib/types";
import { TreeItem } from "./TreeItem";
import { arrangeEntries, useExplorerSettings } from "./useExplorerSettings";

type EntryListProps = {
  entries: Entry[];
  depth: number;
  dimmed: boolean;
};

export function EntryList({ entries, depth, dimmed }: EntryListProps) {
  const t = useT();
  const mode = useExplorerSettings((state) => state.ignored);
  const [groupOpen, setGroupOpen] = useState(false);
  const { shown, grouped } = arrangeEntries(entries, mode);

  return (
    <>
      {shown.map((entry) => (
        <TreeItem key={entry.path} entry={entry} depth={depth} dimmed={dimmed} />
      ))}
      {grouped.length > 0 && (
        <li>
          <button
            type="button"
            className="tree__item tree__ignored-group"
            aria-expanded={groupOpen}
            style={{ paddingLeft: `${8 + depth * 12}px` }}
            onClick={() => setGroupOpen(!groupOpen)}
          >
            <span className="tree__icon" aria-hidden="true">
              {groupOpen ? "▾" : "▸"}
            </span>
            {t("explorer.ignoredGroupLabel", { count: grouped.length })}
          </button>
          {groupOpen && (
            <ul className="tree">
              {grouped.map((entry) => (
                <TreeItem key={entry.path} entry={entry} depth={depth + 1} dimmed />
              ))}
            </ul>
          )}
        </li>
      )}
    </>
  );
}
