type CounterButtonProps = {
  done: boolean;
  onTap: () => void;
};

export default function CounterButton({ done, onTap }: CounterButtonProps) {
  return (
    <button
      type="button"
      onClick={onTap}
      disabled={done}
      aria-label={done ? "Putaran selesai" : "Tambah hitungan"}
      className="counter-ring absolute top-[236px] left-1/2 flex h-[106px] w-[106px] -translate-x-1/2 items-center justify-center rounded-full p-[8px] touch-manipulation disabled:opacity-100"
    >
      <span className="counter-face flex h-full w-full items-center justify-center rounded-full">
        {done ? (
          <span
            className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#2fa36b]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[12px] w-[12px]"
            >
              <path d="m5 13 4 4 10-10" />
            </svg>
          </span>
        ) : (
          <span className="h-[13px] w-[13px] rounded-full bg-white/45 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]" />
        )}
      </span>
    </button>
  );
}
