"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function compose(hour12: number, minute: number, period: "AM" | "PM"): number {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return h24 * 60 + minute;
}

export function TimePicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (min: number) => void;
}) {
  const h24 = Math.floor(value / 60);
  const minute = value % 60;
  const period: "AM" | "PM" = h24 < 12 ? "AM" : "PM";
  let hour12 = h24 % 12;
  if (hour12 === 0) hour12 = 12;

  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);
  if (!minutes.includes(minute)) {
    minutes.push(minute);
    minutes.sort((a, b) => a - b);
  }
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-2" dir="ltr">
      <Select
        value={String(hour12)}
        onValueChange={(v) => onChange(compose(parseInt(v, 10), minute, period))}
      >
        <SelectTrigger className="h-11 flex-1 text-base">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {hours.map((h) => (
            <SelectItem key={h} value={String(h)}>
              {h}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="text-lg font-semibold text-muted-foreground">:</span>

      <Select
        value={String(minute)}
        onValueChange={(v) => onChange(compose(hour12, parseInt(v, 10), period))}
      >
        <SelectTrigger className="h-11 flex-1 text-base">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {minutes.map((m) => (
            <SelectItem key={m} value={String(m)}>
              {m.toString().padStart(2, "0")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={period}
        onValueChange={(v) => onChange(compose(hour12, minute, v as "AM" | "PM"))}
      >
        <SelectTrigger className="h-11 flex-1 text-base">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="AM">AM</SelectItem>
          <SelectItem value="PM">PM</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
