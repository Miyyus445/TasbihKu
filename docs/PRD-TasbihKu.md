# PRD: Tasbih Digital v1.2

Status: Final (pertanyaan terbuka sudah dijawab)
Tanggal: 3 Desember 2026

## 1. Ringkasan
Web tasbih digital mobile-first untuk menghitung dzikir. Tampilannya meniru tasbih counter fisik (tombol besar, layar angka), dipakai sambil tidak melihat layar. Tanpa login, data tersimpan di perangkat.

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
- Tanpa login, akun, dan sinkron antar perangkat.
- Tanpa backend dan database.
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

### Could Have
| ID | Fitur | Catatan |
|----|-------|---------|
| F11 | Riwayat harian + streak | **Dikerjakan (Fase 6):** total tap per hari + streak (hari aktif berturut-turut); riwayat dan streak disimpan/hitung di perangkat |
| F12 | Dzikir pagi/petang atau Al-Matsurat | **Dikerjakan (Fase 6):** daftar dzikir pagi/petang dari file JSON, tiap dzikir punya penghitung ulang sendiri (0 → `ulang`), progres harian tersimpan di perangkat. Akses lewat tombol "Dzikir" bar bawah → menu "Dzikir & Doa": Dzikir Pagi & Petang (aktif), Al-Ma'tsurat (segera). Kartu aktif otomatis saat isi dzikir tersedia di lib/dzikir-pagi-petang.json; isi harus dari sumber tepercaya |
| F13 | Doa harian | Tampil di menu "Dzikir & Doa" sebagai kartu "Doa Harian" berstatus **Segera** (nonaktif, isi menyusul) |
| F14 | Pilihan nada alarm | **Dikerjakan (Fase 6):** 3 nada — Genta (bawaan), Lonceng, Embun; pilihan disimpan di perangkat |

## 6. Aturan Khusus
- Target ∞: tidak pernah berhenti, tidak ada alarm.
- Ganti target saat berjalan: angka tidak direset.
- Saat selesai putaran, tap tidak menambah angka sampai user memilih aksi.
- Custom target dibatasi wajar (mis. maksimal 9.999).
- Hapus dzikir custom wajib lewat ConfirmDialog.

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
- Data hanya di perangkat, tidak dikirim ke mana pun.

## 10. Data
Disimpan di localStorage: dzikir aktif, daftar dzikir custom buatan user, per dzikir (angka, target, putaran), pengaturan getar/suara.
File alarm berupa file audio statis di folder proyek (`public/sounds`), bukan di database.

## 11. Risiko
| Risiko | Dampak | Penanganan |
|--------|--------|------------|
| iOS tidak mendukung `navigator.vibrate` | Tidak ada getar di iPhone | Suara sebagai cadangan |
| Browser memblokir suara tanpa interaksi | Alarm tidak bunyi | Audio dipicu dari tap user |
| localStorage terhapus (mode privat / hapus data) | Progres hilang | Beri tahu user; ekspor data ditunda |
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