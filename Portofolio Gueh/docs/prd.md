# Product Requirements Document (PRD)

## 1. Produk
Website portofolio pribadi untuk **Radhitya Aji Pratama**, mahasiswa Universitas Negeri Surabaya, Prodi Pendidikan Teknologi Informasi (PTI).

Referensi visual: `https://pan-build-06591903.figma.site/` (struktur & nuansa diadopsi), warna diubah ke tema biru gelap.

## 2. Tujuan
- Wadah menampilkan profil, proyek, dan sertifikat.
- Sarana personal branding bagi rekruter, dosen, dan kolega.
- Menampilkan sertifikat (PDF/JPG/PNG) yang bisa dilihat langsung.

## 3. Target Pengguna
- Rekruter / pemangku kepentingan industri.
- Dosen / pembimbing akademik.
- Rekan mahasiswa dan komunitas.

## 4. Fitur

### 4.1 Fitur Utama
| No | Fitur | Prioritas | Status |
|----|-------|-----------|--------|
| 1 | Hero: nama, role, bio singkat, CTA kontak | Wajib | TODO |
| 2 | About: bio + pendidikan | Wajib | TODO |
| 3 | Certificates: galeri sertifikat + viewer PDF/gambar | Wajib | TODO |
| 4 | Projects: daftar proyek | Penting | TODO |
| 5 | Contact: email + WhatsApp | Wajib | TODO |
| 6 | Tema gelap biru | Wajib | TODO |
| 7 | Responsif mobile-first | Wajib | TODO |

### 4.2 Fitur Tambahan (Post-MVP)
- Filter kategori sertifikat/proyek.
- Download CV.
- Blog / catatan.

## 5. Non-Fungsi
- Responsif mobile-first.
- Load cepat (< 2s di 3G).
- Aksesibilitas WCAG 2.1 AA (kontras, keyboard, alt text).
- SEO dasar (title, meta description, Open Graph).

## 6. Tech Stack
- Vite + React 18
- Tailwind CSS 3.x
- Icon: lucide-react (atau heroicons)
- Tanpa backend; data statis lokal

## 7. KPI Keberhasilan
- Waktu load < 2s
- LCP < 2.5s
- Tidak ada error di console

## 8. Acceptance Criteria
- [ ] Semua tautan eksternal membuka tab baru dengan `rel="noopener"`.
- [ ] Viewer sertifikat berfungsi di mobile dan desktop.
- [ ] Warna aksen utama `#3B82F6`.
- [ ] Background dasar `#0F172A`.
- [ ] Lighthouse Performance >= 90, Accessibility >= 95.
