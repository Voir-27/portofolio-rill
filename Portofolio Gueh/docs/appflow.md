# Application Flow (appflow.md)

## 1. Peta Halaman (Single Page)
Aplikasi SPA satu halaman dengan navigasi anchor. Opsional route terpisah bila konten membesar.

```
/ (Home)
├── Navbar (anchor: #about, #certificates, #projects, #contact)
├── Hero
├── About
├── Certificates
├── Projects
├── Contact
└── Footer
```

## 2. Alur Navigasi Utama
```
[Masuk situs]
   │
   ▼
[Hero tampil: nama, bio, CTA]
   │
   ├── Klik "Lihat Proyek" ──► scroll ke #projects
   ├── Klik "Kontak Saya"   ──► scroll ke #contact
   └── klik menu Navbar     ──► scroll ke section
```

## 3. Alur Viewer Sertifikat
```
[Section Certificates]
   │
   ▼
[User klik card sertifikat]
   │
   ▼
[Tentukan tipe file]
   ├── Gambar (jpg/png) ──► tampil <img> di modal
   └── PDF ──► tampil <iframe>/<embed> di modal
   │
   ├── Tombol "Buka tab baru" ──► window.open(file)
   └── Tombol tutup / Esc / klik overlay ──► modal tertutup
```

## 4. Alur Kontak
```
[Section Contact]
   ├── Klik Email   ──► mailto:radhityaajipratama27@gmail.com
   └── Klik WhatsApp ──► https://wa.me/6285649095564 (tab baru)
```

## 5. Alur Responsif
```
Desktop: nav horizontal, grid 3 kolom
Tablet:  nav horizontal, grid 2 kolom
Mobile:  nav hamburger, grid 1 kolom, modal fullscreen
```

## 6. State Global
- `theme`: selalu dark (fixed).
- `activeSection`: highlight menu aktif (IntersectionObserver).
- `modalFile`: file sertifikat yang dibuka (null = tertutup).

## 7. Error / Edge State
- File sertifikat gagal dimuat -> tampilkan pesan + tombol buka tab baru.
- Data proyek kosong -> tampilkan empty state "Proyek segera hadir".
- JS mati -> konten teks tetap terbaca (progressive enhancement).
