# AGENT_BUILD.md

Dibaca oleh AI agent. Ikuti persis. Jangan menebak. Kalau ada yang tidak jelas, TANYA dulu.
Acuan fitur lengkap: `docs/PRD-TasbihKu.md`. File ini hanya mengatur CARA membangun.

## 0. KONTEKS PROJECT
- Nama project: TasbihKu
- Tujuan 1 kalimat: Web tasbih digital mobile-first untuk menghitung dzikir, dipakai tanpa melihat layar, progres tersimpan di perangkat.
- Fitur inti (urut prioritas):
  1. Tap counter + reset + minus
  2. Target (33/99/100/∞/custom) + berhenti otomatis + alarm saat selesai putaran
  3. Ganti dzikir (3 bawaan + custom user) + simpan progres + getar/suara
- Entitas data utama: Dzikir (nama, angka, target, putaran), Pengaturan (getar, suara)
- Sumber data eksternal: tidak ada
- Backend / database / login: TIDAK ADA di project ini
- Fase yang dikerjakan SEKARANG: Fase 0

## 1. ATURAN KERAS
1. Kerjakan hanya fase yang tertulis di "Fase yang dikerjakan SEKARANG". Jangan menyentuh fase lain.
2. Jangan menambah library, folder, atau fitur di luar dokumen ini dan `docs/PRD-TasbihKu.md`.
3. Stack di bagian 2 sudah final. Jangan menyarankan alternatif.
4. Berikan kode lengkap per file dengan path-nya. Tidak boleh potongan "..." atau "sisanya sama".
5. Jangan membuat backend, API route, database, atau login.
6. Kalau perintah cek gagal 2 kali berturut-turut: BERHENTI. Tulis apa yang dicoba, error lengkap, dan lapisan yang dicurigai (Logic / Storage / Browser API / Deploy). Tunggu arahan manusia.
7. Penjelasan singkat. Maksimal 5 baris di luar kode.
8. Jangan menulis teks Arab dari ingatan. Teks Arab hanya dari input manusia.

## 2. STACK (dikunci)
- Next.js (App Router) + TypeScript
- Tailwind CSS
- State: React hooks (tanpa library state tambahan)
- Penyimpanan: localStorage
- Package manager: npm
- Deploy: Vercel
- Tidak dipakai: Prisma, PostgreSQL/Neon, Nest.js, Turborepo, Bun, Docker, library audio, library animasi

## 3. STRUKTUR FOLDER (dikunci)
```
app/
  layout.tsx
  page.tsx
  manifest.ts            (mulai Fase 5)
components/
  TasbihDevice.tsx
  CounterButton.tsx
  TargetPicker.tsx
  DzikirPicker.tsx
  SettingsPanel.tsx
hooks/
  useTasbih.ts
  useFeedback.ts         (getar + suara)
  useWakeLock.ts
lib/
  storage.ts
  dzikir-default.ts
types/
  tasbih.ts
public/
  sounds/                (file alarm, mulai Fase 4)
  icons/                 (mulai Fase 5)
```
Nama file: kebab-case untuk non-komponen, PascalCase untuk komponen React.

## 4. MODEL DATA (dikunci)
```ts
type Dzikir = {
  id: string
  name: string
  isDefault: boolean
  count: number
  target: number | null   // null = ∞
  rounds: number
}

type TasbihState = {
  activeDzikirId: string
  dzikirs: Dzikir[]
  settings: { vibrate: boolean; sound: boolean }
}
```
Disimpan di localStorage dengan satu key: `tasbih-state`.

## 5. ATURAN LOGIKA (dikunci)
- Tap: count +1. Kalau `count === target` → status "selesai", tap tidak menambah angka.
- Selesai: tampilkan pilihan "Lanjut putaran" (count = 0, rounds +1) dan "Reset" (count = 0).
- Minus: count -1, tidak pernah di bawah 0.
- Reset (pojok kiri atas): count = 0. Kalau count > 0, minta konfirmasi singkat.
- Minus (pojok kanan atas).
- Target ∞ (`null`): tidak pernah selesai, tidak ada alarm.
- Ganti target saat berjalan: count tidak direset.
- Custom target: bilangan bulat 1 sampai 10.000.
- Dzikir bawaan (3: Subhanallah, Alhamdulillah, Allahu Akbar) tidak bisa dihapus. Dzikir custom bisa dihapus.
- Nama dzikir custom: tidak boleh kosong, maksimal 40 karakter.

## 6. CATATAN TEKNIS
- localStorage hanya boleh diakses di client component. Baca setelah mount supaya tidak error hydration.
- Bungkus akses localStorage dengan try/catch. Kalau gagal, app tetap jalan tanpa simpan.
- Getar: `navigator.vibrate()`. Tidak jalan di iOS Safari. Cek `'vibrate' in navigator` sebelum memakai.
- Suara/alarm: pakai elemen `Audio` dari file di `public/sounds/`. Harus dipicu dari tap user (aturan browser).
- Layar menyala: Screen Wake Lock API. Cek dukungan, kalau tidak ada diabaikan tanpa error.
- Tombol tap: `touch-action: manipulation` supaya tidak zoom saat tap cepat.
- Layout acuan lebar 375px; di desktop tampil di tengah.

## 7. FASE BUILD
Tiap fase punya CEK yang harus lolos sebelum dianggap selesai. Setelah lolos, ingatkan manusia untuk commit Git.

### Fase 0: Deploy kosong
Kerjakan:
- Inisialisasi Next.js + TypeScript + Tailwind (App Router) di root repo yang sudah ada. Jangan menghapus atau menimpa folder `docs/`
- Halaman beranda berisi teks "TasbihKu"
- Deploy ke Vercel

CEK:
- `npm run build` sukses tanpa error
- URL Vercel menampilkan beranda

### Fase 1: UI tasbih statis
Kerjakan:
- Tampilan tasbih counter ala foto referensi (badan biru, layar angka, tombol bulat besar)
- Tombol Reset (kiri atas) dan Minus (kanan atas) tampil, belum berfungsi
- Angka masih statis
- Jangan menambah logika apa pun

CEK:
- Tampilan terlihat benar di lebar 375px
- `npm run build` sukses

### Fase 2: Logic counter
Kerjakan:
- `hooks/useTasbih.ts` dan `types/tasbih.ts`
- Tap, reset, minus sesuai bagian 5
- `TargetPicker`: 33 / 99 / 100 / ∞ / custom
- Status selesai + pilihan "Lanjut putaran" / "Reset" (belum ada suara)
- Satu dzikir dulu (belum ada ganti dzikir)

CEK:
- Tap 5x → angka 5; minus → 4; minus berkali-kali → berhenti di 0
- Target 33: tap sampai 33 → berhenti, tap lagi tidak menambah
- "Lanjut putaran" → angka 0, putaran +1
- Target ∞: tap tidak pernah berhenti
- Ganti target di tengah jalan: angka tidak berubah

### Fase 3: Ganti dzikir + simpan progres
Kerjakan:
- `lib/dzikir-default.ts` (3 bawaan), `DzikirPicker`
- Tambah dan hapus dzikir custom sesuai bagian 5
- `lib/storage.ts`: simpan dan baca `tasbih-state`
- Progres tiap dzikir terpisah

CEK:
- Refresh halaman → dzikir, angka, target, putaran tetap
- Ganti dzikir → angka masing-masing tidak tercampur
- Dzikir custom: tambah, muncul, hapus; yang bawaan tidak bisa dihapus
- localStorage dikosongkan manual → app tetap jalan dengan data awal

### Fase 4: Getar, suara, layar menyala
Kerjakan:
- `hooks/useFeedback.ts`: getar dan suara tiap tap; alarm + getar pola panjang saat selesai putaran
- `SettingsPanel`: switch getar dan suara (tersimpan di state)
- `hooks/useWakeLock.ts`
- File alarm di `public/sounds/` (file disediakan manusia, jangan membuat sendiri)

CEK (di HP Android):
- Tap → terasa getar; switch getar OFF → tidak getar
- Selesai putaran → alarm bunyi
- Layar tidak mati selama halaman terbuka
- Di iPhone/desktop tanpa getar → app tetap jalan tanpa error

### Fase 5: Responsif + PWA
Kerjakan:
- Rapikan layout mobile (375px) dan desktop (1280px)
- `app/manifest.ts`, ikon di `public/icons/`
- Bisa di-install dan jalan offline

CEK:
- Tampilan rapi di 375px dan 1280px
- Bisa di-install ke layar utama HP
- Mode pesawat → app tetap terbuka dan bisa dipakai
- `npm run build` sukses

### Fase 6: Opsional (hanya kalau diminta manusia)
Pilih satu per siklus:
- Riwayat harian + streak
- Dzikir pagi/petang / Al-Matsurat / doa harian (teks Arab dari manusia)
- Pilihan nada alarm

CEK: sesuai fitur yang dikerjakan, ditentukan bersama manusia sebelum mulai.

## 8. FORMAT LAPORAN SETELAH SELESAI
```
Fase: [nomor]
File diubah: [daftar path]
Cara ngetes: [1-3 langkah]
Hasil CEK: [lolos/gagal per butir]
Hal yang harus disediakan manusia: [kalau ada, mis. file alarm, ikon]
```
