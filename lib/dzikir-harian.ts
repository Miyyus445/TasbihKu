import type { HarianState, Sesi } from "@/types/tasbih";
import isi from "./dzikir-pagi-petang.json";

// Bentuk data di lib/dzikir-pagi-petang.json. Isi teks hanya dari file itu
// (placeholder dulu), bukan dari ingatan.
export type DzikirHarian = {
  id: string;
  judul: string;
  sesi: Sesi[];
  arab: string;
  latin: string;
  arti: string;
  ulang: number;
  keterangan: string;
};

const data = isi as { sumber: string; dzikir: DzikirHarian[] };

export const SUMBER = data.sumber;
export const DAFTAR_DZIKIR: DzikirHarian[] = data.dzikir;

export function dzikirSesi(sesi: Sesi): DzikirHarian[] {
  return DAFTAR_DZIKIR.filter((d) => d.sesi.includes(sesi));
}

export function kunciHarian(sesi: Sesi, id: string): string {
  return `${sesi}:${id}`;
}

export type StatusDzikir = "belum" | "jalan" | "selesai";

export function statusDzikir(ulang: number, hitung: number): StatusDzikir {
  if (hitung <= 0) return "belum";
  if (hitung >= ulang) return "selesai";
  return "jalan";
}

export function hitungSelesai(
  list: DzikirHarian[],
  progress: Record<string, number>,
  sesi: Sesi,
): number {
  return list.filter(
    (d) => (progress[kunciHarian(sesi, d.id)] ?? 0) >= d.ulang,
  ).length;
}

export function persentase(selesai: number, total: number): number {
  return total === 0 ? 0 : Math.round((selesai / total) * 100);
}

// progress dari hari lain tidak boleh terbawa → kosongkan
export function samakanTanggal(harian: HarianState, today: string): HarianState {
  return harian.date === today ? harian : { date: today, progress: {} };
}
