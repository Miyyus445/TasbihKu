import type { Dzikir, HarianState, TasbihState } from "@/types/tasbih";
import { DEFAULT_DZIKIRS } from "./dzikir-default";

const KEY = "tasbih-state";

export function initialState(): TasbihState {
  return {
    activeDzikirId: DEFAULT_DZIKIRS[0].id,
    dzikirs: DEFAULT_DZIKIRS.map((d) => ({ ...d })),
    settings: { vibrate: true, sound: true, alarmTone: "genta" },
    history: {},
    harian: { date: "", progress: {} },
  };
}

function isDzikir(v: unknown): v is Dzikir {
  if (!v || typeof v !== "object") return false;
  const d = v as Record<string, unknown>;
  return (
    typeof d.id === "string" &&
    typeof d.name === "string" &&
    typeof d.isDefault === "boolean" &&
    typeof d.count === "number" &&
    Number.isFinite(d.count) &&
    (d.target === null ||
      (typeof d.target === "number" && Number.isFinite(d.target))) &&
    typeof d.rounds === "number" &&
    Number.isFinite(d.rounds)
  );
}

// Dipanggil setelah mount. null = tidak ada data valid → pakai data awal.
export function loadState(): TasbihState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const s = parsed as Partial<TasbihState>;
    if (
      !Array.isArray(s.dzikirs) ||
      s.dzikirs.length === 0 ||
      !s.dzikirs.every(isDzikir) ||
      typeof s.activeDzikirId !== "string" ||
      !s.dzikirs.some((d) => d.id === s.activeDzikirId) ||
      !s.settings ||
      typeof s.settings.vibrate !== "boolean" ||
      typeof s.settings.sound !== "boolean"
    ) {
      return null;
    }
    // alarmTone tidak ada di state lama → pakai 'genta'
    const tone = s.settings.alarmTone;
    // history tidak ada di state lama → {}; buang kunci/nilai yang tidak valid
    const history: Record<string, number> = {};
    if (s.history && typeof s.history === "object" && !Array.isArray(s.history)) {
      for (const [k, v] of Object.entries(s.history as Record<string, unknown>)) {
        if (
          /^\d{4}-\d{2}-\d{2}$/.test(k) &&
          typeof v === "number" &&
          Number.isFinite(v) &&
          v > 0
        ) {
          history[k] = Math.floor(v);
        }
      }
    }
    // harian tidak ada di state lama → { date: "", progress: {} }; buang kunci/nilai tidak valid
    let harian: HarianState = { date: "", progress: {} };
    if (s.harian && typeof s.harian === "object" && !Array.isArray(s.harian)) {
      const h = s.harian as Partial<HarianState>;
      const progress: Record<string, number> = {};
      if (
        h.progress &&
        typeof h.progress === "object" &&
        !Array.isArray(h.progress)
      ) {
        for (const [k, v] of Object.entries(h.progress)) {
          if (
            /^(pagi|petang):[\w-]+$/.test(k) &&
            typeof v === "number" &&
            Number.isFinite(v) &&
            v > 0
          ) {
            progress[k] = Math.floor(v);
          }
        }
      }
      harian = { date: typeof h.date === "string" ? h.date : "", progress };
    }
    return {
      activeDzikirId: s.activeDzikirId,
      dzikirs: s.dzikirs,
      settings: {
        vibrate: s.settings.vibrate,
        sound: s.settings.sound,
        alarmTone: tone === "lonceng" || tone === "embun" ? tone : "genta",
      },
      history,
      harian,
    };
  } catch {
    return null;
  }
}

export function saveState(state: TasbihState): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // gagal simpan (mode privat / penuh): app tetap jalan tanpa simpan
  }
}
