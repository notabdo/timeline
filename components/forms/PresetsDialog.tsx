"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Preset } from "@/lib/types";

export function PresetsDialog({
  open,
  onOpenChange,
  presets,
  onAdd,
  onUpdate,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  presets: Preset[];
  onAdd: (data: Omit<Preset, "id">) => void;
  onUpdate: (id: string, patch: Partial<Preset>) => void;
  onDelete: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [durationMin, setDurationMin] = useState(15);
  const [color, setColor] = useState("#0ea5e9");

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd({ name: trimmed, durationMin: Math.max(1, durationMin), color });
    setName("");
    setDurationMin(15);
    setColor("#0ea5e9");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg" dir="rtl">
        <DialogHeader className="text-right">
          <DialogTitle>إدارة الـ Presets</DialogTitle>
          <DialogDescription>
            أنواع المهام ومددها الافتراضية. التعديل بيتحفظ تلقائياً.
          </DialogDescription>
        </DialogHeader>

        <div className="flex max-h-72 flex-col gap-2 overflow-y-auto py-1">
          {presets.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-2 rounded-md border border-border p-2"
            >
              <input
                type="color"
                value={p.color}
                onChange={(e) => onUpdate(p.id, { color: e.target.value })}
                className="h-8 w-10 shrink-0 cursor-pointer rounded border border-border bg-transparent"
              />
              <Input
                value={p.name}
                onChange={(e) => onUpdate(p.id, { name: e.target.value })}
                className="flex-1"
              />
              <Input
                type="number"
                min={1}
                value={p.durationMin}
                onChange={(e) =>
                  onUpdate(p.id, { durationMin: parseInt(e.target.value, 10) || 1 })
                }
                className="w-20"
              />
              <span className="text-xs text-muted-foreground">د</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive"
                onClick={() => onDelete(p.id)}
              >
                مسح
              </Button>
            </div>
          ))}
          {presets.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">
              مفيش presets — ضيف واحدة تحت.
            </p>
          )}
        </div>

        <div className="mt-2 flex items-end gap-2 border-t border-border pt-3">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-9 w-12 shrink-0 cursor-pointer rounded border border-border bg-transparent"
          />
          <div className="grid flex-1 gap-1">
            <Label htmlFor="new-preset-name" className="text-xs">
              اسم جديد
            </Label>
            <Input
              id="new-preset-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثلاً: Email"
            />
          </div>
          <div className="grid w-24 gap-1">
            <Label htmlFor="new-preset-dur" className="text-xs">
              دقيقة
            </Label>
            <Input
              id="new-preset-dur"
              type="number"
              min={1}
              value={durationMin}
              onChange={(e) => setDurationMin(parseInt(e.target.value, 10) || 1)}
            />
          </div>
          <Button onClick={handleAdd}>إضافة</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
