# Agent Guide - Koreksi

## Deskripsi
Agen ini membantu membangun Web App "Koreksi" untuk koreksi otomatis soal pilihan ganda.

## Aturan Umum
- Ikuti gaya desain pada `design.md` (Flat Design Corporativo).
- Tanpa database; gunakan `localStorage`.
- Fokus fitur Pilihan Ganda.
- Bahasa UI: Indonesia.
- Gunakan library ringan (Canvas API untuk image processing).

## Alur Kerja
1. Buat/kelola paket soal (nama paket + kunci jawaban).
2. Ambil gambar lembar jawaban via kamera.
3. Deteksi jawaban (analisis piksel untuk area opsi A-E).
4. Bandingkan dengan kunci, hitung skor.
5. Tampilkan skor total.

## Struktur File
- `index.html` — UI utama.
- `style.css` — styling sesuai design.md.
- `app.js` — logika kamera, deteksi, penyimpanan, penilaian.
- `docs/` — dokumentasi (prd.md, agent.md, design.md).
