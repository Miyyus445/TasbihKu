export default function CounterButton() {
  return (
    <button
      type="button"
      aria-label="Tombol hitung"
      className="counter-ring touch-manipulation absolute bottom-[42px] left-1/2 h-[148px] w-[148px] -translate-x-1/2 rounded-full p-[9px]"
    >
      <span className="counter-face block h-full w-full rounded-full" />
    </button>
  );
}
