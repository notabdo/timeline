import type { PlacedTask } from "@/lib/layout";
import { formatDuration, formatTime12 } from "@/lib/time";

const LANE_HEIGHT = 56;
const LANE_GAP = 8;

export function laneTop(lane: number): number {
  return lane * (LANE_HEIGHT + LANE_GAP);
}

export function lanesHeight(laneCount: number): number {
  return laneCount * (LANE_HEIGHT + LANE_GAP);
}

export function TaskBar({
  placed,
  pxPerHour,
  onClick,
}: {
  placed: PlacedTask;
  pxPerHour: number;
  onClick: () => void;
}) {
  const pxPerMin = pxPerHour / 60;
  const { task, startMin, endMin, lane } = placed;
  const left = startMin * pxPerMin;
  const width = Math.max((endMin - startMin) * pxPerMin, 6);

  return (
    <button
      type="button"
      onClick={onClick}
      dir="rtl"
      className="absolute flex flex-col justify-center overflow-hidden rounded-md border px-2 py-1 text-right text-white shadow-sm transition hover:brightness-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
      style={{
        left,
        width,
        top: laneTop(lane),
        height: LANE_HEIGHT,
        backgroundColor: task.color,
        borderColor: "rgba(0,0,0,0.15)",
      }}
      title={`${task.title} · ${formatTime12(startMin)} – ${formatTime12(endMin)}`}
    >
      <span className="truncate text-xs text-black/90 font-semibold leading-tight">
        {task.title || "بدون عنوان"}
      </span>
      <span className="truncate text-black/90 text-[10px] opacity-90" dir="ltr">
        {formatTime12(startMin)} – {formatTime12(endMin)} · {formatDuration(endMin - startMin)}
      </span>
    </button>
  );
}
