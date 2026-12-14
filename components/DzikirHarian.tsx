import type { HarianState, Sesi } from "@/types/tasbih";
import {
  dzikirSesi,
  hitungSelesai,
  kunciHarian,
  persentase,
  statusDzikir,
  type DzikirHarian as DzikirItem,
} from "@/lib/dzikir-harian";

type DzikirHarianProps = {
  open: boolean;
  tab: Sesi;
  harian: HarianState;
  feedback: { tap: () => void; vibrateLong: () => void };
  onTabChange: (sesi: Sesi) => void;
  onCount: (sesi: Sesi, id: string, ulang: number) => void;
  onClose: () => void;
};

function IkonCentang({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IkonMatahari({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function IkonBulan({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

function IkonBuku({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 7.5C10.5 6 8.5 5.2 5.5 5.2A1.5 1.5 0 0 0 4 6.7v10.6c0 .8.7 1.5 1.5 1.5 3 0 5 .8 6.5 2.3 1.5-1.5 3.5-2.3 6.5-2.3.8 0 1.5-.7 1.5-1.5V6.7c0-.8-.7-1.5-1.5-1.5-3 0-5 .8-6.5 2.3Z" />
      <path d="M12 7.5V20" />
    </svg>
  );
}

export default function DzikirHarian({
  open,
  tab,
  harian,
  feedback,
  onTabChange,
  onCount,
  onClose,
}: DzikirHarianProps) {
  // jam & tanggal dihitung pemilik saat halaman dibuka (bukan saat render:
  // new Date() saat render membuat build prerender gagal)
  if (!open) return null;

  const list = dzikirSesi(tab);
  const total = list.length;
  const selesai = hitungSelesai(list, harian.progress, tab);
  const persen = persentase(selesai, total);
  const semuaSelesai = total > 0 && selesai === total;

  const hit = (d: DzikirItem) => {
    const nilai = harian.progress[kunciHarian(tab, d.id)] ?? 0;
    if (nilai >= d.ulang) return; // kartu selesai: tap tidak menambah
    if (nilai + 1 >= d.ulang) feedback.vibrateLong();
    else feedback.tap();
    onCount(tab, d.id, d.ulang);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#f8faff]">
      <div className="mx-auto w-full max-w-[420px] px-4 pt-4 pb-10">
        <div className="relative flex h-9 items-center justify-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali"
            className="absolute left-0 flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <h2 className="font-title text-[17px] font-bold text-slate-900">
            Dzikir Harian
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-[0_2px_6px_rgba(30,58,138,0.06)]">
          {(["pagi", "petang"] as Sesi[]).map((s) => {
            const aktif = tab === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => onTabChange(s)}
                aria-pressed={aktif}
                className={`flex h-9 items-center justify-center gap-2 rounded-full text-[14px] font-semibold ${
                  aktif ? "bg-[#1557d6] text-white" : "text-slate-500"
                }`}
              >
                {s === "pagi" ? (
                  <IkonMatahari className="h-4 w-4" />
                ) : (
                  <IkonBulan className="h-4 w-4" />
                )}
                {s === "pagi" ? "Pagi" : "Petang"}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[13px] font-medium text-slate-600">
            {selesai} dari {total} selesai
          </span>
          <span className="text-[13px] font-bold text-[#1557d6]">{persen}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full ${
              semuaSelesai ? "bg-[#22c55e]" : "bg-[#1557d6]"
            }`}
            style={{ width: `${persen}%` }}
          />
        </div>

        {semuaSelesai && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-white">
              <IkonCentang className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[14px] font-bold text-[#15803d]">
                Dzikir {tab} selesai
              </p>
              <p className="mt-0.5 text-[13px] text-[#4d7c0f]">
                Semua bacaan telah diselesaikan hari ini.
              </p>
            </div>
          </div>
        )}

        {total === 0 ? (
          <div className="mt-14 flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6eefc] text-[#1557d6]">
              <IkonBuku className="h-6 w-6" />
            </span>
            <p className="mt-4 text-[15px] font-bold text-slate-800">
              Belum ada dzikir di sesi ini
            </p>
            <p className="mt-1.5 text-[13px] text-slate-500">
              Daftar bacaan dzikir {tab} belum tersedia.
            </p>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {list.map((d) => {
              const nilai = harian.progress[kunciHarian(tab, d.id)] ?? 0;
              const status = statusDzikir(d.ulang, nilai);
              const warnaTombol =
                status === "selesai"
                  ? "border border-[#bbf7d0] bg-[#ecfdf5] text-[#16a34a]"
                  : status === "jalan"
                    ? "bg-[#1557d6] text-white"
                    : "bg-[#e6eefc] text-[#1557d6]";
              return (
                <li
                  key={d.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[16px] font-bold text-slate-900">
                      {d.judul}
                    </h3>
                    {status === "selesai" ? (
                      <span className="flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#16a34a]">
                        <IkonCentang className="h-3.5 w-3.5" />
                        Selesai
                      </span>
                    ) : status === "jalan" ? (
                      <span className="shrink-0 text-[12px] font-semibold text-[#1557d6]">
                        Berjalan
                      </span>
                    ) : (
                      <span className="shrink-0 text-[12px] font-medium text-slate-400">
                        Belum mulai
                      </span>
                    )}
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic mt-3 text-right text-[26px] leading-[2] text-slate-900"
                  >
                    {d.arab}
                  </p>
                  <p className="mt-1 text-[13px] italic text-slate-500">
                    {d.latin}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    {d.arti}
                  </p>
                  {d.keterangan && (
                    <p className="mt-2 text-[12px] text-slate-400">
                      {d.keterangan}
                    </p>
                  )}

                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => hit(d)}
                      disabled={status === "selesai"}
                      aria-label={`${d.judul}: ${nilai} dari ${d.ulang}`}
                      className={`flex h-11 min-w-[86px] items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-bold touch-manipulation ${warnaTombol}`}
                    >
                      {status === "selesai" && <IkonCentang className="h-4 w-4" />}
                      {nilai} / {d.ulang}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
