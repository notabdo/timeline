"use client";

import { useCallback, useEffect, useState } from "react";
import type { AppState, Preset, Task } from "@/lib/types";
import { defaultState, genId, loadState, saveState } from "@/lib/storage";

export function useAppState() {
  const [state, setState] = useState<AppState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const addTask = useCallback((task: Omit<Task, "id">) => {
    setState((s) => ({ ...s, tasks: [...s.tasks, { ...task, id: genId("task") }] }));
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) }));
  }, []);

  const addPreset = useCallback((preset: Omit<Preset, "id">) => {
    setState((s) => ({
      ...s,
      presets: [...s.presets, { ...preset, id: genId("preset") }],
    }));
  }, []);

  const updatePreset = useCallback((id: string, patch: Partial<Preset>) => {
    setState((s) => ({
      ...s,
      presets: s.presets.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  }, []);

  const deletePreset = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      presets: s.presets.filter((p) => p.id !== id),
      tasks: s.tasks.map((t) =>
        t.presetId === id ? { ...t, presetId: null } : t,
      ),
    }));
  }, []);

  return {
    state,
    hydrated,
    addTask,
    updateTask,
    deleteTask,
    addPreset,
    updatePreset,
    deletePreset,
  };
}
