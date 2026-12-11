// Kunci tanggal memakai tanggal lokal, bukan toISOString() (UTC → salah di jam 00.00-07.00 WIB)
export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function shiftKey(key: string, delta: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return todayKey(new Date(y, m - 1, d + delta));
}

const aktif = (history: Record<string, number>, key: string): boolean =>
  (history[key] ?? 0) > 0;

export function tambahTap(
  history: Record<string, number>,
  key: string,
): Record<string, number> {
  return { ...history, [key]: (history[key] ?? 0) + 1 };
}

export function kurangiTap(
  history: Record<string, number>,
  key: string,
): Record<string, number> {
  const next = { ...history };
  if ((next[key] ?? 0) - 1 > 0) next[key] = (next[key] ?? 0) - 1;
  else delete next[key]; // jadi 0 → hapus kuncinya
  return next;
}

// Jumlah hari aktif berturut-turut yang berakhir hari ini;
// kalau hari ini belum aktif tapi kemarin aktif, hitung dari kemarin (belum putus).
export function hitungStreak(
  history: Record<string, number>,
  today: string = todayKey(),
): number {
  let cursor = today;
  if (!aktif(history, cursor)) {
    cursor = shiftKey(today, -1);
    if (!aktif(history, cursor)) return 0;
  }
  let streak = 0;
  while (aktif(history, cursor)) {
    streak++;
    cursor = shiftKey(cursor, -1);
  }
  return streak;
}

// Rangkaian hari aktif berturut-turut terpanjang di seluruh riwayat.
export function hitungTerpanjang(history: Record<string, number>): number {
  const keys = Object.keys(history)
    .filter((k) => aktif(history, k))
    .sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const key of keys) {
    run = prev !== null && shiftKey(prev, 1) === key ? run + 1 : 1;
    if (run > best) best = run;
    prev = key;
  }
  return best;
}

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

// 7 hari terakhir yang BERAKHIR hari ini (urut kiri → kanan: 6 hari lalu → hari ini).
export function ambil7Hari(
  history: Record<string, number>,
  today: string = todayKey(),
): { key: string; label: string; total: number }[] {
  const result: { key: string; label: string; total: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const key = shiftKey(today, -i);
    const [y, m, d] = key.split("-").map(Number);
    result.push({
      key,
      label: HARI[new Date(y, m - 1, d).getDay()],
      total: history[key] ?? 0,
    });
  }
  return result;
}
