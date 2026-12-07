type BottomSheetProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
};

export default function BottomSheet({
  open,
  title,
  subtitle,
  onClose,
  children,
}: BottomSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-[375px] rounded-t-[22px] bg-white px-5 pt-3 pb-6 shadow-[0_-8px_30px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="mx-auto mb-4 block h-[4px] w-[40px] rounded-full bg-slate-200" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-title text-[17px] font-bold text-slate-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              className="h-[13px] w-[13px]"
              aria-hidden="true"
            >
              <path d="m4 4 8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
