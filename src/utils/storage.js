import { Preferences } from "@capacitor/preferences";

// Preferences persists via native SharedPreferences on Android (and
// falls back to localStorage on web) — more durable than raw
// localStorage, which the OS can clear under storage pressure.
export async function getJSON(key, fallback) {
  const { value } = await Preferences.get({ key });
  if (value === null || value === undefined) return fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export async function setJSON(key, data) {
  await Preferences.set({ key, value: JSON.stringify(data) });
}

export async function remove(key) {
  await Preferences.remove({ key });
}
