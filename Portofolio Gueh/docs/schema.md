# Data Schema (schema.md)

Tanpa backend. Data statis disimpan sebagai modul JS di `src/data/`. Bentuk mengikuti TS/JSON.

## 1. Profile
```js
{
  name: "Radhitya Aji Pratama",
  role: "Mahasiswa Pendidikan Teknologi Informasi",
  university: "Universitas Negeri Surabaya",
  major: "Pendidikan Teknologi Informasi",
  bio: "Mahasiswa yang kuliah di Universitas Negeri Surabaya di Prodi Pendidikan Teknologi Informasi.",
  email: "radhityaajipratama27@gmail.com",
  whatsapp: "085649095564",        // tampilan
  whatsappIntl: "6285649095564",   // untuk wa.me
  avatar: "/images/avatar.jpg",
  socials: [
    { name: "GitHub", url: "", icon: "github" },
    { name: "LinkedIn", url: "", icon: "linkedin" },
    { name: "Instagram", url: "", icon: "instagram" }
  ]
}
```

## 2. Certificate
```js
{
  id: "cert-001",
  title: "Nama Sertifikat",
  issuer: "Penerbit",
  year: 2025,
  type: "pdf",          // "pdf" | "image"
  thumbnail: "/certificates/xxx-thumb.jpg",
  file: "/certificates/xxx.pdf",  // pdf atau jpg/png
  tags: ["Web", "Pelatihan"]
}
```

## 3. Project
```js
{
  id: "proj-001",
  title: "Nama Proyek",
  description: "Deskripsi singkat proyek.",
  tech: ["React", "Tailwind"],
  image: "/projects/xxx.jpg",
  repoUrl: "",
  demoUrl: "",
  year: 2025
}
```

## 4. NavItem
```js
{ id: "about", label: "About", href: "#about" }
```

## 5. Struktur File Data
```
src/data/
├── profile.js
├── certificates.js
└── projects.js
```

## 6. Struktur Aset
```
public/
├── images/       (avatar, og-image)
├── certificates/ (pdf, jpg, png)
└── projects/     (thumbnail proyek)
```

## 7. Catatan
- `whatsappIntl` dipakai untuk `https://wa.me/<nomor>`, `whatsapp` untuk tampilan.
- `type` menentukan render di modal (gambar vs pdf/iframe).
- Field kosong (URL proyek/sosmed) boleh `""`; UI sembunyikan bila kosong.
