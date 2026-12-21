# PRD: Tasbih Digital v1.3

Status: Final (pertanyaan terbuka sudah dijawab)
Tanggal: 3 Desember 2026 (revisi: login & sinkron ke Supabase)

## 1. Ringkasan
Web tasbih digital mobile-first untuk menghitung dzikir. Tampilannya meniru tasbih counter fisik (tombol besar, layar angka), dipakai sambil tidak melihat layar. Mode Tamu: tanpa login, semua fitur jalan penuh dengan data di perangkat. Login opsional (email + password lewat Supabase) supaya data tersimpan di akun dan muncul di HP lain.

## 2. Masalah
- Tasbih fisik gampang lupa dibawa dan tidak bisa simpan progres.
- Web/app tasbih yang ada: penuh iklan, fiturnya tidak pas, atau ribet.
- Orang butuh counter yang cepat dibuka, nyaman dipencet, dan jelas kapan target tercapai.

## 3. Target Pengguna
Muslim yang dzikir harian lewat HP, sering sambil jalan, rebahan, atau tanpa melihat layar.

## 4. Tujuan & Non-Tujuan
**Tujuan**
- Tasbih yang mantap: tap responsif, target jelas, alarm saat selesai.
- Progres tidak hilang saat tab ditutup.
- Enak di HP (mobile-first).

**Non-tujuan (v1)**
- Bukan aplikasi native (Play Store / App Store).
- Login tidak wajib: semua fitur tetap jalan penuh tanpa akun (Mode Tamu).
- Tanpa backend buatan sendiri; memakai Supabase (Auth + Postgres) untuk login dan sinkron. Google login belum (opsional menyusul).
- Tanpa Al-Quran, hadits, jadwal sholat, kiblat, AI.

## 5. Kebutuhan Fungsional

### Must Have
| ID | Fitur | Kriteria diterima |
|----|-------|-------------------|
| F1 | Tap counter | Tap tombol besar → angka +1 seketika, tanpa delay, tanpa zoom saat tap cepat |
| F2 | Reset | Tombol RESET di badan tasbih (sisi kanan, sejajar tepi layar LCD) → angka kembali 0, dengan konfirmasi singkat bila angka > 0 |
| F3 | Kurang (minus) | Tombol KURANG di badan tasbih (sisi kiri, cerminan tombol RESET) → angka −1, tidak pernah di bawah 0 |
| F4 | Target | Pilihan 33 / 99 / 100 / ∞ / custom (bilangan bulat ≥ 1) |
| F5 | Selesai putaran | Angka = target → counter berhenti, alarm bunyi + getar; muncul pilihan "Lanjut putaran" / "Reset". Lanjut: angka 0, putaran +1 |
| F6 | Ganti dzikir | 3 dzikir bawaan (Subhanallah, Alhamdulillah, Allahu Akbar) + user bisa tambah dzikir sendiri (nama bebas, bisa dihapus); progres tiap dzikir tersimpan sendiri |
| F7 | Getar / suara | Tiap tap memberi umpan balik; bisa di-on/off di pengaturan. Alarm selesai putaran memakai nada pilihan user (3 nada: Genta, Lonceng, Embun; file audio statis di proyek) |
| F8 | Simpan progres | Tutup tab / refresh → dzikir, angka, target, putaran, dan pengaturan tetap |

### Should Have
| ID | Fitur | Catatan |
|----|-------|---------|
| F9 | Layar tetap menyala | Screen Wake Lock saat halaman dibuka |
| F10 | PWA | Bisa di-install ke layar utama, jalan offline |
| F15 | Login & Akun | **Login email + password via Supabase Auth** (Google opsional menyusul). Login TIDAK wajib — Mode Tamu tetap jalan penuh. Ajakan login "Masuk untuk simpan di akun" di Pengaturan dan di sheet Riwayat ("Data hanya tersimpan di perangkat ini") |
| F16 | Sinkron data | **Local-first:** UI membaca localStorage dulu, lalu sinkron ke Supabase saat online dan login. Offline tetap jalan (PWA) |

### Could Have
| ID | Fitur | Catatan |
|----|-------|---------|
| F11 | Riwayat harian + streak | **Dikerjakan (Fase 6):** total tap per hari + streak (hari aktif berturut-turut); riwayat dan streak disimpan/hitung di perangkat |
| F12 | Dzikir pagi/petang atau Al-Matsurat | **Dikerjakan (Fase 6):** daftar dzikir pagi/petang dari file JSON, tiap dzikir punya penghitung ulang sendiri (0 → `ulang`), progres harian tersimpan di perangkat. Akses lewat tombol "Dzikir" bar bawah → menu "Dzikir & Doa": Dzikir Pagi & Petang (aktif), Al-Ma'tsurat (segera). Kartu aktif otomatis saat isi dzikir tersedia di lib/dzikir-pagi-petang.json; isi harus dari sumber tepercaya |
| F13 | Doa harian | Tampil di menu "Dzikir & Doa" sebagai kartu "Doa Harian" berstatus **Segera** (nonaktif, isi menyusul) |
| F14 | Pilihan nada alarm | **Dikerjakan (Fase 6):** 3 nada — Genta (bawaan), Lonceng, Embun; pilihan disimpan di perangkat |
| F17 | Leaderboard "Top Dzikir" | **Fase terakhir dan opsional.** Hanya untuk user login yang opt-in (toggle) dengan nama tampilan. Skor = total tap dari riwayat. Catatan jujur: skor **belum anti-cheat** |

## 6. Aturan Khusus
- Target ∞: tidak pernah berhenti, tidak ada alarm.
- Ganti target saat berjalan: angka tidak direset.
- Saat selesai putaran, tap tidak menambah angka sampai user memilih aksi.
- Custom target dibatasi wajar (mis. maksimal 9.999).
- Hapus dzikir custom wajib lewat ConfirmDialog.

## 6b. Mode Tamu vs Akun
- **Mode Tamu:** tanpa login, semua fitur tasbih/riwayat/dzikir tetap jalan penuh dengan localStorage seperti sekarang. Tidak ada data yang dikirim ke server.
- **Akun (login opsional, didorong):** ajakan "Masuk untuk simpan di akun" di Pengaturan dan di sheet Riwayat ("Data hanya tersimpan di perangkat ini").
- **Login:** email + password via Supabase Auth. Google dicatat sebagai opsional menyusul.
- **Local-first:** UI membaca localStorage dulu, lalu sinkron ke Supabase saat online dan login. Offline tetap jalan (PWA).
- **Login pertama:** data lokal digabung ke akun. Aturan gabung:
  - Riwayat per tanggal: ambil nilai **terbesar** (bukan dijumlah, supaya tidak dobel).
  - Dzikir custom: digabung berdasarkan id.
  - Pengaturan: ikut data akun jika sudah ada.
- **Login di HP lain:** tarik data akun ke perangkat itu.
- **Logout:** kosongkan data lokal milik akun (demi privasi perangkat bersama), kembali ke kondisi tamu bersih.
- **Leaderboard "Top Dzikir":** fase terakhir dan opsional. Hanya user login yang opt-in (toggle) dengan nama tampilan. Skor = total tap dari riwayat. Skor **belum anti-cheat** (catatan jujur).

## 6c. Aturan Keras (Supabase)
- File `.env.local` masuk `.gitignore`.
- Client hanya memakai `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Service role key DILARANG ada di repo atau dipakai di client.
- Semua tabel wajib punya Row Level Security (user hanya akses barisnya sendiri); leaderboard lewat view yang hanya memuat user opt-in, tanpa email.
- Teks Arab hanya dari input manusia (aturan lama tetap berlaku).

## 7. Alur Pengguna
1. Buka web → lanjut dari progres terakhir.
2. Pilih dzikir dan target.
3. Tap berulang → angka naik, ada getar/suara.
4. Target tercapai → berhenti + alarm.
5. Pilih "Lanjut putaran" atau "Reset".

## 8. Acuan Tampilan
- Visual utama: tasbih counter fisik biru (layar angka, tombol bulat besar).
- Kurang (kiri) dan Reset (kanan) berupa dua tombol kecil simetris di badan tasbih. Tidak ada tombol di pojok layar.
- Desain final dibuat di Google Stitch (disimpan di `docs/design/`): layar utama, panel selesai putaran, target custom, daftar dzikir, pengaturan, konfirmasi reset.
- Target dan putaran selesai (acuan Dzikir App dan Tapsle).
- Mobile-first, lebar acuan 375px; di desktop tampil di tengah.

## 9. Kebutuhan Non-Fungsional
- Tap terasa instan (tanpa jeda yang terasa).
- Area tap luas, nyaman dipakai satu tangan.
- Ringan, tanpa iklan.
- Jalan di Android Chrome (wajib); iOS Safari tetap jalan, tapi tanpa getar.
- Mode Tamu: data hanya di perangkat, tidak dikirim ke mana pun.
- Dengan akun: data dikirim ke Supabase hanya saat online dan login; offline tetap bisa dipakai (PWA).

## 10. Data
**Mode Tamu (localStorage):** dzikir aktif, daftar dzikir custom buatan user, per dzikir (angka, target, putaran), pengaturan getar/suara, riwayat harian.
**Dengan akun (Supabase):** salinan state + riwayat per tanggal + profil. Rincian tabel di `docs/AGENT_BUILD.md` bagian Model Data.
File alarm berupa file audio statis di folder proyek (`public/sounds`), bukan di database.

## 11. Risiko
| Risiko | Dampak | Penanganan |
|--------|--------|------------|
| iOS tidak mendukung `navigator.vibrate` | Tidak ada getar di iPhone | Suara sebagai cadangan |
| Browser memblokir suara tanpa interaksi | Alarm tidak bunyi | Audio dipicu dari tap user |
| localStorage terhapus (mode privat / hapus data) | Progres hilang | Beri tahu user; ekspor data ditunda. User login: data masih ada di akun |
| Login di perangkat bersama | Data akun bocor ke pemakai berikutnya | Logout memutuskan data lokal milik akun |
| Gabung data login pertama | Data bisa tampak dobel/salah | Ikuti aturan gabung: riwayat per tanggal ambil nilai terbesar, dzikir by id |
| Skor leaderboard bisa dimanipulasi | Peringkat tidak adil | Skor belum anti-cheat (dijujurkan); leaderboard opsional |
| Scope melebar ke fitur ibadah lain | Tasbih tidak selesai | Ikuti prioritas Must Have dulu |

## 12. Indikator Berhasil
- Semua Must Have (F1–F8) jalan di HP.
- Refresh / tutup tab, progres aman.
- Dibuka lewat link deploy publik.
- Dipakai sendiri minimal seminggu tanpa bug mengganggu.

## 13. Jadwal (Desember 2026)
- Minggu 1: UI tasbih + tap + reset/minus
- Minggu 2: target, selesai putaran + alarm, ganti dzikir, simpan progres
- Minggu 3: getar/suara, wake lock, responsif, PWA, deploy
- Minggu 4: riwayat/streak, lalu dzikir pagi-petang/doa jika sempat

## 14. Keputusan (dulu pertanyaan terbuka)
- Dzikir bawaan: 3 saja (Subhanallah, Alhamdulillah, Allahu Akbar).
- Dzikir lain: user tambah sendiri, nama bebas.
- Alarm: 3 nada pilihan — Genta (bawaan), Lonceng, Embun; dipilih di Pengaturan dan disimpan di perangkat (F14 dikerjakan).
- Backend: Supabase (Auth + Postgres). Login email + password; Google opsional menyusul.
- Mode Tamu tetap wajib jalan penuh tanpa login; login didorong, bukan dipaksa.
- Sinkron local-first; aturan gabung login pertama: riwayat per tanggal nilai terbesar, dzikir custom by id, pengaturan ikut akun jika sudah ada.
- Logout mengosongkan data lokal milik akun → kembali ke kondisi tamu bersih.
- Leaderboard "Top Dzikir": fase terakhir, opsional, opt-in dengan nama tampilan; skor = total tap riwayat; belum anti-cheat.
- Aturan keras: `.env.local` di `.gitignore`; client hanya `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`; service role key dilarang di repo/client; semua tabel RLS.