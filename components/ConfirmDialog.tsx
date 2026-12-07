type ConfirmDialogProps = {
  open: boolean;
  dzikirName: string;
  count: number;
  target: number | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmDialog({
  open,
  dzikirName,
  count,
  target,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 px-4"
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-reset-title"
        className="w-full max-w-[303px] rounded-2xl bg-white px-5 pt-6 pb-5 text-center shadow-[0_18px_50px_rgba(15,23,42,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="mx-auto mb-4 flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#fde9e5]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e8654a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[20px] w-[20px]"
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 3v6h-6" />
          </svg>
        </span>

        <h2
          id="confirm-reset-title"
          className="font-title text-[16px] font-bold text-slate-900"
        >
          Reset hitungan?
        </h2>
        <p className="mt-1.5 text-[13px] leading-[1.45] text-slate-500">
          Hitungan {dzikirName} saat ini ({count} / {target ?? "∞"}) akan
          direset kembali ke 0.
        </p>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 flex-1 rounded-full border border-slate-200 bg-white text-[14px] font-semibold text-slate-700"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 flex-1 rounded-full bg-[#e5484d] text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(229,72,77,0.3)]"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
