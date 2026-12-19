/**
 * FlashMe Japan - Storage & USB Data Export/Import Manager
 * Handles local storage persistence and JSON file save/load for USB portability.
 */

const STORAGE_KEY = 'flashme_japan_app_data_v1';

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/**
 * Keeps only well-formed sections of saved data, so a damaged or hand-edited
 * save can never stop the app from starting.
 */
function sanitize(data) {
  if (!isPlainObject(data)) return null;
  const clean = {};
  if (isPlainObject(data.srs)) clean.srs = data.srs;
  if (isPlainObject(data.gamification)) clean.gamification = data.gamification;
  if (typeof data.theme === 'string') clean.theme = data.theme;
  if (typeof data.lastSaved === 'string') clean.lastSaved = data.lastSaved;
  return clean;
}

export function loadStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return sanitize(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to parse stored local data:', err);
    return null;
  }
}

export function saveStoredData(data) {
  try {
    const fullData = {
      ...data,
      lastSaved: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fullData));
    return true;
  } catch (err) {
    console.error('Failed to save data to localStorage:', err);
    return false;
  }
}

/**
 * Downloads full app progress as a JSON file directly onto the USB drive
 */
export function exportProgressToJSON(srsData, gamificationData) {
  const exportPayload = {
    appName: 'FlashMe Japan',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    srs: srsData,
    gamification: gamificationData
  };

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `flashme_japan_backup_${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Reads an imported JSON file and restores app state
 */
export function importProgressFromJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!isPlainObject(data) || data.appName !== 'FlashMe Japan' || !isPlainObject(data.srs) || !isPlainObject(data.gamification)) {
          reject(new Error('Invalid FlashMe Japan backup file format.'));
          return;
        }
        const clean = sanitize(data);
        saveStoredData(clean);
        resolve(clean);
      } catch (err) {
        reject(new Error('Failed to parse backup JSON file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsText(file);
  });
}
