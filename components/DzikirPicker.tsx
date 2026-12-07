import { useState } from "react";
import BottomSheet from "./BottomSheet";
import ConfirmDialog from "./ConfirmDialog";
import type { Dzikir } from "@/types/tasbih";

type DzikirPickerProps = {
  open: boolean;
  dzikirs: Dzikir[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
};

export default function DzikirPicker({
  open,
  dzikirs,
  activeId,
  onSelect,
  onAdd,
  onRemove,
  onClose,
}: DzikirPickerProps) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [pendingRemove, setPendingRemove] = useState<Dzikir | null>(null);

  const stopAdding = () => {
    setAdding(false);
    setName("");
    setError(false);
  };

  const close = () => {
    stopAdding();
    setPendingRemove(null);
    onClose();
  };

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed || trimmed.length > 40) {
      setError(true);
      return;
    }
    onAdd(trimmed);
    stopAdding();
  };

  const confirmRemove = () => {
    if (pendingRemove) onRemove(pendingRemove.id);
    setPendingRemove(null);
  };

  const defaults = dzikirs.filter((d) => d.isDefault);
  const customs = dzikirs.filter((d) => !d.isDefault);

  const row = (dzikir: Dzikir) => {
    const selected = dzikir.id === activeId;
    return (
      <div
        key={dzikir.id}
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
          aria-label={`Pilih ${dzikir.name}`}
          onClick={() => onSelect(dzikir.id)}
          className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${
            selected
              ? "border-[#1557d6] bg-[#1557d6]"
              : "border-slate-300 bg-white"
          }`}
        >
          {selected && (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[10px] w-[10px]"
              aria-hidden="true"
            >
              <path d="m3.5 8.5 3 3 6-6" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelect(dzikir.id)}
          className="flex-1 text-left text-[14px] font-medium text-slate-800"
        >
          {dzikir.name}
        </button>

        {dzikir.isDefault ? (
          <span className="rounded-full bg-[#dce8ff] px-2.5 py-1 text-[11px] font-semibold text-[#1557d6]">
            Bawaan
          </span>
        ) : (
          <button
            type="button"
            aria-label={`Hapus ${dzikir.name}`}
            onClick={() => setPendingRemove(dzikir)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#e5484d] hover:bg-red-50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[15px] w-[15px]"
              aria-hidden="true"
            >
              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <BottomSheet
        open={open}
        title="Daftar dzikir"
        subtitle="Pilih bacaan aktif atau tambah dzikir baru."
        onClose={close}
      >
        <div
          role="radiogroup"
          aria-label="Daftar dzikir"
          className="mt-4 space-y-2"
        >
          {defaults.map(row)}

          {customs.length > 0 && (
            <>
              <p className="pt-3 text-[11px] font-semibold tracking-[0.08em] text-slate-400">
                DZIKIR BUATAN ANDA
              </p>
              {customs.map(row)}
            </>
          )}
        </div>

        {adding ? (
          <div className="mt-4">
            <input
              type="text"
              value={name}
              maxLength={40}
              autoFocus
              placeholder="Nama dzikir"
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
              className={`h-11 w-full rounded-lg border bg-white px-3 text-[15px] text-slate-900 outline-none ${
                error ? "border-red-400" : "border-slate-200"
              } focus:border-[#1557d6]`}
            />
            <p
              className={`mt-2 text-[12px] ${
                error ? "text-red-500" : "text-slate-400"
              }`}
            >
              {error
                ? "Nama tidak boleh kosong, maksimal 40 karakter."
                : "Maksimal 40 karakter."}
            </p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={stopAdding}
                className="h-11 flex-1 rounded-full border border-slate-200 bg-white text-[14px] font-semibold text-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={submit}
                className="h-11 flex-1 rounded-full bg-[#1557d6] text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(21,87,214,0.3)]"
              >
                Simpan
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1557d6] text-[15px] font-semibold text-white shadow-[0_3px_10px_rgba(21,87,214,0.3)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Tambah dzikir
          </button>
        )}
      </BottomSheet>

      <ConfirmDialog
        open={pendingRemove !== null}
        title="Hapus dzikir?"
        message={`Dzikir "${pendingRemove?.name ?? ""}" beserta hitungannya (${pendingRemove?.count ?? 0}/${pendingRemove?.rounds ?? 0}) akan dihapus dan tidak bisa dikembalikan.`}
        confirmLabel="Hapus"
        onCancel={() => setPendingRemove(null)}
        onConfirm={confirmRemove}
      />
    </>
  );
}
