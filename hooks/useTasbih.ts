import { useCallback, useEffect, useState } from "react";
import type { AlarmTone, Dzikir, Sesi, TasbihState } from "@/types/tasbih";
import { initialState, loadState, saveState } from "@/lib/storage";
import { kurangiTap, tambahTap, todayKey } from "@/lib/history";
import { kunciHarian, samakanTanggal } from "@/lib/dzikir-harian";

export default function useTasbih() {
  const [state, setState] = useState<TasbihState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  // localStorage hanya boleh dibaca setelah mount (bagian 6) → setState di effect memang disengaja
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = loadState();
    // buka app: progress dzikir harian hari lain ikut dikosongkan
    if (saved) {
      const harian = samakanTanggal(saved.harian, todayKey());
      setState(harian === saved.harian ? saved : { ...saved, harian });
    }
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // simpan hanya setelah selesai dibaca, supaya data tersimpan tidak ketimpa data awal
  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const dzikir =
    state.dzikirs.find((d) => d.id === state.activeDzikirId) ?? state.dzikirs[0];
  const { count, target, rounds } = dzikir;
  // count >= target (bukan cuma ===) supaya target yang diturunkan di tengah jalan tetap menyelesaikan putaran
  const done = target !== null && count >= target;

  const patch = (patchValue: Partial<Dzikir>) =>
    setState((s) => ({
      ...s,
      dzikirs: s.dzikirs.map((d) =>
        d.id === s.activeDzikirId ? { ...d, ...patchValue } : d,
      ),
    }));

  const tap = () =>
    setState((s) => {
      const active = s.dzikirs.find((d) => d.id === s.activeDzikirId);
      if (!active) return s;
      if (active.target !== null && active.count >= active.target) return s; // tertahan: riwayat ikut tidak berubah
      return {
        ...s,
        dzikirs: s.dzikirs.map((d) =>
          d.id === s.activeDzikirId ? { ...d, count: d.count + 1 } : d,
        ),
        history: tambahTap(s.history ?? {}, todayKey()),
      };
    });

  // minus fungsional supaya riwayat hanya berkurang saat angka benar-benar berkurang
  const minus = () =>
    setState((s) => {
      const active = s.dzikirs.find((d) => d.id === s.activeDzikirId);
      if (!active || active.count === 0) return s;
      return {
        ...s,
        dzikirs: s.dzikirs.map((d) =>
          d.id === s.activeDzikirId ? { ...d, count: d.count - 1 } : d,
        ),
        history: kurangiTap(s.history ?? {}, todayKey()),
      };
    });

  const reset = () => patch({ count: 0 });

  const nextRound = () => patch({ count: 0, rounds: rounds + 1 });

  const changeTarget = (newTarget: number | null) =>
    patch({ target: newTarget }); // count sengaja tidak direset

  const selectDzikir = (id: string) =>
    setState((s) =>
      s.dzikirs.some((d) => d.id === id) ? { ...s, activeDzikirId: id } : s,
    );

  const addDzikir = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || trimmed.length > 40) return;
    const id = `custom-${Date.now()}`;
    setState((s) => ({
      ...s,
      activeDzikirId: id,
      dzikirs: [
        ...s.dzikirs,
        {
          id,
          name: trimmed,
          isDefault: false,
          count: 0,
          target: 33,
          rounds: 1,
        },
      ],
    }));
  };

  const removeDzikir = (id: string) =>
    setState((s) => {
      const dzikirs = s.dzikirs.filter((d) => !(d.id === id && !d.isDefault));
      if (dzikirs.length === s.dzikirs.length) return s;
      return {
        ...s,
        dzikirs,
        activeDzikirId:
          s.activeDzikirId === id ? dzikirs[0].id : s.activeDzikirId,
      };
    });

  const toggleSetting = (key: "vibrate" | "sound") =>
    setState((s) => ({
      ...s,
      settings: { ...s.settings, [key]: !s.settings[key] },
    }));

  const setAlarmTone = (alarmTone: AlarmTone) =>
    setState((s) => ({ ...s, settings: { ...s.settings, alarmTone } }));

  // dipanggil saat halaman Dzikir Harian dibuka: tanggal berganti → progress kosong
  const syncHarian = useCallback(() => {
    setState((s) => {
      const harian = samakanTanggal(s.harian, todayKey());
      return harian === s.harian ? s : { ...s, harian };
    });
  }, []);

  // tap kartu dzikir harian: +1 sampai ulang, sesudahnya tidak menambah
  const tapDzikir = (sesi: Sesi, id: string, ulang: number) =>
    setState((s) => {
      const today = todayKey();
      const harian = samakanTanggal(s.harian, today);
      const kunci = kunciHarian(sesi, id);
      const nilai = harian.progress[kunci] ?? 0;
      if (nilai >= ulang) return s;
      return {
        ...s,
        harian: {
          date: today,
          progress: { ...harian.progress, [kunci]: nilai + 1 },
        },
      };
    });

  return {
    name: dzikir.name,
    count,
    target,
    rounds,
    done,
    dzikirs: state.dzikirs,
    activeDzikirId: state.activeDzikirId,
    settings: state.settings,
    history: state.history,
    harian: state.harian,
    tap,
    minus,
    reset,
    nextRound,
    changeTarget,
    selectDzikir,
    addDzikir,
    removeDzikir,
    toggleSetting,
    setAlarmTone,
    syncHarian,
    tapDzikir,
  };
}
