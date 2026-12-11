import BottomSheet from "./BottomSheet";
import type { AlarmTone, TasbihState } from "@/types/tasbih";

type SettingsPanelProps = {
  open: boolean;
  settings: TasbihState["settings"];
  onToggle: (key: "vibrate" | "sound") => void;
  onToneChange: (tone: AlarmTone) => void;
  onPreview: (tone: AlarmTone) => void;
  onClose: () => void;
};

const TONES: { value: AlarmTone; label: string }[] = [
  { value: "genta", label: "Genta" },
  { value: "lonceng", label: "Lonceng" },
  { value: "embun", label: "Embun" },
];

function Switch({
  on,
  label,
  onToggle,
}: {
  on: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={`flex h-[26px] w-[46px] shrink-0 items-center rounded-full p-[3px] transition-colors ${
        on ? "bg-[#1557d6]" : "bg-slate-300"
      }`}
    >
      <span
        className={`block h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,42,0.25)] transition-transform ${
          on ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function SettingsPanel({
  open,
  settings,
  onToggle,
  onToneChange,
  onPreview,
  onClose,
}: SettingsPanelProps) {
  const toneDisabled = !settings.sound;
  return (
    <BottomSheet
      open={open}
      title="Pengaturan"
      subtitle="Umpan balik saat menekan tombol tasbih."
      onClose={onClose}
    >
      <div className="mt-4 rounded-2xl bg-[#f1f5f9] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1557d6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px] shrink-0"
            aria-hidden="true"
          >
            <rect x="7" y="3" width="10" height="18" rx="2" />
            <path d="M3 9v6M21 9v6" />
          </svg>
          <div className="flex-1">
            <p className="text-[14px] font-semibold text-slate-900">Getar</p>
            <p className="mt-0.5 text-[12px] leading-[1.4] text-slate-500">
              Getaran halus setiap kali menekan tombol.
            </p>
          </div>
          <Switch
            on={settings.vibrate}
            label="Getar"
            onToggle={() => onToggle("vibrate")}
          />
        </div>
      </div>

      <div className="mt-3 rounded-2xl bg-[#f1f5f9] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1557d6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px] shrink-0"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          </svg>
          <div className="flex-1">
            <p className="text-[14px] font-semibold text-slate-900">Suara</p>
            <p className="mt-0.5 text-[12px] leading-[1.4] text-slate-500">
              Alarm berbunyi saat putaran selesai.
            </p>
          </div>
          <Switch
            on={settings.sound}
            label="Suara"
            onToggle={() => onToggle("sound")}
          />
        </div>
      </div>

      <div
        aria-disabled={toneDisabled}
        className={`mt-3 rounded-2xl bg-[#f1f5f9] px-4 py-3.5 ${
          toneDisabled ? "opacity-50" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1557d6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px] shrink-0"
            aria-hidden="true"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <div className="flex-1">
            <p className="text-[14px] font-semibold text-slate-900">
              Nada alarm
            </p>
            <p className="mt-0.5 text-[12px] leading-[1.4] text-slate-500">
              Bunyi saat putaran selesai.
            </p>
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="Nada alarm"
          className="mt-3 space-y-2"
        >
          {TONES.map(({ value, label }) => {
            const selected = settings.alarmTone === value;
            return (
              <div
                key={value}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                  selected
                    ? "border-[#1557d6]/35 bg-[#eef4ff]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`Pilih nada ${label}`}
                  disabled={toneDisabled}
                  onClick={() => onToneChange(value)}
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${
                    selected ? "border-[#1557d6]" : "border-slate-300 bg-white"
                  }`}
                >
                  {selected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1557d6]" />
                  )}
                </button>

                <button
                  type="button"
                  disabled={toneDisabled}
                  onClick={() => onToneChange(value)}
                  className="flex-1 text-left text-[14px] font-medium text-slate-800"
                >
                  {label}
                  {value === "genta" && (
                    <span className="ml-2 rounded-full bg-[#dce8ff] px-2 py-0.5 text-[11px] font-semibold text-[#1557d6]">
                      Bawaan
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  aria-label={`Coba nada ${label}`}
                  disabled={toneDisabled}
                  onClick={() => onPreview(value)}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[11px] w-[11px]"
                    aria-hidden="true"
                  >
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </BottomSheet>
  );
}
