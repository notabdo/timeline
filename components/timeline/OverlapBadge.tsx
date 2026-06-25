import type { OverlapRegion } from "@/lib/layout";
import { formatDuration } from "@/lib/time";

export function OverlapBadge({
  region,
  pxPerHour,
  height,
}: {
  region: OverlapRegion;
  pxPerHour: number;
  height: number;
}) {
  const pxPerMin = pxPerHour / 60;
  const left = region.startMin * pxPerMin;
  const width = Math.max(region.durationMin * pxPerMin, 2);

  return (
    <div
      className="pointer-events-none absolute top-0 z-20 border-x border-dashed border-red-500/70 bg-red-500/15"
      style={{ left, width, height }}
    >
      <span
        className="absolute -top-0 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow"
        dir="ltr"
      >
        ⚠ {formatDuration(region.durationMin)}
      </span>
    </div>
  );
}
