"use client";

import { useMemo } from "react";
import type { Task } from "@/lib/types";
import { buildLayout } from "@/lib/layout";
import { MINUTES_PER_DAY, tickStepMin } from "@/lib/time";
import { HourRuler } from "./HourRuler";
import { TaskBar, lanesHeight } from "./TaskBar";
import { OverlapBadge } from "./OverlapBadge";
import { NowIndicator } from "./NowIndicator";

export function Timeline({
  tasks,
  pxPerHour,
  onTaskClick,
}: {
  tasks: Task[];
  pxPerHour: number;
  onTaskClick: (task: Task) => void;
}) {
  const layout = useMemo(() => buildLayout(tasks), [tasks]);
  const width = 24 * pxPerHour;
  const bodyHeight = Math.max(lanesHeight(layout.laneCount), 72);
  const step = tickStepMin(pxPerHour);
  const gridLines = useMemo(() => {
    const lines: number[] = [];
    for (let m = 0; m <= MINUTES_PER_DAY; m += step) lines.push(m);
    return lines;
  }, [step]);

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <div dir="ltr" style={{ width, minWidth: "100%" }}>
        <HourRuler pxPerHour={pxPerHour} />
        <div className="relative" style={{ width, height: bodyHeight }}>
          {/* خطوط الخلفية: الساعات أغمق والعلامات الفرعية أفتح */}
          {gridLines.map((m) => (
            <div
              key={m}
              className={
                m % 60 === 0
                  ? "absolute top-0 h-full border-l border-border/50"
                  : "absolute top-0 h-full border-l border-border/20"
              }
              style={{ left: (m * pxPerHour) / 60 }}
            />
          ))}

          {layout.overlaps.map((region) => (
            <OverlapBadge
              key={region.id}
              region={region}
              pxPerHour={pxPerHour}
              height={bodyHeight}
            />
          ))}

          {layout.placed.map((placed) => (
            <TaskBar
              key={placed.task.id}
              placed={placed}
              pxPerHour={pxPerHour}
              onClick={() => onTaskClick(placed.task)}
            />
          ))}

          <NowIndicator pxPerHour={pxPerHour} height={bodyHeight} />

          {tasks.length === 0 && (
            <div
              dir="rtl"
              className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground"
            >
              لسه مفيش مهام — اضغط «+ تاسك» عشان تضيف أول واحدة.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
