import CounterButton from "./CounterButton";

export default function TasbihDevice() {
  return (
    <div className="relative mt-6 h-[460px] w-[270px]">
      <div className="strap-glass absolute inset-y-0 left-1/2 w-[102px] -translate-x-1/2 rounded-[51px] shadow-[0_12px_36px_rgba(30,58,138,0.18)] backdrop-blur-xl">
        <span className="strap-hole absolute top-[18px] left-1/2 h-[22px] w-[22px] -translate-x-1/2 rounded-full" />
        <span className="strap-hole absolute top-[430px] left-1/2 h-[22px] w-[22px] -translate-x-1/2 rounded-full" />
      </div>

      <div className="tasbih-body absolute top-[44px] left-1/2 h-[366px] w-[270px] -translate-x-1/2 rounded-[76px]">
        <div className="absolute top-[26px] right-[18px] left-[18px] flex items-center justify-between">
          <span className="body-plate rounded-[5px] px-[10px] py-[5px] text-[9px] font-semibold tracking-[0.09em] text-white/90">
            tasbih counter
          </span>
          <span className="body-plate rounded-[5px] px-[10px] py-[5px] text-[9px] font-semibold tracking-[0.06em] text-white/90">
            Putaran 2
          </span>
        </div>

        <div className="lcd-bezel absolute top-[58px] left-1/2 h-[107px] w-[194px] -translate-x-1/2 rounded-[9px] p-[5px]">
          <div className="lcd-screen relative h-full w-full overflow-hidden rounded-[5px]">
            <span
              aria-hidden="true"
              className="font-orbitron absolute top-[14px] left-[12px] text-[56px] leading-none font-bold tracking-[0.06em] text-[#cdd9c6]"
            >
              88
            </span>
            <span className="font-orbitron absolute top-[12px] right-[10px] text-[58px] leading-none font-bold tracking-[0.02em] text-[#26392c]">
              24
            </span>
            <span className="font-orbitron absolute right-[13px] bottom-[10px] text-[15px] font-semibold text-[#3b4d3f]">
              / 33
            </span>
          </div>
        </div>

        <div className="absolute top-[190px] left-1/2 flex w-[184px] -translate-x-1/2 justify-between">
          <div className="relative flex flex-col items-center">
            <span className="metal-dot h-[25px] w-[25px] rounded-full" />
            <span className="absolute top-[31px] -left-[17px] w-[60px] text-center text-[9px] font-semibold tracking-[0.12em] text-white/90">
              KURANG
            </span>
          </div>
          <div className="relative flex flex-col items-center">
            <span className="metal-dot h-[25px] w-[25px] rounded-full" />
            <span className="absolute top-[31px] -right-[17px] w-[60px] text-center text-[9px] font-semibold tracking-[0.12em] text-white/90">
              RESET
            </span>
          </div>
        </div>

        <CounterButton />

        <span className="absolute bottom-[9px] left-1/2 -translate-x-1/2 text-[9px] font-semibold tracking-[0.18em] text-white/85">
          COUNT
        </span>
      </div>
    </div>
  );
}
