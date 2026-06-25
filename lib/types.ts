export type Preset = {
  id: string;
  name: string;
  durationMin: number;
  color: string;
};

export type Task = {
  id: string;
  presetId: string | null;
  title: string;
  color: string;
  startMin: number;
  durationMin: number;
  notes?: string;
};

export type AppState = {
  presets: Preset[];
  tasks: Task[];
};
