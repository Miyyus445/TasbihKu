export type Dzikir = {
  id: string;
  name: string;
  isDefault: boolean;
  count: number;
  target: number | null; // null = ∞
  rounds: number;
};

export type AlarmTone = "genta" | "lonceng" | "embun";

export type Sesi = "pagi" | "petang";

// progres dzikir harian hari ini; kunci tanggal lokal "YYYY-MM-DD"
export type HarianState = {
  date: string;
  progress: Record<string, number>;
};

export type TasbihState = {
  activeDzikirId: string;
  dzikirs: Dzikir[];
  settings: { vibrate: boolean; sound: boolean; alarmTone: AlarmTone };
  // kunci tanggal lokal "YYYY-MM-DD", nilai total tap hari itu
  history: Record<string, number>;
  harian: HarianState;
};
