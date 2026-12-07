# Implementation Plan (implementationplan.md)

## Prasyarat
- Node.js 18+ dan npm.
- Editor: VS Code.

## 1. Setup Proyek
```bash
cd "D:\Kodingan\Portofolio Gueh"
npm create vite@latest . -- --template react
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install lucide-react
```

## 2. Konfigurasi
- `tailwind.config.js`: set `content`, extend warna biru + slate.
- `src/index.css`: direktif `@tailwind base/components/utilities`, font Inter.
- `index.html`: title, meta description, Open Graph, preconnect font.

## 3. Struktur Folder
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Certificates.jsx
│   ├── CertificateCard.jsx
│   ├── CertificateModal.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── Section.jsx        (wrapper judul + padding)
├── data/
│   ├── profile.js
│   ├── certificates.js
│   └── projects.js
├── hooks/
│   ├── useActiveSection.js
│   └── useScrollReveal.js
├── App.jsx
├── main.jsx
└── index.css
public/
├── images/
├── certificates/
└── projects/
```

## 4. Urutan Pengerjaan
1. Setup Vite + Tailwind + struktur folder.
2. Data statis (`profile`, `certificates`, `projects`) dengan placeholder.
3. Komponen dasar: `Section`, `Navbar`, `Footer`.
4. `Hero` + `About`.
5. `Certificates` + `CertificateCard` + `CertificateModal` (viewer PDF/gambar).
6. `Projects` + `ProjectCard` (empty state).
7. `Contact`.
8. Hook scroll reveal + active section.
9. Responsif + aksesibilitas pass.
10. SEO meta + aset OG.

## 5. Milestone
| M | Deliverable |
|---|-------------|
| M1 | Proyek jalan, Tailwind aktif, tema gelap biru |
| M2 | Hero + About selesai |
| M3 | Certificates + viewer berfungsi |
| M4 | Projects + Contact selesai |
| M5 | Responsif, aksesibilitas, SEO, polish |

## 6. Verifikasi
- `npm run dev` tanpa error console.
- `npm run build` sukses.
- `npm run preview` cek produksi.
- Uji modal PDF & gambar di mobile viewport.
- Lighthouse: Performance >= 90, Accessibility >= 95.

## 7. Risiko
| Risiko | Mitigasi |
|--------|----------|
| Aset sertifikat belum ada | Pakai placeholder + mudah ganti di `public/certificates` |
| PDF besar berat | Lazy-load iframe, tampilkan setelah klik |
| Kontras biru gelap kurang | Cek rasio, gunakan acuan palet di desain.md |

## 8. Di Luar Cakupan
- Backend / CMS.
- Autentikasi.
- Komentar / form kontak server-side.
