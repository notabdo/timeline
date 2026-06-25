"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/timeline/Timeline";
import { TaskDialog } from "@/components/forms/TaskDialog";
import { PresetsDialog } from "@/components/forms/PresetsDialog";
import { useAppState } from "@/hooks/useAppState";
import { buildLayout } from "@/lib/layout";
import { formatDuration } from "@/lib/time";
import type { Task } from "@/lib/types";

const MIN_PX = 32;
const MAX_PX = 600;
const ZOOM_FACTOR = 1.4;

export default function Home() {
  const {
    state,
    hydrated,
    addTask,
    updateTask,
    deleteTask,
    addPreset,
    updatePreset,
    deletePreset,
  } = useAppState();

  const [pxPerHour, setPxPerHour] = useState(64);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [presetsDialogOpen, setPresetsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const totalOverlap = useMemo(() => {
    const { overlaps } = buildLayout(state.tasks);
    return overlaps.reduce((sum, o) => sum + o.durationMin, 0);
  }, [state.tasks]);

  const openAdd = () => {
    setEditingTask(null);
    setTaskDialogOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setTaskDialogOpen(true);
  };

  const handleSubmit = (data: Omit<Task, "id">) => {
    if (editingTask) updateTask(editingTask.id, data);
    else addTask(data);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 p-3 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">متابعة المهام</h1>
          <p className="text-sm text-muted-foreground">
            {state.tasks.length} مهمة
            {totalOverlap > 0 && (
              <span className="text-red-600">
                {" "}· تقاطع إجمالي {formatDuration(totalOverlap)}
              </span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-border p-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setPxPerHour((v) => Math.max(MIN_PX, Math.round(v / ZOOM_FACTOR)))}
              aria-label="تصغير"
            >
              −
            </Button>
            <span className="px-1 text-xs text-muted-foreground">تكبير</span>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setPxPerHour((v) => Math.min(MAX_PX, Math.round(v * ZOOM_FACTOR)))}
              aria-label="تكبير"
            >
              +
            </Button>
          </div>
          <Button variant="outline" onClick={() => setPresetsDialogOpen(true)}>
            Presets
          </Button>
          <Button onClick={openAdd}>+ تاسك</Button>
        </div>
      </header>

      {hydrated ? (
        <Timeline
          tasks={state.tasks}
          pxPerHour={pxPerHour}
          onTaskClick={openEdit}
        />
      ) : (
        <div className="h-40 animate-pulse rounded-lg border border-border bg-muted/30" />
      )}

      <TaskDialog
        open={taskDialogOpen}
        onOpenChange={setTaskDialogOpen}
        presets={state.presets}
        task={editingTask}
        onSubmit={handleSubmit}
        onDelete={deleteTask}
      />

      <PresetsDialog
        open={presetsDialogOpen}
        onOpenChange={setPresetsDialogOpen}
        presets={state.presets}
        onAdd={addPreset}
        onUpdate={updatePreset}
        onDelete={deletePreset}
      />
    </main>
  );
}
