import { MINUTES_PER_DAY, formatClock, formatHourLabel, tickStepMin } from "@/lib/time";

export function HourRuler({ pxPerHour }: { pxPerHour: number }) {
  const pxPerMin = pxPerHour / 60;
  const step = tickStepMin(pxPerHour);
  const ticks: number[] = [];
  for (let m = 0; m <= MINUTES_PER_DAY; m += step) ticks.push(m);

  return (
    <div
      className="relative h-8 border-b border-border bg-muted/40"
      style={{ width: 24 * pxPerHour }}
    >
      {ticks.map((m) => {
        const isHour = m % 60 === 0;
        return (
          <div
            key={m}
            className="absolute top-0 h-full"
            style={{ left: m * pxPerMin }}
          >
            <div
              className={isHour ? "h-full border-l border-border/70" : "h-2 border-l border-border/40"}
            />
            {m < MINUTES_PER_DAY && (
              <span className="absolute top-1 left-1 whitespace-nowrap text-[10px] font-medium text-muted-foreground">
                {isHour ? formatHourLabel(m / 60) : formatClock(m)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
