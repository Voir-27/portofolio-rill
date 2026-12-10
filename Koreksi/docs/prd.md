# PRD - Koreksi Otomatis Pilgan
## Tujuan
Web app koreksi soal pilihan ganda otomatis dari lembar jawaban fisik via kamera web.
## Fitur Utama
1. Akses kamera web (MediaDevices API) di browser.
2. Deteksi jawaban (lingkaran dicoret) pada lembar jawaban khusus.
3. Simpan kunci jawaban per "Nama Paket" menggunakan localStorage (tanpa DB).
4. Validasi: Pilihan ganda (Benar=1, Salah=0).
5. Output: Skor total.
## Batasan
- Fokus Pilihan Ganda (isian dikembangkan nanti).
- Hanya menggunakan localStorage.
- Platform Web (Laptop/HP).
