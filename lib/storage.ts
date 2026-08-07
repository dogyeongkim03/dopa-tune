import type { AnalysisResult, CheckInData, FocusSession } from "@/types";

const STORAGE_KEYS = {
  checkIn: "dopa-checkin",
  analysis: "dopa-analysis",
  sessionDraft: "dopa-session-draft",
  sessions: "dopa-sessions",
} as const;

function canUseLocalStorage(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return Boolean(window.localStorage);
  } catch {
    return false;
  }
}

function readJson<T>(key: string): T | null {
  if (!canUseLocalStorage()) {
    return null;
  }

  try {
    const value = window.localStorage.getItem(key);

    if (!value) {
      return null;
    }

    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseLocalStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable or full. Keep the app usable.
  }
}

function removeItem(key: string): void {
  if (!canUseLocalStorage()) {
    return;
  }

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
}

export function saveCheckIn(data: CheckInData): void {
  writeJson(STORAGE_KEYS.checkIn, data);
}

export function getCheckIn(): CheckInData | null {
  return readJson<CheckInData>(STORAGE_KEYS.checkIn);
}

export function saveAnalysis(data: AnalysisResult): void {
  writeJson(STORAGE_KEYS.analysis, data);
}

export function getAnalysis(): AnalysisResult | null {
  return readJson<AnalysisResult>(STORAGE_KEYS.analysis);
}

export function saveSessionDraft(session: FocusSession): void {
  writeJson(STORAGE_KEYS.sessionDraft, session);
}

export function getSessionDraft(): FocusSession | null {
  return readJson<FocusSession>(STORAGE_KEYS.sessionDraft);
}

export function saveFinalSession(session: FocusSession): void {
  const sessions = getSessions();
  writeJson(STORAGE_KEYS.sessions, [session, ...sessions]);
}

export function getSessions(): FocusSession[] {
  const sessions = readJson<FocusSession[]>(STORAGE_KEYS.sessions);
  return Array.isArray(sessions) ? sessions : [];
}

export function clearCurrentSession(): void {
  removeItem(STORAGE_KEYS.checkIn);
  removeItem(STORAGE_KEYS.analysis);
  removeItem(STORAGE_KEYS.sessionDraft);
}
