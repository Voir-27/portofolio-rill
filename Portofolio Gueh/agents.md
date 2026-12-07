# Agents Configuration (agents.md)

## 1. Peran Agent
Dokumen ini menjelaskan pembagian kerja agent pada proyek Portofolio Radhitya Aji Pratama.

## 2. Agent & Tanggung Jawab

### 2.1 Planner
- Menyusun PRD, desain, appflow, schema, implementation plan.
- Menjaga scope sesuai MVP.
- Output: dokumen di `docs/`.

### 2.2 Builder (Implementasi)
- Setup Vite + Tailwind.
- Menulis komponen React sesuai `desain.md`.
- Mematuhi palet biru gelap, mobile-first.

### 2.3 Reviewer
- Cek konsistensi dengan dokumen.
- Cek aksesibilitas & responsif.
- Jalankan build + Lighthouse.

## 3. Aturan Kerja
- Bahasa kode & komentar: konsisten, minimalis.
- Tanpa dependency baru kecuali sesuai `implementationplan.md`.
- Setiap perubahan mengacu ke `docs/` sebagai sumber kebenaran.
- Data konten nyata (proyek, sosmed) menyusul dari pemilik.

## 4. Konvensi
- Komponen: PascalCase (`CertificateCard.jsx`).
- Hook: camelCase diawali `use` (`useScrollReveal.js`).
- Data: kebab/lowercase file (`certificates.js`).
- Commit: `feat:`, `fix:`, `docs:`, `style:`.

## 5. Definition of Done
- Fitur sesuai acceptance criteria `prd.md`.
- Lolos build tanpa warning fatal.
- Responsif di 360px, 768px, 1280px.
- Tidak ada error console.

## 6. Kontak Pemilik
- Nama: Radhitya Aji Pratama
- Email: radhityaajipratama27@gmail.com
- WhatsApp: 085649095564
