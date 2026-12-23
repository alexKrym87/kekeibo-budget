/* Kakeibo Budget — backup module
 * Local backup/export/import for the existing localStorage key "kakeibo".
 * Cloud sync is intentionally not simulated here; connect a real backend only
 * after the user creates/configures a private project and credentials.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "kakeibo";
  const FORMAT = "kakeibo-budget-backup";
  const VERSION = 1;

  function downloadBackup() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("Локальные данные Kakeibo не найдены.");
    let data;
    try { data = JSON.parse(raw); }
    catch { throw new Error("Текущие данные повреждены и не могут быть экспортированы."); }

    const backup = {
      format: FORMAT,
      version: VERSION,
      createdAt: new Date().toISOString(),
      app: "Kakeibo Budget",
      data
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `kakeibo-backup-${date}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function restoreBackup(file) {
    if (!file) throw new Error("Файл резервной копии не выбран.");
    const parsed = JSON.parse(await file.text());
    if (!parsed || parsed.format !== FORMAT || parsed.version !== VERSION || !Object.prototype.hasOwnProperty.call(parsed, "data")) {
      throw new Error("Формат резервной копии не распознан или не поддерживается.");
    }
    const confirmed = window.confirm(
      "Восстановить резервную копию? Текущие локальные данные будут заменены. Перед продолжением рекомендуется экспортировать текущую копию."
    );
    if (!confirmed) return false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed.data));
    window.location.reload();
    return true;
  }

  window.KakeiboBackup = Object.freeze({ downloadBackup, restoreBackup });
})();