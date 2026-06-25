import type { AppState, Preset } from "./types";

const STORAGE_KEY = "followup-timeline:v1";

export const DEFAULT_PRESETS: Preset[] = [
  { id: "preset-followup", name: "Follow up", durationMin: 15, color: "#3b82f6" },
  { id: "preset-call", name: "Call", durationMin: 30, color: "#22c55e" },
  { id: "preset-meeting", name: "Meeting", durationMin: 60, color: "#a855f7" },
  { id: "preset-break", name: "Break", durationMin: 15, color: "#f59e0b" },
];

export function defaultState(): AppState {
  return { presets: DEFAULT_PRESETS, tasks: [] };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      presets: parsed.presets?.length ? parsed.presets : DEFAULT_PRESETS,
      tasks: parsed.tasks ?? [],
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // تجاهل أخطاء التخزين (مثلاً الحجز ممتلئ)
  }
}

export function genId(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
