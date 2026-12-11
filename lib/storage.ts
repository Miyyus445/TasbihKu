import type { Dzikir, TasbihState } from "@/types/tasbih";
import { DEFAULT_DZIKIRS } from "./dzikir-default";

const KEY = "tasbih-state";

export function initialState(): TasbihState {
  return {
    activeDzikirId: DEFAULT_DZIKIRS[0].id,
    dzikirs: DEFAULT_DZIKIRS.map((d) => ({ ...d })),
    settings: { vibrate: true, sound: true, alarmTone: "genta" },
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
    return {
      activeDzikirId: s.activeDzikirId,
      dzikirs: s.dzikirs,
      settings: {
        vibrate: s.settings.vibrate,
        sound: s.settings.sound,
        alarmTone: tone === "lonceng" || tone === "embun" ? tone : "genta",
      },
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
