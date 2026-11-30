import { type MessageKey, useT } from "../../lib/i18n";
import { IGNORED_MODES, type IgnoredMode, useExplorerSettings } from "./useExplorerSettings";

const LABELS: Record<IgnoredMode, MessageKey> = {
  dim: "explorer.ignoredDim",
  group: "explorer.ignoredGroup",
  hide: "explorer.ignoredHide",
};

export function ExplorerSettings() {
  const t = useT();
  const ignored = useExplorerSettings((state) => state.ignored);
  const update = useExplorerSettings((state) => state.update);

  return (
    <section className="settings__section" aria-label={t("explorer.settings")}>
      <h3>{t("explorer.settings")}</h3>
      <label className="settings__field">
        <span>{t("explorer.ignoredFiles")}</span>
        <select
          value={ignored}
          onChange={(event) =>
            update({ ignored: IGNORED_MODES.find((mode) => mode === event.target.value) ?? "dim" })
          }
        >
          {IGNORED_MODES.map((mode) => (
            <option key={mode} value={mode}>
              {t(LABELS[mode])}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
