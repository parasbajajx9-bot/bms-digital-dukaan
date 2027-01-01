import { storage } from "@/lib/storage";

const GUEST_ACTIVE_KEY = "bms_guest_session_active";
const GUEST_SNAPSHOT_KEY = "bms_guest_shop_snapshot";

export function isGuestSessionActive(): boolean {
  return localStorage.getItem(GUEST_ACTIVE_KEY) === "true";
}

/** Start or resume a browser-only guest workspace without reusing owner data. */
export function startGuestSession(): void {
  if (isGuestSessionActive()) return;

  const savedGuestSnapshot = localStorage.getItem(GUEST_SNAPSHOT_KEY);
  storage.clearAll();

  if (savedGuestSnapshot) {
    try {
      storage.restoreSnapshot(JSON.parse(savedGuestSnapshot), false);
    } catch {
      localStorage.removeItem(GUEST_SNAPSHOT_KEY);
    }
  }

  if (!localStorage.getItem(GUEST_SNAPSHOT_KEY)) {
    localStorage.setItem(GUEST_SNAPSHOT_KEY, JSON.stringify(storage.getSnapshot()));
  }

  localStorage.setItem(GUEST_ACTIVE_KEY, "true");
  window.dispatchEvent(new Event("shop-settings-updated"));
  window.dispatchEvent(new Event("inventory-updated"));
}

/** Save guest work separately, then clear the active workspace before owner auth. */
export function prepareForOwnerAuth(): void {
  if (!isGuestSessionActive()) return;

  localStorage.setItem(GUEST_SNAPSHOT_KEY, JSON.stringify(storage.getSnapshot()));
  localStorage.removeItem(GUEST_ACTIVE_KEY);
  storage.clearAll();
}

/** End guest mode while preserving its browser-only data for the next visit. */
export function endGuestSession(): void {
  prepareForOwnerAuth();
}
