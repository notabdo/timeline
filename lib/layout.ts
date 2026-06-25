import type { Task } from "./types";

export type PlacedTask = {
  task: Task;
  startMin: number;
  endMin: number;
  lane: number;
};

export type OverlapRegion = {
  id: string;
  startMin: number;
  endMin: number;
  durationMin: number;
};

export type Layout = {
  placed: PlacedTask[];
  laneCount: number;
  overlaps: OverlapRegion[];
};

function endOf(task: Task): number {
  return task.startMin + task.durationMin;
}

/**
 * توزيع التاسكات على lanes: المهام المتقاطعة تروح lanes مختلفة،
 * والمتتالية (مش متقاطعة) تفضل في نفس الـ lane ورا بعض.
 */
export function packLanes(tasks: Task[]): { placed: PlacedTask[]; laneCount: number } {
  const sorted = [...tasks].sort(
    (a, b) => a.startMin - b.startMin || endOf(a) - endOf(b),
  );
  const laneEnds: number[] = [];
  const placed: PlacedTask[] = [];

  for (const task of sorted) {
    const start = task.startMin;
    const end = endOf(task);
    let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(end);
    } else {
      laneEnds[lane] = end;
    }
    placed.push({ task, startMin: start, endMin: end, lane });
  }

  return { placed, laneCount: Math.max(laneEnds.length, 1) };
}

/** مناطق التقاطع بين كل زوج من التاسكات مع مدة كل تقاطع */
export function computeOverlaps(tasks: Task[]): OverlapRegion[] {
  const regions: OverlapRegion[] = [];
  for (let i = 0; i < tasks.length; i++) {
    for (let j = i + 1; j < tasks.length; j++) {
      const a = tasks[i];
      const b = tasks[j];
      const overlapStart = Math.max(a.startMin, b.startMin);
      const overlapEnd = Math.min(endOf(a), endOf(b));
      if (overlapEnd > overlapStart) {
        regions.push({
          id: `${a.id}__${b.id}`,
          startMin: overlapStart,
          endMin: overlapEnd,
          durationMin: overlapEnd - overlapStart,
        });
      }
    }
  }
  return regions;
}

export function buildLayout(tasks: Task[]): Layout {
  const { placed, laneCount } = packLanes(tasks);
  const overlaps = computeOverlaps(tasks);
  return { placed, laneCount, overlaps };
}
