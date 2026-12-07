type CompletePanelProps = {
  dzikirName: string;
  target: number;
  onNext: () => void;
  onReset: () => void;
};

export default function CompletePanel({
  dzikirName,
  target,
  onNext,
  onReset,
}: CompletePanelProps) {
  return (
    <div className="mt-9 w-full max-w-[343px] rounded-2xl bg-white px-4 py-4 shadow-[0_6px_24px_rgba(30,58,138,0.10)]">
      <div className="flex items-start gap-3">
        <span
          className="mt-[2px] flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#fdf3c7]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8a6d1f"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[13px] w-[13px]"
          >
            <path d="m5 13 4 4 10-10" />
          </svg>
        </span>
        <div>
          <h2 className="font-title text-[15px] font-bold text-slate-900">
            Putaran selesai
          </h2>
          <p className="mt-1 text-[13px] leading-[1.45] text-slate-500">
            {target} hitungan {dzikirName} telah tercapai!
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={onReset}
          className="h-10 flex-1 rounded-full border border-slate-200 bg-white text-[14px] font-semibold text-slate-700 shadow-[0_1px_3px_rgba(30,58,138,0.06)]"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onNext}
          className="h-10 flex-1 rounded-full bg-[#1557d6] text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(21,87,214,0.3)]"
        >
          Lanjut putaran
        </button>
      </div>
    </div>
  );
}
