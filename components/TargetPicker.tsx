import { useState } from "react";
import BottomSheet from "./BottomSheet";

type Preset = { label: string; value: number | null };

const PRESETS: Preset[] = [
  { label: "33", value: 33 },
  { label: "99", value: 99 },
  { label: "100", value: 100 },
  { label: "∞", value: null },
];

const SELECTED =
  "flex h-[34px] min-w-[62px] items-center justify-center rounded-full bg-[#1557d6] px-3 text-[13px] font-semibold text-white shadow-sm";
const IDLE =
  "flex h-[34px] items-center justify-center rounded-full border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 shadow-[0_1px_3px_rgba(30,58,138,0.08)]";

type TargetPickerProps = {
  target: number | null;
  onChange: (target: number | null) => void;
};

export default function TargetPicker({ target, onChange }: TargetPickerProps) {
  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState("");
  const [error, setError] = useState(false);

  const openSheet = () => {
    setRaw(target === null ? "" : String(target));
    setError(false);
    setOpen(true);
  };

  const isCustom = target !== null && !PRESETS.some((p) => p.value === target);

  const save = () => {
    const value = Number(raw);
    if (!/^\d+$/.test(raw.trim()) || value < 1 || value > 9999) {
      setError(true);
      return;
    }
    onChange(value);
    setOpen(false);
  };

  return (
    <>
      <div className="mt-9 flex w-full max-w-[343px] items-center justify-between gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onChange(preset.value)}
            className={target === preset.value ? SELECTED : IDLE}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={openSheet}
          className={isCustom ? SELECTED : IDLE}
        >
          Custom
        </button>
      </div>

      <BottomSheet
        open={open}
        title="Target Custom"
        subtitle="Tentukan jumlah hitungan per putaran."
        onClose={() => setOpen(false)}
      >
        <label
          htmlFor="target-custom"
          className="mt-5 block text-[12px] font-medium text-slate-600"
        >
          Jumlah target
        </label>
        <input
          id="target-custom"
          type="number"
          inputMode="numeric"
          min={1}
          max={9999}
          value={raw}
          onChange={(e) => {
            setRaw(e.target.value);
            setError(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
          }}
          className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-[15px] text-slate-900 outline-none ${
            error ? "border-red-400" : "border-slate-200"
          } focus:border-[#1557d6]`}
        />
        <p
          className={`mt-2 text-[12px] ${
            error ? "text-red-500" : "text-slate-400"
          }`}
        >
          {error
            ? "Masukkan angka bulat antara 1 hingga 9999."
            : "Masukkan angka antara 1 hingga 9999."}
        </p>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-10 flex-1 rounded-full border border-slate-200 bg-white text-[14px] font-semibold text-slate-700"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={save}
            className="h-10 flex-1 rounded-full bg-[#1557d6] text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(21,87,214,0.3)]"
          >
            Simpan
          </button>
        </div>
      </BottomSheet>
    </>
  );
}
