# Design Specification (desain.md)

## 1. Prinsip
- Gelap, bersih, fokus konten.
- Aksen biru sebagai satu-satunya warna "hidup".
- Banyak ruang negatif, tipografi besar di hero.

## 2. Palet Warna (Tema Biru Gelap)
| Token | Hex | Pemakaian |
|-------|-----|-----------|
| `bg-base` | `#0F172A` | Background utama (slate-950) |
| `bg-surface` | `#1E293B` | Kartu/panel (slate-800) |
| `bg-elevated` | `#334155` | Hover kartu (slate-700) |
| `border` | `#334155` | Garis batas |
| `text-primary` | `#E2E8F0` | Teks utama (slate-200) |
| `text-muted` | `#94A3B8` | Teks sekunder (slate-400) |
| `accent` | `#3B82F6` | Tombol, link, highlight (blue-500) |
| `accent-hover` | `#2563EB` | Hover aksen (blue-600) |
| `accent-soft` | `#1E3A8A` | Latar highlight lembut (blue-900) |

## 3. Tipografi
- Font: `Inter` (fallback system-ui, sans-serif).
- Skala:
  - Hero: 3rem-4.5rem, bold.
  - Judul section: 2rem-2.5rem, semibold.
  - Body: 1rem-1.125rem.
  - Caption: 0.875rem, muted.

## 4. Spacing & Layout
- Container max-width `1152px` (max-w-6xl), padding horizontal `1rem-2rem`.
- Section padding vertikal `4rem-6rem`.
- Grid sertifikat: 1 kolom mobile, 2 tablet, 3 desktop.

## 5. Komponen

### 5.1 Navbar
- Sticky atas, blur backdrop, background `bg-base/80`.
- Logo nama kiri, menu kanan (About, Certificates, Projects, Contact).
- Mobile: hamburger -> drawer.

### 5.2 Hero
- Nama besar, role, satu paragraf bio, 2 tombol (Lihat Proyek, Kontak Saya).
- Opsional: foto/avatar bulat dengan ring biru.

### 5.3 Card Sertifikat
- Thumbnail (gambar) atau ikon PDF.
- Judul, penerbit, tahun.
- Klik -> buka modal viewer.

### 5.4 Modal Viewer
- Overlay `bg-black/70`.
- Konten:
  - Gambar: `<img>` fit.
  - PDF: `<iframe>` atau `<embed>`.
- Tombol tutup, dukung `Esc`.
- Tombol "Buka di tab baru".

### 5.5 Card Proyek
- Judul, deskripsi, tech tags, link repo/demo.

### 5.6 Contact
- Kartu email (mailto) dan WhatsApp (wa.me).
- Teks CTA.

## 6. Motion
- Transisi `150ms-300ms ease`.
- Fade/slide-in section saat scroll (IntersectionObserver).
- Hover: naik 2px + shadow aksen.

## 7. Aksesibilitas
- Kontras teks minimal 4.5:1.
- Fokus ring terlihat (`ring-2 ring-accent`).
- Semua gambar punya `alt`.
- Modal: focus trap + `aria-modal`.

## 8. State Komponen
- Hover, focus, active, disabled.
- Empty state (belum ada proyek/sertifikat).
- Loading skeleton saat data (opsional).
