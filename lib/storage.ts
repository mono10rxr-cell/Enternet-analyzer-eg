import { UserProfile, DEFAULT_PROFILE } from "./types";

const STORAGE_KEY = "nettools_profile";
const SPEED_HISTORY_KEY = "nettools_speed_history";

export function loadProfile(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_PROFILE, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error("Failed to load profile:", error);
  }
  return DEFAULT_PROFILE;
}

export function saveProfile(profile: UserProfile): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error("Failed to save profile:", error);
  }
}

export interface SpeedHistoryEntry {
  download: number;
  upload: number;
  ping: number;
  timestamp: string;
}

export function loadSpeedHistory(): SpeedHistoryEntry[] {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(SPEED_HISTORY_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load speed history:", error);
  }
  return [];
}

export function saveSpeedResult(entry: SpeedHistoryEntry): void {
  if (typeof window === "undefined") return;
  
  try {
    const history = loadSpeedHistory();
    history.push(entry);
    // Keep only last 30 entries
    const trimmed = history.slice(-30);
    localStorage.setItem(SPEED_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error("Failed to save speed result:", error);
  }
}
