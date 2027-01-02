import { storage } from "@/lib/storage";

// Guest mode: no sign-in, and data stays only in this browser.
const GUEST_KEY = "bms_guest";

export function isGuest(): boolean {
  return localStorage.getItem(GUEST_KEY) === "1";
}

export function startGuest() {
  localStorage.setItem(GUEST_KEY, "1");
}

/** Leaves guest mode and erases the guest's data from this browser. */
export function endGuest() {
  localStorage.removeItem(GUEST_KEY);
  storage.clearAll();
}
