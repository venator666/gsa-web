# Griyo Sumber Agung — Website Company Profile

Company profile statis untuk **PT Griyo Sumber Agung (GSA)**, perusahaan general
construction di Yogyakarta. Fase ini hanya halaman publik; login, portal client/admin,
dan chatbot belum dibangun (lihat [`docs/FITUR.md`](docs/FITUR.md)).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react
**Tidak ada database, tidak ada backend, tidak ada environment variable.**

---

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi (semua route jadi statis)
npm run lint
```

Butuh Node.js 20+.

---

## Cara mengedit konten

Tidak ada CMS atau admin panel. Semua konten ada di dua file. Ubah → push → Vercel
membangun ulang otomatis (± 1 menit).

### Data perusahaan → `src/lib/site.ts`

| Field | Keterangan |
|---|---|
| `name`, `shortName`, `tagline` | Identitas, dipakai navbar/footer/metadata |
| `url` | Domain final. **Wajib diganti** setelah deploy (dipakai sitemap & OG) |
| `contact.address` | Alamat kantor |
| `contact.phone` / `phoneHref` | Telepon tampil + versi `tel:` (format `+62...`) |
| `contact.email` | Email resmi |
| `contact.hours` | Jam operasional |
| `contact.whatsapp` | Nomor WA — **format `6281...`, tanpa `+`, tanpa `0` depan** |
| `social` | `[{ label, href }]`. `href: ""` → ikonnya disembunyikan |
| `mapEmbedUrl` | URL embed OpenStreetMap |

Semua yang masih sementara ditandai komentar `TODO:`.

### Konten halaman → `src/lib/content.ts`

| Ekspor | Untuk |
|---|---|
| `services` | 6 kartu layanan di beranda |
| `advantages` | 4 keunggulan |
| `stats` | 4 angka statistik (pita merah + kotak Tentang Kami) |
| `testimonials` | Carousel testimoni |
| `galleryItems` | Portofolio proyek sementara di halaman `/galeri` |
| `galleryCategories` | Filter kategori portofolio |
| `projectTypes` | Pilihan dropdown "Jenis Proyek" di form kontak |
| `heroImage`, `aboutImage` | Foto hero & Tentang Kami (didefinisikan di `src/app/page.tsx`) |

### Mengganti foto portofolio

Halaman `/galeri` tetap menjadi **Portofolio Proyek**. Foto referensi hanya mengisi
template sementara dan bukan foto dari owner atau proyek GSA. Jangan sebut foto
tersebut sebagai hasil kerja GSA. Ganti dengan foto proyek asli yang sudah disetujui
owner sebelum menjadikan halaman sebagai portofolio resmi.

Cara ganti ke foto proyek asli nanti:

1. Taruh file yang disetujui owner di `public/images/proyek/` — nama huruf kecil
   pakai tanda hubung, misalnya `rumah-minimalis.jpg`.
2. Di `src/lib/content.ts`, ganti nilai `image` dengan path
   `/images/proyek/rumah-minimalis.jpg`.
3. Perbarui deskripsi dan hapus disclaimer referensi di `src/app/galeri/page.tsx`
   dan `src/components/GaleriGrid.tsx` hanya setelah semua foto merupakan proyek GSA.

### Menambah proyek

Tambah satu objek ke array `projects`. `category` harus salah satu nilai di
`projectCategories` (`renovasi`, `bangun-baru`, `komersial`, `residensial`), kalau
tidak filter tidak akan menemukannya.

---

## Struktur

```
src/
  lib/site.ts              data perusahaan + helper waLink()
  lib/content.ts           semua konten halaman
  app/layout.tsx           metadata, font, Navbar + Footer + FAB WhatsApp
  app/page.tsx             beranda (7 section)
  app/galeri/page.tsx      portofolio proyek (URL /galeri)
  app/kontak/page.tsx      kontak & konsultasi
  app/sitemap.ts, robots.ts, icon.svg
  components/              Navbar, Footer, Logo, WhatsAppFab, GaleriGrid, ContactForm
  components/ui/           Button, Card, Badge, Form, Modal, SectionHeading
  components/sections/     StatsBand, Testimonials (client components)
public/images/proyek/      foto proyek
docs/                      FITUR.md, ARSITEKTUR.md, PROMPT.md
```

---

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Vercel → **Add New Project** → import repo.
3. Framework terdeteksi otomatis (Next.js). Build command & output biarkan default.
4. **Tidak perlu environment variable.**
5. Setelah deploy, ganti `site.url` di `src/lib/site.ts` dengan domain hasil deploy,
   lalu push lagi supaya `sitemap.xml` dan metadata benar.

---

## Form konsultasi

Form tidak menyimpan apa pun ke server. Saat submit, isi form disusun menjadi teks
dan dikirim ke `https://wa.me/<nomor>?text=...` (tab baru). Nomor diambil dari
`site.contact.whatsapp`.

Tombol "Konsultasi Sekarang" di navbar, hero, CTA, dan FAB kanan bawah juga langsung
membuka WhatsApp dengan pesan pengantar.

---

## Batasan yang disengaja

- Tanpa database / CMS — konten diedit di kode.
- Tanpa auth, portal client/admin, chatbot.
- Form kontak tidak menyimpan lead; jalur follow-up sepenuhnya lewat WhatsApp.

Rencana fase berikutnya (auth, portal, chatbot, NestJS) ada di
[`docs/ARSITEKTUR.md`](docs/ARSITEKTUR.md), prompt siap pakai di
[`docs/PROMPT.md`](docs/PROMPT.md).
