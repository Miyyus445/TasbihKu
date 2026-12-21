import { DAFTAR_DZIKIR } from "@/lib/dzikir-harian";

// kartu pertama aktif hanya bila isi dzikir sudah tersedia di data
const ADA_ISI = DAFTAR_DZIKIR.length > 0;

type DzikirMenuProps = {
  open: boolean;
  onClose: () => void;
  onBukaHarian: () => void;
};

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

function IkonPanah({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function IkonChevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  );
}

type KartuProps = {
  judul: string;
  deskripsi: string;
  segera?: boolean;
  onClick?: () => void;
};

function Kartu({ judul, deskripsi, segera, onClick }: KartuProps) {
  const nonaktif = segera === true;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={nonaktif}
      className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left shadow-[0_1px_3px_rgba(15,23,42,0.05)] ${
        nonaktif
          ? "cursor-not-allowed border-slate-200 bg-white"
          : "border-slate-200 bg-white hover:border-[#1557d6]/35 hover:bg-[#eef4ff]"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          nonaktif ? "text-slate-400" : "bg-[#e6eefc] text-[#1557d6]"
        }`}
      >
        <IkonBuku className="h-[18px] w-[18px]" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span
            className={`text-[15px] font-bold ${
              nonaktif ? "text-slate-400" : "text-slate-900"
            }`}
          >
            {judul}
          </span>
          {nonaktif && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
              Segera
            </span>
          )}
        </span>
        <span
          className={`mt-0.5 block text-[13px] ${
            nonaktif ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {deskripsi}
        </span>
      </span>

      <IkonChevron
        className={`h-4 w-4 shrink-0 ${nonaktif ? "text-slate-300" : "text-slate-400"}`}
      />
    </button>
  );
}

export default function DzikirMenu({
  open,
  onClose,
  onBukaHarian,
}: DzikirMenuProps) {
  if (!open) return null;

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
            <IkonPanah className="h-4 w-4" />
          </button>
          <h2 className="font-title text-[17px] font-bold text-slate-900">
            Dzikir &amp; Doa
          </h2>
        </div>

        <p className="mt-4 text-[13px] text-slate-500">
          Bacaan dzikir dan doa lainnya.
        </p>

        <div className="mt-4 space-y-3">
          <Kartu
            judul="Dzikir Pagi & Petang"
            deskripsi="Bacaan harian dengan penghitung."
            segera={!ADA_ISI}
            onClick={ADA_ISI ? onBukaHarian : undefined}
          />
          <Kartu
            judul="Al-Ma'tsurat"
            deskripsi="Kumpulan dzikir pagi dan petang."
            segera
          />
          <Kartu
            judul="Doa Harian"
            deskripsi="Doa untuk kesehariannya."
            segera
          />
        </div>
      </div>
    </div>
  );
}
