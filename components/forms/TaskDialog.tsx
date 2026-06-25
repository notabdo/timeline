"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Preset, Task } from "@/lib/types";
import { formatDuration } from "@/lib/time";
import { cn } from "@/lib/utils";
import { TimePicker } from "./TimePicker";

const NO_PRESET = "__none__";

const PALETTE = [
  "#3b82f660",
  "#22c55e60",
  "#a855f760",
  "#f59e0b60",
  "#ef444460",
  "#06b6d460",
  "#ec489960",
  "#10b98160",
  "#6366f160",
  "#f9731660",
  "#14b8a660",
  "#64748b60",
];

export function TaskDialog({
  open,
  onOpenChange,
  presets,
  task,
  onSubmit,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  presets: Preset[];
  task: Task | null;
  onSubmit: (data: Omit<Task, "id">) => void;
  onDelete?: (id: string) => void;
}) {
  const [presetId, setPresetId] = useState<string>(NO_PRESET);
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#3b82f6");
  const [startMin, setStartMin] = useState(9 * 60);
  const [durationMin, setDurationMin] = useState(15);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    if (task) {
      setPresetId(task.presetId ?? NO_PRESET);
      setTitle(task.title);
      setColor(task.color);
      setStartMin(task.startMin);
      setDurationMin(task.durationMin);
      setNotes(task.notes ?? "");
    } else {
      const first = presets[0];
      setPresetId(first?.id ?? NO_PRESET);
      setTitle("");
      setColor(first?.color ?? "#3b82f6");
      setStartMin(9 * 60);
      setDurationMin(first?.durationMin ?? 15);
      setNotes("");
    }
  }, [open, task, presets]);

  const handlePresetChange = (value: string) => {
    setPresetId(value);
    const preset = presets.find((p) => p.id === value);
    if (preset) {
      setDurationMin(preset.durationMin);
      setColor(preset.color);
      if (!title) setTitle(preset.name);
    }
  };

  const handleSubmit = () => {
    onSubmit({
      presetId: presetId === NO_PRESET ? null : presetId,
      title: title.trim(),
      color,
      startMin,
      durationMin: Math.max(1, durationMin),
      notes: notes.trim() || undefined,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" dir="rtl">
        <DialogHeader className="text-right">
          <DialogTitle>{task ? "تعديل المهمة" : "إضافة مهمة"}</DialogTitle>
          <DialogDescription>
            اختر نوع المهمة، حدّد وقت البداية، والمدة بتتحسب تلقائياً.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label>نوع المهمة (Preset)</Label>
            <Select value={presetId} onValueChange={handlePresetChange}>
              <SelectTrigger>
                <SelectValue placeholder="اختر نوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_PRESET}>مخصص (بدون preset)</SelectItem>
                {presets.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name} · {formatDuration(p.durationMin)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="task-title">العنوان</Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً: متابعة العميل أحمد"
            />
          </div>

          <div className="grid gap-2">
            <Label>وقت البداية</Label>
            <TimePicker value={startMin} onChange={setStartMin} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="task-duration">المدة (دقيقة)</Label>
            <Input
              id="task-duration"
              type="number"
              min={1}
              value={durationMin}
              onChange={(e) => setDurationMin(parseInt(e.target.value, 10) || 1)}
              className="h-11 text-base"
            />
          </div>

          <div className="grid gap-2">
            <Label>اللون</Label>
            <div className="flex flex-wrap items-center gap-2.5">
              {PALETTE.map((c) => {
                const selected = color.toLowerCase() === c.toLowerCase();
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-label={c}
                    className={cn(
                      "size-9 rounded-full border-2 transition",
                      selected
                        ? "border-foreground ring-2 ring-foreground/30"
                        : "border-black/10",
                    )}
                    style={{ backgroundColor: c }}
                  />
                );
              })}
              <label
                className={cn(
                  "relative flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed",
                  PALETTE.some((c) => c.toLowerCase() === color.toLowerCase())
                    ? "border-border"
                    : "border-foreground ring-2 ring-foreground/30",
                )}
                style={{
                  backgroundColor: PALETTE.some(
                    (c) => c.toLowerCase() === color.toLowerCase(),
                  )
                    ? undefined
                    : color,
                }}
                title="لون مخصص"
              >
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <span className="pointer-events-none text-base leading-none">＋</span>
              </label>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="task-notes">ملاحظات</Label>
            <Textarea
              id="task-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="تفاصيل إضافية (اختياري)"
              rows={2}
            />
          </div>
        </div>

        <DialogFooter className="flex-row-reverse gap-2 sm:justify-start">
          <Button onClick={handleSubmit}>{task ? "حفظ" : "إضافة"}</Button>
          {task && onDelete && (
            <Button
              variant="destructive"
              onClick={() => {
                onDelete(task.id);
                onOpenChange(false);
              }}
            >
              مسح
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            إلغاء
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
