![TasbihKu](docs/design/banner-1200x630.png)

# TasbihKu

Tasbih digital berbasis web untuk menghitung dzikir. Tampilannya meniru tasbih counter fisik, dibuat mobile-first, bisa dipakai tanpa melihat layar, dan progresnya tersimpan di perangkat. Tanpa login, tanpa iklan, tanpa backend.

**Demo:** https://tasbihku.vercel.app/

## Fitur

- **Tap counter**: tombol besar, angka bertambah seketika, tanpa zoom saat tap cepat
- **KURANG dan RESET** di badan tasbih (RESET meminta konfirmasi bila angka lebih dari 0)
- **Target**: 33, 99, 100, tanpa batas (∞), atau custom (1 sampai 9.999)
- **Selesai putaran**: counter berhenti otomatis, alarm bunyi, getar, lalu pilih "Lanjut putaran" atau "Reset"
- **Ganti dzikir**: 3 dzikir bawaan (Subhanallah, Alhamdulillah, Allahu Akbar) dan dzikir buatan sendiri; progres tiap dzikir terpisah; menghapus dzikir meminta konfirmasi
- **Simpan progres** di perangkat (localStorage): dzikir aktif, angka, target, putaran, pengaturan
- **Pengaturan** getar, suara, dan pilihan nada alarm (Genta, Lonceng, Embun)
- **Layar tetap menyala** selama halaman dibuka (Screen Wake Lock)
- **PWA**: bisa di-install ke layar utama dan tetap jalan offline

## Teknologi

- Next.js (App Router) + TypeScript
- Tailwind CSS
- State dengan React hooks, penyimpanan dengan localStorage
- Font lewat `next/font/google`: Orbitron, Red Hat Display, Commissioner
- Service worker buatan sendiri (tanpa library tambahan)
- Deploy di Vercel

## Menjalankan di komputer sendiri

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Untuk mencoba fitur PWA dan offline, gunakan mode production karena service worker hanya aktif di sana:

```bash
npm run build
npm run start
```

## Struktur singkat

```
app/            halaman, layout, manifest PWA
components/     TasbihDevice, CounterButton, TargetPicker, DzikirPicker, SettingsPanel, dll.
hooks/          useTasbih, useFeedback, useWakeLock
lib/            storage (localStorage), dzikir bawaan
types/          tipe data
public/         ikon, file alarm, service worker
docs/           PRD, panduan build, desain
```

## Dokumentasi

- [PRD](docs/PRD-TasbihKu.md): kebutuhan dan batasan fitur
- [AGENT_BUILD](docs/AGENT_BUILD.md): aturan dan fase pembangunan
- [Desain](docs/design): layar utama dan panel-panel pendukung, dibuat di Google Stitch

## Catatan

- Getar memakai `navigator.vibrate`, jadi tidak jalan di iOS Safari. Fitur lain tetap berjalan.
- Data hanya disimpan di perangkat dan tidak dikirim ke mana pun. Menghapus data situs di browser akan menghapus progres.

## Kredit

- Efek suara alarm: Universfield di Pixabay
- Desain antarmuka dirancang bersama Google Stitch dan Canva

Proyek bulanan Desember 2026.