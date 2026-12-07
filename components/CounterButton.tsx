export default function CounterButton() {
  return (
    <div className="counter-ring absolute top-[236px] left-1/2 flex h-[106px] w-[106px] -translate-x-1/2 items-center justify-center rounded-full p-[8px]">
      <div className="counter-face relative flex h-full w-full items-center justify-center rounded-full">
        <span className="h-[13px] w-[13px] rounded-full bg-white/45 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]" />
      </div>
    </div>
  );
}
