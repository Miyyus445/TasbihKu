import BottomSheet from "./BottomSheet";
import {
  ambil7Hari,
  hitungStreak,
  hitungTerpanjang,
  todayKey,
} from "@/lib/history";

type HistorySheetProps = {
  open: boolean;
  history: Record<string, number>;
  onClose: () => void;
};

// tinggi area batang (px); 0 tetap tampil sebagai batang pendek
const BAR_AREA = 84;

export default function HistorySheet({
  open,
  history,
  onClose,
}: HistorySheetProps) {
  // sheet tertutup saat prerender → tanggal baru dihitung saat sheet benar-benar dibuka
  if (!open) return null;

  const today = todayKey();
  const streak = hitungStreak(history, today);
  const terpanjang = hitungTerpanjang(history);
  const hariIni = history[today] ?? 0;
  const days = ambil7Hari(history, today);
  const max = Math.max(1, ...days.map((d) => d.total));
  const adaRiwayat = Object.values(history).some((v) => v > 0);

  return (
    <BottomSheet
      open={open}
      title="Riwayat"
      subtitle="Konsistensi dzikir harianmu."
      onClose={onClose}
    >
      {/* padding bawah ekstra + safe-area supaya kartu grafik tidak mepet tepi bawah */}
      <div style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom))" }}>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#f1f5f9] px-4 py-3.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-medium text-slate-500">
                Streak
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="#F97316"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 2.2C12.8 4.8 11.6 6.5 10.1 8.1C8.6 9.7 7 11.4 7 14a5 5 0 0 0 10 0c0-3-1.9-5.2-3.4-7.1c-.4 1.2-1.1 2-2 2.5c.7-2.4.7-4.7.3-7.2Z" />
              </svg>
            </div>
            <p className="mt-1.5 text-[22px] font-bold text-slate-900">
              {streak} hari
            </p>
          </div>

          <div className="rounded-2xl bg-[#f1f5f9] px-4 py-3.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-medium text-slate-500">
                Terpanjang
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#EAB308"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
                <path d="M8 6H6.5C4.5 6 4.5 10 6.5 10H8" />
                <path d="M16 6h1.5c2 0 2 4 0 4H16" />
                <path d="M12 13v6.5M9 19.5h6" />
              </svg>
            </div>
            <p className="mt-1.5 text-[22px] font-bold text-slate-900">
              {terpanjang} hari
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-[#f1f5f9] px-4 py-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-slate-900">
                Hari ini
              </p>
              <p className="mt-0.5 text-[12px] text-slate-500">
                Total hitungan dzikir
              </p>
            </div>
            <p className="text-[20px] font-bold text-slate-900">{hariIni}</p>
          </div>
        </div>

        {adaRiwayat ? (
          <div className="mt-3 rounded-2xl bg-[#f1f5f9] px-4 pt-3.5 pb-3">
            <p className="text-[14px] font-semibold text-slate-900">
              7 hari terakhir
            </p>
            <div className="mt-3 flex items-stretch gap-1">
              {days.map((d) => {
                const isToday = d.key === today;
                const height =
                  d.total > 0
                    ? Math.max(10, Math.round((d.total / max) * BAR_AREA))
                    : 8;
                return (
                  <div
                    key={d.key}
                    className="flex min-w-0 flex-1 flex-col items-center gap-1"
                  >
                    <span className="h-4 text-[11px] font-medium text-slate-600">
                      {d.total}
                    </span>
                    <div
                      className="flex w-full items-end justify-center"
                      style={{ height: BAR_AREA }}
                    >
                      <div
                        style={{ height }}
                        className={`w-[16px] rounded-full ${
                          isToday ? "bg-[#1557d6]" : "bg-[#c9dcfb]"
                        }`}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-3 flex flex-col items-center rounded-2xl bg-[#f1f5f9] px-4 py-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dbe8fe]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1557d6"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M5 20v-6M12 20V5M19 20v-11" />
              </svg>
            </span>
            <p className="mt-3 text-[14px] font-semibold text-slate-700">
              Belum ada riwayat.
            </p>
            <p className="mt-1 text-[13px] text-slate-500">
              Mulai dzikir hari ini.
            </p>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
