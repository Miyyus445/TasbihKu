import CounterButton from "./CounterButton";

export default function TasbihDevice() {
  return (
    <div className="tasbih-body relative h-[440px] w-[280px] rounded-[140px]">
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/25 via-transparent to-transparent" />

      <div className="absolute top-[46px] left-1/2 -translate-x-1/2 rounded-md bg-black px-3 py-[5px] shadow-md">
        <span className="text-[10px] font-medium tracking-[0.12em] text-white">
          tasbih counter
        </span>
      </div>

      <div className="absolute top-[94px] left-1/2 flex -translate-x-1/2 flex-col items-center">
        <div className="relative">
          <div className="rounded-md bg-black p-[6px] shadow-lg">
            <div className="lcd-screen relative h-[66px] w-[150px] overflow-hidden rounded-[3px] px-2">
              <span className="absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[44px] leading-none tracking-[0.14em] text-black/10">
                88
              </span>
              <span className="absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[44px] leading-none font-bold tracking-[0.14em] text-[#2c3b31]">
                00
              </span>
            </div>
          </div>

          <div className="absolute top-1 left-full ml-3 flex flex-col gap-3">
            <span className="metal-dot block h-6 w-6 rounded-full" />
            <span className="metal-dot block h-6 w-6 rounded-full" />
          </div>
        </div>

        <div className="mt-2 flex w-[152px] justify-between text-[9px] font-medium tracking-[0.18em] text-white/90">
          <span>COUNT</span>
          <span>RESET</span>
        </div>
      </div>

      <CounterButton />
    </div>
  );
}
