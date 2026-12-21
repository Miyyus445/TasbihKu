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
- Entitas data utama: Dzikir (nama, angka, target, putaran), Pengaturan (getar, suara), Riwayat harian
- Sumber data eksternal: Supabase (Auth + Postgres) untuk login dan sinkron
- Backend / database / login: Supabase. Login email + password, OPSIONAL (Mode Tamu tetap jalan penuh dengan localStorage). Local-first: UI baca localStorage dulu, sinkron ke Supabase saat online + login.
- Fase yang dikerjakan SEKARANG: Fase 7 (Setup Supabase + Login/Logout/Tamu)
- Catatan: isi dzikir pagi/petang (Fase 6) ditunda, data awal `lib/dzikir-pagi-petang.json` tetap kosong

## 1. ATURAN KERAS
1. Kerjakan hanya fase yang tertulis di "Fase yang dikerjakan SEKARANG". Jangan menyentuh fase lain.
2. Jangan menambah library, folder, atau fitur di luar dokumen ini dan `docs/PRD-TasbihKu.md`.
3. Stack di bagian 2 sudah final. Jangan menyarankan alternatif.
4. Berikan kode lengkap per file dengan path-nya. Tidak boleh potongan "..." atau "sisanya sama".
5. Backend memakai Supabase (Auth + Postgres) lewat `@supabase/supabase-js` + `@supabase/ssr`. Jangan membuat API route/backend sendiri. Login email + password (Google menyusul, opsional). Login TIDAK wajib — Mode Tamu harus tetap jalan penuh.
6. Kalau perintah cek gagal 2 kali berturut-turut: BERHENTI. Tulis apa yang dicoba, error lengkap, dan lapisan yang dicurigai (Logic / Storage / Browser API / Deploy). Tunggu arahan manusia.
7. Penjelasan singkat. Maksimal 5 baris di luar kode.
8. Jangan menulis teks Arab dari ingatan. Teks Arab hanya dari input manusia.
9. Acuan visual ada di `docs/design/` (gambar + kode HTML dari Stitch + sistem desain). Kode HTML Stitch hanya untuk DIBACA sebagai acuan, jangan disalin mentah. Dilarang memakai Tailwind CDN, `<script>` demo, atau `<link>` Google Fonts/Material Symbols.
10. File `.env.local` wajib masuk `.gitignore`. Client hanya memakai `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
11. Service role key DILARANG ada di repo atau dipakai di client.
12. Semua tabel wajib punya Row Level Security (user hanya akses barisnya sendiri). Leaderboard lewat view yang hanya memuat user opt-in, tanpa email.

## 2. STACK (dikunci)
- Next.js (App Router) + TypeScript
- Tailwind CSS
- State: React hooks (tanpa library state tambahan)
- Penyimpanan utama: localStorage (local-first, tetap jadi sumber baca pertama UI)
- Auth + DB: Supabase — `@supabase/supabase-js` + `@supabase/ssr`
- Font: Orbitron (angka LCD), Red Hat Display (judul), Commissioner (teks UI), Amiri (teks Arab dzikir harian), lewat `next/font/google` (bawaan Next.js, bukan library tambahan)
- Ikon: SVG inline buatan sendiri, tanpa library ikon
- Package manager: npm
- Deploy: Vercel
- Tidak dipakai: Prisma, Neon, Nest.js, Turborepo, Bun, Docker, library audio, library animasi, service role key di client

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
  BottomSheet.tsx
  CompletePanel.tsx
  ConfirmDialog.tsx
  HistorySheet.tsx
  DzikirHarian.tsx
  DzikirMenu.tsx
  AuthSheet.tsx         (daftar/masuk email+password, Fase 7)
  AkunMenu.tsx          (status akun + keluar, Fase 7)
hooks/
  useTasbih.ts
  useFeedback.ts         (getar + suara)
  useWakeLock.ts
lib/
  storage.ts
  dzikir-default.ts
  history.ts
  dzikir-pagi-petang.json (isi dzikir dari manusia)
  dzikir-harian.ts        (fungsi murni dzikir harian)
  supabase/
    client.ts             (browser client, Fase 7)
    sync.ts               (sinkron + aturan gabung, Fase 8)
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
  settings: { vibrate: boolean; sound: boolean; alarmTone: 'genta' | 'lonceng' | 'embun' }
  history: Record<string, number>
  harian: { date: string; progress: Record<string, number> }
}
```
Disimpan di localStorage dengan satu key: `tasbih-state`.
`settings.alarmTone` default `'genta'`. State lama tanpa `alarmTone` dibaca sebagai `'genta'` (bukan error).
`history`: kunci = tanggal lokal format `"YYYY-MM-DD"` (dibuat dari getFullYear/getMonth/getDate, bukan `toISOString()` karena UTC), nilai = total tap hari itu. State lama tanpa `history` dibaca sebagai `{}` (bukan error).
`harian`: `date` = kunci tanggal lokal `"YYYY-MM-DD"` (sama seperti `history`, dibuat dari getFullYear/getMonth/getDate, bukan `toISOString()`); `progress` = kunci `"{sesi}:{id}"` (mis. `pagi:contoh-1`), nilai = jumlah dzikir yang sudah terbaca hari itu. Default `{ date: "", progress: {} }`. State lama tanpa `harian` dibaca sebagai `{ date: "", progress: {} }` (bukan error).

### Usulan tabel Supabase (semua wajib RLS, Fase 7/8)
```sql
-- profil & opt-in leaderboard
profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  show_in_leaderboard boolean not null default false
)

-- salinan state per user (satu baris per user)
tasbih_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
)

-- total tap per tanggal (untuk riwayat + skor leaderboard)
daily_counts (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  count integer not null default 0,
  primary key (user_id, day)
)
```
RLS: user hanya bisa SELECT/INSERT/UPDATE/DELETE barisnya sendiri (`auth.uid() = user_id` / `auth.uid() = id`). Leaderboard memakai view terpisah yang hanya memuat user dengan `show_in_leaderboard = true` dan `display_name` saja (tanpa email).

## 5. ATURAN LOGIKA (dikunci)
- Tap: count +1. Kalau `count === target` → status "selesai", tap tidak menambah angka.
- Selesai: tampilkan pilihan "Lanjut putaran" (count = 0, rounds +1) dan "Reset" (count = 0).
- Minus: count -1, tidak pernah di bawah 0.
- Reset (tombol RESET di badan tasbih, sisi kanan bawah layar LCD): count = 0. Kalau count > 0, tampilkan konfirmasi singkat.
- Kurang (tombol KURANG di badan tasbih, sisi kiri bawah layar LCD): count -1.
- Target ∞ (`null`): tidak pernah selesai, tidak ada alarm.
- Ganti target saat berjalan: count tidak direset.
- Custom target: bilangan bulat 1 sampai 9.999.
- Dzikir bawaan (3: Subhanallah, Alhamdulillah, Allahu Akbar) tidak bisa dihapus. Dzikir custom bisa dihapus.
- Nama dzikir custom: tidak boleh kosong, maksimal 40 karakter.
- Nada alarm: `settings.alarmTone` (`'genta'` | `'lonceng'` | `'embun'`, default `'genta'`), dipakai saat alarm selesai putaran. Dipilih di bagian "Nada alarm" pada SettingsPanel, tersimpan di localStorage. Saat switch Suara mati, bagian nada alarm tidak bisa diklik. Nada yang dipilih juga dibunyikan saat tombol play barisnya ditekan.
- Hapus dzikir custom wajib lewat ConfirmDialog.
- Riwayat harian: `history[tanggal lokal]` +1 hanya pada tap yang benar-benar menambah angka (tap yang tertahan karena target tercapai tidak dihitung); KURANG −1 hanya pada kurang yang benar-benar mengurangi angka (minimal 0; kalau jadi 0 kuncinya dihapus). RESET, "Lanjut putaran", dan ganti dzikir tidak mengubah riwayat.
- Hari "aktif" = total hari itu lebih dari 0. Streak sekarang = jumlah hari aktif berturut-turut yang berakhir hari ini; kalau hari ini belum aktif tapi kemarin aktif, hitung dari kemarin (belum putus); selain itu 0. Streak terpanjang = rangkaian hari aktif berturut-turut terpanjang di seluruh riwayat. Keduanya dihitung dari `history`, tidak disimpan terpisah.
- Tanggal dihitung ulang saat tap dan saat HistorySheet dibuka (hari berganti saat app terbuka).
- Dzikir harian (pagi & petang): isi dari `lib/dzikir-pagi-petang.json` (`{ sumber, dzikir: [{ id, judul, sesi, arab, latin, arti, ulang, keterangan }] }`). Jangan pernah menulis teks Arab/latin/arti dari ingatan; data awal dibiarkan kosong (`{"sumber":"","dzikir":[]}`) sampai isi dari sumber tepercaya tersedia.
- Tap tombol hitung pada kartu: progress +1 sampai sama dengan `ulang`; sesudah itu kartu berstatus selesai dan tap tidak menambah.
- Keadaan kartu: belum mulai (0), berjalan (1 sampai `ulang`-1), selesai (sama dengan `ulang`).
- Baris progres: "X dari N selesai" + persentase, N = jumlah dzikir di sesi aktif. Kalau semua selesai → banner "Dzikir {pagi/petang} selesai".
- Sesi tanpa dzikir menampilkan kondisi kosong.
- `harian.date` wajib kunci tanggal lokal (getFullYear/getMonth/getDate), bukan `toISOString()`. Kalau berbeda dengan hari ini, `progress` dikosongkan otomatis saat app dibuka dan saat halaman Dzikir Harian dibuka.
- Tab default Dzikir Harian: jam lokal sebelum 12.00 = Pagi, selain itu Petang. Tanggal dan jam hanya dihitung setelah mount / saat halaman dibuka (dampak `new Date()` saat render = build prerender gagal).
- Getar dzikir harian: pakai fungsi getar di `useFeedback` (tiap tap; getar lebih panjang saat satu dzikir selesai). Alarm tidak diputar.
- Mode Tamu (belum login): semua fitur jalan penuh dengan localStorage `tasbih-state` seperti sekarang; tidak ada panggilan Supabase. Jangan pernah memaksa login.
- Ajakan login: di SettingsPanel ("Masuk untuk simpan di akun") dan di HistorySheet ("Data hanya tersimpan di perangkat ini"), hanya saat belum login.
- Local-first: UI membaca localStorage dulu dan menampilkan; perubahan ditulis ke localStorage, lalu disinkronkan ke Supabase hanya saat online DAN sudah login. Offline tetap jalan penuh (PWA).
- Login pertama (gabung data lokal → akun): riwayat per tanggal ambil nilai **terbesar** antara lokal dan akun (bukan dijumlah); dzikir custom digabung berdasarkan id (id sama dipakai satu); pengaturan ikut data akun jika sudah ada.
- Login di HP lain: tarik data akun ke localStorage perangkat itu.
- Logout: kosongkan data lokal milik akun (demi privasi perangkat bersama), app kembali ke kondisi tamu bersih.
- Leaderboard (opsional, Fase 9): hanya user login yang opt-in toggle `show_in_leaderboard` dengan `display_name`; skor = total tap dari riwayat (`daily_counts`); skor belum anti-cheat — jangan klaim sebaliknya.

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
- Acuan: `docs/design/` (gambar layar utama; kode HTML Stitch hanya dibaca)
- Header: judul "TasbihKu" di tengah, tanpa tombol di pojok
- Chip dzikir aktif ("Subhanallah" + panah), belum berfungsi
- Badan tasbih: strap vertikal kaca buram (atas dan bawah, ada lubang), pelat "tasbih counter" dan badge "Putaran 2" menyatu dengan badan, layar LCD (angka gaya 7-segmen, "/ 33" di bawah angka), tombol KURANG (kiri) dan RESET (kanan) sejajar dengan tepi layar LCD, tombol tap perak besar, label "COUNT" hanya di bawah tombol tap
- Baris target: 33, 99, 100, ∞, Custom (33 terpilih)
- Bar bawah: tombol "Dzikir" dan "Pengaturan"
- Semua statis: angka tetap, belum ada state, belum ada klik
- Jangan menambah logika apa pun

CEK:
- Tampilan terlihat benar di lebar 375px dan cocok dengan gambar layar utama di `docs/design/`
- `npm run build` sukses

### Fase 2: Logic counter
Kerjakan:
- `hooks/useTasbih.ts` dan `types/tasbih.ts`
- Tap, reset, minus sesuai bagian 5
- `TargetPicker`: 33 / 99 / 100 / ∞ / Custom (Custom membuka `BottomSheet` berisi input angka + Simpan/Batal)
- Status selesai: tampilkan `CompletePanel` ("Putaran selesai", tombol "Lanjut putaran" dan "Reset"); LCD berubah hijau keemasan (belum ada suara)
- `ConfirmDialog` "Reset hitungan?" (Batal / Reset) saat tombol RESET ditekan dan count > 0
- Satu dzikir dulu (belum ada ganti dzikir)

CEK:
- Tap 5x → angka 5; minus → 4; minus berkali-kali → berhenti di 0
- Target 33: tap sampai 33 → berhenti, tap lagi tidak menambah
- "Lanjut putaran" → angka 0, putaran +1
- Target ∞: tap tidak pernah berhenti
- Ganti target di tengah jalan: angka tidak berubah

### Fase 3: Ganti dzikir + simpan progres
Kerjakan:
- `lib/dzikir-default.ts` (3 bawaan), `DzikirPicker` (`BottomSheet` berisi daftar dzikir: bawaan berlabel "Bawaan", dzikir buatan user punya tombol hapus, tombol "Tambah dzikir")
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
- `SettingsPanel` (`BottomSheet` berisi switch Getar dan Suara, tersimpan di state)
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
- Riwayat harian + streak ← selesai (sudah lolos CEK)
- Dzikir pagi/petang / Al-Matsurat / doa harian (teks Arab dari manusia) ← sedang dikerjakan
- Pilihan nada alarm ← selesai (sudah lolos CEK)

CEK (dzikir pagi & petang):
- Data awal `lib/dzikir-pagi-petang.json` kosong: `{ "sumber": "", "dzikir": [] }`; isi dzikir hanya ditambahkan manusia dari sumber tepercaya
- Tombol "Dzikir" di bar bawah membuka overlay menu "Dzikir & Doa" (bukan route baru, gambar L): kartu "Dzikir Pagi & Petang" aktif membuka overlay Dzikir Harian bila ada minimal satu dzikir di data, dan bila data kosong kartu itu abu-abu berlabel "Segera" serta tidak bisa diklik (sama dengan kartu "Al-Ma'tsurat" dan "Doa Harian" yang selalu abu-abu "Segera"); back Dzikir Harian → menu, back menu → layar utama; chip "Subhanallah ˅" tetap membuka pemilih dzikir
- Layar utama tanpa kartu tipis: jarak antar blok dirapikan supaya muat di 375x667 tanpa scroll, judul "TasbihKu" terlihat penuh, dan bar bawah (Dzikir/Riwayat/Pengaturan) selalu terlihat
- Overlay: header panah kembali + judul "Dzikir Harian", tab Pagi/Petang (default sesuai jam: <12.00 = Pagi), baris progres, daftar kartu sesuai gambar I
- Setelah ada isi dzikir, tiap dzikir di sesi tampil sebagai kartu; tap tombol hitung naik +1 sampai "ulang" lalu kartu "Selesai" dan tap tidak menambah; keadaan 0 = "Belum mulai", 1..ulang-1 = "Berjalan", = ulang = "Selesai"
- Baris progres "X dari N selesai" + persentase (N = jumlah dzikir sesi aktif); semua selesai → banner "Dzikir pagi selesai" (gambar J)
- Sesi tanpa dzikir (data awal kosong = kedua tab) → kondisi kosong "Belum ada dzikir di sesi ini" (gambar K)
- Refresh → progres harian tetap; lewat tengah malam lalu buka app / buka Dzikir Harian → progress dikosongkan otomatis; state lama tanpa `harian` jadi `{ date: "", progress: {} }` tanpa error
- Getar aktif → getar tiap tap dan getar lebih panjang saat satu dzikir selesai; alarm tidak diputar; getar mati → tidak ada getar
- Teks Arab memakai font Amiri dengan `dir="rtl"` dan `lang="ar"`; isi dzikir hanya dari `lib/dzikir-pagi-petang.json`, tidak boleh ditulis dari ingatan
- `npm run build` sukses

CEK (riwayat harian + streak):
- Bar bawah di layar utama berisi 3 tombol sama lebar: Dzikir, Riwayat (ikon grafik batang SVG inline), Pengaturan; tombol Riwayat membuka HistorySheet
- HistorySheet: kartu Streak dan Terpanjang, kartu "Hari ini", grafik batang 7 hari terakhir yang BERAKHIR HARI INI dengan label hari asli (Sen, Sel, Rab, ...); batang hari ini biru royal, lainnya biru muda; angka total di atas batang; nilai 0 tetap tampil sebagai batang pendek; tanpa label "Sen - Min" di pojok kanan (cukup judul "7 hari terakhir"); tanpa library grafik (div/CSS)
- Belum ada hari aktif sama sekali → kondisi kosong: "Belum ada riwayat. / Mulai dzikir hari ini."
- Tap menambah riwayat hari ini +1; tap saat target tercapai tidak mengubah riwayat; KURANG mengurangi 1 (minimal 0, kunci hilang saat 0); RESET / Lanjut putaran / ganti dzikir tidak mengubah riwayat
- Refresh → riwayat tetap; state lama tanpa `history` jadi `{}` tanpa error; lewat tengah malam lalu tap atau buka Riwayat → "Hari ini", streak, dan grafik ikut berganti hari
- `npm run build` sukses

CEK (pilihan nada alarm):
- Bagian "Nada alarm" di SettingsPanel menampilkan radio Genta (label "Bawaan"), Lonceng, Embun; baris terpilih biru muda seperti daftar dzikir
- Pilih Lonceng → refresh → tetap Lonceng; state lama tanpa `alarmTone` otomatis jadi Genta tanpa error
- Tombol play di tiap baris membunyikan nada baris itu dan menghentikan nada yang sedang bunyi
- Switch Suara mati → bagian nada alarm abu-abu dan tidak bisa diklik (termasuk tombol play)
- Selesai putaran → alarm memakai nada yang dipilih
- Offline: 3 file nada ikut ter-cache (sw.js precache)
- `npm run build` sukses

### Fase 7: Setup Supabase + Login/Logout/Tamu
Kerjakan:
- Proyek Supabase dibuat manusia; `.env.local` diisi manusia (masuk `.gitignore`) berisi hanya `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Install `@supabase/supabase-js` + `@supabase/ssr`; buat `lib/supabase/client.ts`
- Buat tabel `profiles` (dan yang lain bila perlu) dengan RLS; email + password auth aktif
- `AuthSheet.tsx` (BottomSheet daftar/masuk email + password), `AkunMenu.tsx` (status akun + tombol "Keluar")
- Ajakan login di SettingsPanel ("Masuk untuk simpan di akun") dan HistorySheet ("Data hanya tersimpan di perangkat ini") — hanya saat belum login
- Login Google belum dikerjakan (opsional menyusul)

CEK:
- Tanpa login → semua fitur jalan persis seperti sebelumnya (Mode Tamu utuh)
- Daftar / masuk email+password berhasil; refresh halaman tetap login; "Keluar" → kembali ke kondisi tamu bersih
- `git status` tidak pernah menampilkan `.env.local`; tidak ada service role key di repo atau di client
- Client hanya memakai `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `npm run build` sukses

### Fase 8: Sinkron data + aturan gabung
Kerjakan:
- Tabel `tasbih_data` dan `daily_counts` dengan RLS (user hanya barisnya sendiri)
- `lib/supabase/sync.ts`: baca localStorage → tampilkan → tulis ke Supabase saat online + login; tarik data akun saat login
- Aturan gabung login pertama: riwayat per tanggal ambil nilai terbesar, dzikir custom digabung by id, pengaturan ikut data akun jika sudah ada
- Logout: kosongkan data lokal milik akun

CEK:
- Login pertama di perangkat yang sudah punya data → data lokal tetap tampil; riwayat per tanggal nilai terbesar (tidak dobel); dzikir custom hasil gabungan id unik; pengaturan ikut akun bila sudah ada
- Login di HP lain (tanpa data lokal) → data akun muncul di HP itu
- Logout → data akun hilang dari perangkat, app jalan sebagai tamu
- Mode pesawat / offline → semua fitur tetap jalan; online lagi → sinkron jalan
- User A tidak bisa membaca/mengubah baris user B (RLS)
- `npm run build` sukses

### Fase 9: Leaderboard (opsional — hanya kalau diminta manusia)
Kerjakan:
- Toggle "Tampil di leaderboard" + input nama tampilan (`profiles.show_in_leaderboard`, `profiles.display_name`)
- View leaderboard: hanya user opt-in, hanya nama tampilan + skor (tanpa email)
- Skor = total tap dari riwayat (`daily_counts`)
- Catat jujur di UI/dokumen: skor belum anti-cheat

CEK:
- Toggle mati (default) → user tidak muncul di leaderboard
- Toggle nyala → muncul dengan nama tampilan, tanpa email
- Skor = jumlah total tap dari riwayat user itu
- Tanpa login / tamu → tidak ada akses menulis leaderboard
- `npm run build` sukses

## 8. FORMAT LAPORAN SETELAH SELESAI
```
Fase: [nomor]
File diubah: [daftar path]
Cara ngetes: [1-3 langkah]
Hasil CEK: [lolos/gagal per butir]
Hal yang harus disediakan manusia: [kalau ada, mis. file alarm, ikon]
```