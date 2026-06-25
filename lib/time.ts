export const MINUTES_PER_DAY = 24 * 60;

export function clampMin(min: number): number {
  return Math.max(0, Math.min(MINUTES_PER_DAY, min));
}

/** "9:15 AM" — صيغة 12 ساعة */
export function formatTime12(totalMin: number): string {
  const m = ((totalMin % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hours24 = Math.floor(m / 60);
  const minutes = m % 60;
  const period = hours24 < 12 ? "AM" : "PM";
  let h12 = hours24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${minutes.toString().padStart(2, "0")} ${period}`;
}

/** "1:05" — ساعة:دقيقة بنظام 12 ساعة بدون AM/PM (للعلامات الفرعية) */
export function formatClock(totalMin: number): string {
  const m = ((totalMin % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hours24 = Math.floor(m / 60);
  const minutes = m % 60;
  let h12 = hours24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${minutes.toString().padStart(2, "0")}`;
}

/**
 * يختار فاصل العلامات (بالدقائق) حسب درجة الزوم: أصغر فاصل تتسع له المسافة.
 * كل ما الزوم يكبر الفاصل ينعم: 60 → 30 → 15 → 10 → 5 دقايق.
 */
export function tickStepMin(pxPerHour: number): number {
  const pxPerMin = pxPerHour / 60;
  const minLabelPx = 42;
  for (const iv of [5, 10, 15, 30]) {
    if (iv * pxPerMin >= minLabelPx) return iv;
  }
  return 60;
}

/** "12 AM", "1 PM" — للساعات الكاملة في المسطرة */
export function formatHourLabel(hour24: number): string {
  const h = ((hour24 % 24) + 24) % 24;
  const period = h < 12 ? "AM" : "PM";
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12} ${period}`;
}

/** صيغة المدة: "15m" أو "1h 30m" */
export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** يحوّل قيمة <input type="time"> ("HH:mm") لعدد دقائق من منتصف الليل */
export function parseTimeInput(value: string): number {
  const [h, m] = value.split(":").map((p) => parseInt(p, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return clampMin(h * 60 + m);
}

/** يحوّل عدد دقائق لقيمة <input type="time"> ("HH:mm") */
export function toTimeInput(totalMin: number): string {
  const m = clampMin(totalMin);
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
}
