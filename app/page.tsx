"use client";

import { useEffect, useState } from "react";
import TasbihDevice from "@/components/TasbihDevice";
import TargetPicker from "@/components/TargetPicker";
import DzikirPicker from "@/components/DzikirPicker";
import CompletePanel from "@/components/CompletePanel";
import ConfirmDialog from "@/components/ConfirmDialog";
import SettingsPanel from "@/components/SettingsPanel";
import HistorySheet from "@/components/HistorySheet";
import DzikirHarian from "@/components/DzikirHarian";
import DzikirMenu from "@/components/DzikirMenu";
import useTasbih from "@/hooks/useTasbih";
import useFeedback from "@/hooks/useFeedback";
import useWakeLock from "@/hooks/useWakeLock";
import type { Sesi } from "@/types/tasbih";

// sesi menurut jam lokal; hanya dipanggil setelah mount / dari handler
const jamSesi = (): Sesi => (new Date().getHours() < 12 ? "pagi" : "petang");

export default function Home() {
  const {
    name,
    count,
    target,
    rounds,
    done,
    dzikirs,
    activeDzikirId,
    settings,
    history,
    harian,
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
  } = useTasbih();
  const feedback = useFeedback(settings);
  useWakeLock();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [harianOpen, setHarianOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tabHarian, setTabHarian] = useState<Sesi>("pagi");

  // SW hanya di production: `next dev` tidak boleh menyimpan aset ke cache.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  // membuka Dzikir Harian: jam dihitung ulang (bisa berganti selama app terbuka)
  // dan progress hari kemarin dikosongkan; new Date() hanya dari handler ini
  const bukaHarian = () => {
    setTabHarian(jamSesi());
    syncHarian();
    setHarianOpen(true);
  };

  const handleTap = () => {
    if (done) return; // selesai: tap tidak menambah angka
    tap();
    feedback.tap();
    if (target !== null && count + 1 >= target) feedback.complete();
  };

  const handleReset = () => {
    if (count > 0) setConfirmOpen(true);
    else reset();
  };

  const confirmReset = () => {
    setConfirmOpen(false);
    reset();
  };

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[420px] flex-col items-center px-4 pt-4 pb-1">
      <h1 className="font-title text-[19px] font-extrabold tracking-[-0.02em] text-[#1557d6]">
        TasbihKu
      </h1>

      <button
        type="button"
        onClick={() => setPickerOpen(true)}
        className="mt-2 flex h-[36px] w-[136px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white shadow-[0_2px_6px_rgba(30,58,138,0.08)]"
      >
        <span className="max-w-[117px] truncate text-[13px] font-semibold text-slate-800">
          {name}
        </span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[11px] w-[11px] text-slate-500"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <TasbihDevice
        count={count}
        target={target}
        rounds={rounds}
        done={done}
        onTap={handleTap}
        onMinus={minus}
        onReset={handleReset}
      />

      {done && target !== null ? (
        <CompletePanel
          dzikirName={name}
          target={target}
          onNext={nextRound}
          onReset={reset}
        />
      ) : (
        <TargetPicker target={target} onChange={changeTarget} />
      )}

      <div className="mt-2 grid w-full max-w-[343px] grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex h-[40px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white text-[13px] font-semibold text-slate-800 shadow-[0_2px_6px_rgba(30,58,138,0.08)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-[15px] w-[15px] text-[#1557d6]"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          Dzikir
        </button>
        <button
          type="button"
          onClick={() => setHistoryOpen(true)}
          className="flex h-[40px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white text-[13px] font-semibold text-slate-800 shadow-[0_2px_6px_rgba(30,58,138,0.08)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-[15px] w-[15px] text-[#1557d6]"
            aria-hidden="true"
          >
            <path d="M5 20v-6M12 20V5M19 20v-11" />
          </svg>
          Riwayat
        </button>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="flex h-[40px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white text-[13px] font-semibold text-slate-800 shadow-[0_2px_6px_rgba(30,58,138,0.08)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[15px] w-[15px] text-[#1557d6]"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0 .34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.56 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
          </svg>
          Pengaturan
        </button>
      </div>

      <DzikirPicker
        open={pickerOpen}
        dzikirs={dzikirs}
        activeId={activeDzikirId}
        onSelect={selectDzikir}
        onAdd={addDzikir}
        onRemove={removeDzikir}
        onClose={() => setPickerOpen(false)}
      />

      <SettingsPanel
        open={settingsOpen}
        settings={settings}
        onToggle={toggleSetting}
        onToneChange={setAlarmTone}
        onPreview={feedback.preview}
        onClose={() => setSettingsOpen(false)}
      />

      <HistorySheet
        open={historyOpen}
        history={history}
        onClose={() => setHistoryOpen(false)}
      />

      <DzikirMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onBukaHarian={bukaHarian}
      />

      <DzikirHarian
        open={harianOpen}
        tab={tabHarian}
        harian={harian}
        feedback={feedback}
        onTabChange={setTabHarian}
        onCount={tapDzikir}
        onClose={() => {
          setHarianOpen(false);
          setMenuOpen(true); // back dari Dzikir Harian kembali ke menu Dzikir & Doa
        }}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Reset hitungan?"
        message={`Hitungan ${name} saat ini (${count} / ${target ?? "∞"}) akan direset kembali ke 0.`}
        confirmLabel="Reset"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmReset}
      />
    </main>
  );
}
