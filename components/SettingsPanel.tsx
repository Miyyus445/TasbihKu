import BottomSheet from "./BottomSheet";
import type { TasbihState } from "@/types/tasbih";

type SettingsPanelProps = {
  open: boolean;
  settings: TasbihState["settings"];
  onToggle: (key: keyof TasbihState["settings"]) => void;
  onClose: () => void;
};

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
  onClose,
}: SettingsPanelProps) {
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
    </BottomSheet>
  );
}
