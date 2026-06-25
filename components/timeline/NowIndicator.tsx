"use client";

import { useEffect, useState } from "react";
import { formatTime12 } from "@/lib/time";

export function NowIndicator({
  pxPerHour,
  height,
}: {
  pxPerHour: number;
  height: number;
}) {
  const [nowMin, setNowMin] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setNowMin(d.getHours() * 60 + d.getMinutes());
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (nowMin === null) return null;
  const left = (nowMin * pxPerHour) / 60;

  return (
    <div
      className="pointer-events-none absolute top-0 z-30"
      style={{ left, height }}
    >
      <div className="h-full w-px bg-rose-500" />
      <span
        className="absolute -top-0 left-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded bg-rose-500 px-1 py-0.5 text-[10px] font-semibold text-white"
        dir="ltr"
      >
        {formatTime12(nowMin)}
      </span>
    </div>
  );
}
