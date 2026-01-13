/**
 * Utility functions for managing localStorage
 */

const SYBAU_ACCESS_KEY = "allowedToSybauPage";
const SHOW_SYBAU_KEY = "showSybau";

/**
 * Set whether the user is allowed to access the sybau page
 * Always sets to true (always allows access)
 */
export function setAllowedToSybauPage(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SYBAU_ACCESS_KEY, JSON.stringify(true));
  }
}

/**
 * Get whether the user is allowed to access the sybau page
 * @returns true if allowed, false if denied, null if not set
 */
export function getAllowedToSybauPage(): boolean | null {
  if (typeof window !== "undefined") {
    const value = localStorage.getItem(SYBAU_ACCESS_KEY);
    if (value === null) {
      return null;
    }
    try {
      return JSON.parse(value) as boolean;
    } catch {
      return null;
    }
  }
  return null;
}

export function setShowPopUp(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SHOW_SYBAU_KEY, JSON.stringify(true));
  }
}

export function getShowPopUp(): boolean | null {
  if (typeof window !== "undefined") {
    const value = localStorage.getItem(SHOW_SYBAU_KEY);
    if (value === null) {
      return null;
    }
    try {
      return JSON.parse(value) as boolean;
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Clear the show popup flag from localStorage
 */
export function clearShowPopUp(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SHOW_SYBAU_KEY);
  }
}