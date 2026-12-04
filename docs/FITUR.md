# Inventaris Fitur

Dokumen ini mencatat **semua fitur yang pernah ada** — baik yang sudah dibangun di
versi Next.js (compro statis), maupun yang masih berupa prototype di hasil Bolt AI
dan ditunda ke fase berikutnya.

Sumber prototype: `D:\UEU\Skripsi\BoltAI\project` (Vite + React 18 + Tailwind 3).
Prompt asal: `D:\UEU\Skripsi\Prompt AI\prompt-bolt-ai-construction.md`.

---

## 1. Status ringkas

| Status | Arti |
|---|---|
| **Aktif** | Sudah jalan di `gsa-web` |
| **Diubah** | Ada, tapi perilakunya berbeda dari prototype |
| **Ditunda** | Ada di prototype, belum dibangun di `gsa-web` |
| **Dibuang** | Diputuskan tidak dipakai |

| # | Fitur | Prototype Bolt | gsa-web | Status |
|---|---|---|---|---|
| 1 | Hero beranda + CTA | Ya | Ya | Aktif |
| 2 | Section Tentang Kami | Ya | Ya | Aktif |
| 3 | Section Layanan (6 kartu) | Ya | Ya | Aktif |
| 4 | Section Keunggulan (4) | Ya | Ya | Aktif |
| 5 | Pita statistik animasi | Ya | Ya | Aktif |
| 6 | Carousel testimoni | Ya | Ya | Aktif |
| 7 | Section CTA penutup | Ya | Ya | Aktif |
| 8 | Navbar sticky + menu mobile | Ya | Ya | Aktif |
| 9 | Footer 4 kolom | Ya | Ya | Aktif |
| 10 | Portofolio proyek + filter kategori | Ya | Ya | Aktif; foto Pexels sementara, bukan dokumentasi GSA |
| 11 | Modal detail before/after | Ya | Ya | Aktif |
| 12 | Form konsultasi | Dummy (data hilang) | Kirim ke WhatsApp | **Diubah** |
| 13 | Peta lokasi | Ya (OpenStreetMap) | Ya | Aktif |
| 14 | Tombol "Konsultasi Sekarang" | Buka halaman kontak | Buka WhatsApp | **Diubah** |
| 15 | URL / routing | State internal, URL selalu `/` | File routing `/`, `/galeri`, `/kontak` | **Diubah** |
| 16 | Chatbot widget | Ya (scripted) | Diganti FAB WhatsApp | **Dibuang** |
| 17 | Login 2 role | Ya (dummy) | — | Ditunda |
| 18 | Portal Client (6 halaman) | Ya (mock) | — | Ditunda |
| 19 | Portal Admin (6 halaman) | Ya (mock) | — | Ditunda |
| 20 | Sosial media footer | 3 ikon `href="#"` | Teks, disembunyikan bila kosong | **Diubah** |

---

## 2. Prototype Bolt — inventaris lengkap

Semua data di prototype berasal dari satu file mock: `src/data/mockData.ts` (455 baris).
Tidak ada `fetch`, `axios`, `localStorage`, maupun environment variable di seluruh kode.

### 2.1 Halaman publik

#### Beranda — `src/components/public/LandingPage.tsx`

| Section | Isi | Status di prototype |
|---|---|---|
| Hero | Foto latar (Pexels 323780), badge "15+ Tahun Membangun Kepercayaan", H1 "Membangun Ruang Hidup yang Berkualitas & Tahan Lama", paragraf pengantar, 2 CTA, 3 trust badge (Bergaransi / Tepat Waktu / RAB Transparan) | Jalan |
| Tentang Kami | Foto konstruksi + kartu merah "15+ Tahun Pengalaman", heading, 4 kotak statistik **hardcoded** (320/280/15/45) | Jalan, angka tidak diambil dari `stats[]` |
| Layanan | 6 kartu dari `services[]`, ikon dari `iconMap`, hover lift | Jalan |
| Keunggulan | 4 item dari `advantages[]`, ikon oranye | Jalan |
| Statistik | Pita merah, 4 angka dari `stats[]`, animasi `requestAnimationFrame` 1500ms | Jalan, animasi mulai dari 0 walau di luar viewport |
| Testimoni | Satu kartu, 4 testimoni, prev/next + dot, bintang dari `rating` | Jalan, tanpa autoplay/swipe |
| CTA | Kartu gradien merah, 2 tombol | Jalan |

Catatan: `projects` di-import tapi tidak dipakai — **tidak ada preview portofolio di beranda**.

#### Galeri prototype Bolt — `src/components/public/GaleriPage.tsx`

- Header gelap "Galeri Proyek Selesai".
- Filter pill: Semua / Renovasi / Bangun Baru / Komersial / Residensial.
- Grid 3 kolom, kartu menampilkan foto after, badge kategori, judul, lokasi, durasi, tahun.
- Klik kartu → modal `size="xl"` berisi foto **Sebelum** dan **Sesudah** berdampingan
  (statis, bukan slider), deskripsi, 4 kotak info (Kategori/Lokasi/Durasi/Tahun),
  strip hijau "Proyek selesai dengan kualitas terjamin".
- Tidak ada lightbox, zoom, atau navigasi antarproyek di dalam modal.

#### Kontak — `src/components/public/KontakPage.tsx`

Form: Nama Lengkap, No. HP, Email, Jenis Proyek (select: Renovasi / Bangun Baru /
Bangunan Komersial / Desain Interior / Landscape & Taman), Pesan.

> **Submit palsu.** `handleSubmit` hanya `preventDefault()` lalu `setSubmitted(true)`.
> Data dibuang, tidak dikirim ke mana pun. Layar sukses menampilkan nama & nomor yang
> diketik, lalu tombol "Kirim Pesan Lain" me-reset form.

Sidebar: kartu Informasi Kontak (alamat, telepon, email, jam) + iframe OpenStreetMap.

#### Login — `src/components/public/LoginPage.tsx`

- Layar gelap penuh, kartu tengah, role switcher **Client / Admin**.
- Email & password wajib diisi secara HTML, tapi **tidak divalidasi** — `login(role)`
  dipanggil apa pun isinya.
- Redirect ke dashboard sesuai role. Tidak ada token, guard, atau sesi.

#### Chatbot — `src/components/public/ChatbotWidget.tsx` (336 baris)

Widget mengambang di semua halaman publik. FAB merah + panel chat.

Mesin state scripted: `menu → estimate-type → estimate-area → estimate-location →
estimate-result → capture-name → capture-contact → done`.

- Sapaan + quick reply: Tanya Layanan / Estimasi Harga / Konsultasi dengan Tim.
- Estimasi harga: pilih tipe bangunan → luas (m²) → lokasi → tampilkan kisaran harga
  dari tabel `pricePerM2` (Rumah Sederhana 3,5–4,5 jt/m²; Menengah 4,5–6 jt/m²;
  Mewah 6–8,5 jt/m²; Ruko 4–5,5 jt/m²).
- Setelah estimasi, menangkap nama & kontak, lalu **push ke `useState` lokal**.
- Indikator "AI sedang mengetik" (delay 900 ms), quick reply chip, auto-scroll.
- Pencocokan keyword pakai `String.includes()` — teks bebas hampir selalu jatuh ke
  fallback. Chip "Isi data saya" tidak cocok dengan keyword mana pun (dead end).
- Label "Powered by GSA AI · Prototype" — **tidak ada LLM, tidak ada API**.

### 2.2 Portal Client — `src/components/portal/ClientPortal.tsx`

6 halaman, semua dari mock, user hardcoded `currentUserClient`:

1. **Dashboard** — sapaan, ringkasan proyek "Rumah Modern Minimalis", progress total
   (rata-rata `projectStages.progress`), tahap saat ini, next milestone, 4 kartu stat,
   checklist tahapan, ringkasan pembayaran.
2. **Progress Proyek** — timeline vertikal 6 tahap (Persiapan & Survei, Pondasi,
   Struktur, Dinding & Atap, Finishing, Serah Terima) dengan status done/in-progress/pending.
3. **Galeri Progress** — 6 foto dikelompokkan per tahap, dengan tanggal.
4. **Invoice & Pembayaran** — 4 invoice (INV-2024-001…004), 4 termin (DP 20%, T1 30%,
   T2 30%, T3 20%), progress bar total terbayar.
5. **Dokumen** — 6 dokumen dikelompokkan per kategori (kontrak/izin/gambar kerja/lainnya).
   Tombol "Unduh" **tidak melakukan apa pun**.
6. **Notifikasi** — 4 notifikasi dummy, yang belum dibaca diberi border merah + badge "Baru".

### 2.3 Portal Admin — `src/components/portal/AdminPortal.tsx`

6 halaman:

1. **Dashboard Multi-Project** — 4 kartu stat + tabel 5 proyek (klien, status, progress,
   anggaran, realisasi berwarna merah bila over budget).
2. **Detail Project & RAB** — selector 5 proyek, grafik batang budget vs actual,
   tabel 8 item RAB dengan kolom selisih + badge Over/Under/Pending, baris total.
   *Bug:* memilih proyek hanya mengubah gaya tombol — tabel RAB tetap global.
3. **Generate Invoice** — form proyek + termin + jumlah + jatuh tempo + catatan,
   tombol "Preview Invoice" (disabled sampai 3 field terisi), modal preview dengan
   nomor invoice hardcoded "INV-2024-005". Tombol "Kirim ke Klien" **tanpa handler**.
4. **Manajemen Dokumen** — tabel 5 dokumen (array inline, bukan dari `mockData`),
   aksi Eye/Upload/Trash2 **no-op**, modal upload dengan drop zone palsu (bukan
   `<input type="file">`).
5. **Manajemen User** — tabel 6 user, aksi Edit/Hapus **no-op**, modal "Tambah User"
   yang input-nya `value="" onChange={() => {}}` sehingga **tidak bisa diketik**.
6. **Kelola Chatbot Leads** — 3 kartu stat + tabel 4 lead dari `chatbotLeads`.
   *Bug:* lead baru dari widget chatbot tidak pernah muncul di sini karena widget
   menyimpannya di state komponen sendiri.

### 2.4 Bug & kelemahan prototype Bolt

Ditemukan saat audit kode:

| Bug | Lokasi | Dampak |
|---|---|---|
| Lead chatbot tidak terhubung ke halaman admin | `ChatbotWidget.tsx` vs `AdminPortal.tsx` | Lead hilang saat refresh |
| Filter proyek admin tidak memfilter tabel RAB | `AdminPortal.tsx` | Data RAB salah konteks |
| Input modal Tambah User tidak bisa diketik | `AdminPortal.tsx` | Fitur tidak bisa dipakai |
| Class Tailwind dinamis `bg-${toneMap[...]}-100` | `ClientPortal.tsx` | Class tidak pernah di-generate, ikon tanpa latar |
| Statistik di Tentang Kami hardcoded | `LandingPage.tsx` | Beda dengan `stats[]` |
| `pricePerM2` & daftar layanan chatbot hardcoded | `ChatbotWidget.tsx` | Tidak sinkron dengan `services[]` |
| Info kontak diduplikasi 3× | Footer, KontakPage, AdminPortal | Rawan tidak konsisten |
| `projects` di-import tapi tidak dipakai | `LandingPage.tsx` | Dead code |
| Tombol Unduh / CRUD admin / sosmed | banyak | No-op |
| Favicon `/vite.svg` tidak ada | `index.html` | 404 |
| OG image menunjuk `bolt.new` | `index.html` | Metadata salah |
| Data hilang saat refresh | `AppContext.tsx` | Semua state in-memory |
| Tidak ada URL routing | `App.tsx` | Tidak bisa share link, back button tidak jalan |
| Tidak ada guard portal | `AppContext.tsx` | "Login" hanya `setView` |

---

## 3. Fitur gsa-web (Next.js) — yang dibangun sekarang

### 3.1 Halaman & section

**Beranda `/`** — `src/app/page.tsx` (server component)

| Section | Komponen | Catatan |
|---|---|---|
| Hero | inline | Foto `next/image` `priority`, 2 CTA, 3 trust badge |
| Tentang Kami | inline | 4 kotak statistik kini dari `stats[]` (bug Bolt diperbaiki) |
| Layanan | inline | 6 kartu dari `content.ts` |
| Keunggulan | inline | 4 item |
| Statistik | `sections/StatsBand.tsx` | Angka final ada di HTML statis; animasi mulai setelah mount |
| Testimoni | `sections/Testimonials.tsx` | Carousel prev/next + dot |
| CTA | inline | 2 tombol ke WhatsApp & galeri |

- **Portofolio `/galeri`** — `src/app/galeri/page.tsx` + `components/GaleriGrid.tsx` (`"use client"`)
  - Empat gambar referensi Pexels untuk hunian, komersial, dan interior.
  - Tiap gambar diberi disclaimer sebagai referensi visual, bukan proyek GSA.
  - Filter: Semua Referensi / Hunian / Komersial / Interior.
  - Modal menampilkan deskripsi, kategori, sumber, dan disclaimer.
  - Ganti dengan foto proyek yang disetujui owner sebelum mengklaim hasil sebagai portofolio GSA.

- **Kontak `/kontak`** — header server + `components/ContactForm.tsx` (`"use client"`)
  - Email perusahaan: `Griyosumberagung@gmail.com` (dari owner).
  - Form konsultasi meneruskan pesan ke WhatsApp.

- Email perusahaan: `Griyosumberagung@gmail.com` (dari owner).
- Form konsultasi meneruskan pesan ke WhatsApp.

### 3.2 Fitur interaktif

| Fitur | Implementasi | Perilaku |
|---|---|---|
| Menu mobile | `Navbar.tsx` | Toggle dengan `aria-expanded`, tertutup setelah navigasi |
| Link aktif navbar | `usePathname()` | `aria-current="page"`, warna brand |
| Filter kategori portofolio | `useState` di `GaleriGrid` | `aria-pressed`, grid ikut menyempit |
| Modal detail proyek | `ui/Modal.tsx` | Tutup via X, klik backdrop, atau Escape; scroll body dikunci |
| Carousel testimoni | `Testimonials.tsx` | Prev/next modulo + dot, `aria-label` per tombol |
| Counter statistik | `StatsBand.tsx` | 0 → target dalam 1,5 detik, easing cubic |
| Form konsultasi | `ContactForm.tsx` | Susun pesan → buka `wa.me` tab baru → layar konfirmasi |
| FAB WhatsApp | `WhatsAppFab.tsx` | Mengambang kanan bawah, semua halaman |
| Peta lokasi | iframe OSM | `loading="lazy"`, URL dari `site.ts` |

### 3.3 Detail alur form → WhatsApp

1. Pengguna mengisi nama, no. HP, email (opsional), jenis proyek, pesan.
2. Validasi native HTML (`required`, `type="email"`) — tidak ada validasi JS tambahan.
3. Submit menyusun teks:

```
Halo GSA, saya ingin berkonsultasi.

Nama: Budi Santoso
No. HP: 081234567890
Email: budi@example.com
Jenis proyek: Renovasi

Pesan: Mau renovasi dapur & kamar mandi.
Budget 50 juta.
```

4. `window.open(waLink(text), "_blank")` → WhatsApp terbuka dengan pesan terisi.
5. Layar konfirmasi muncul dengan tombol "Buka WhatsApp" (cadangan bila popup
   diblokir) dan "Kirim pesan lain".

Encoding ditangani `encodeURIComponent` — `&` menjadi `%26`, baris baru `%0A`.

### 3.4 SEO & metadata

- `metadataBase` dari `site.url`, title template `%s | Griyo Sumber Agung`.
- Title unik per halaman: Beranda, Portofolio Proyek (`/galeri`), Kontak & Konsultasi.
- Open Graph `locale: id_ID`, `lang="id"`.
- `sitemap.xml` (3 URL) dan `robots.txt` dibuat otomatis.
- Favicon: `src/app/icon.svg` (logo rumah).
- Font Plus Jakarta Sans via `next/font/google` (self-hosted, tanpa request ke Google saat runtime).

### 3.5 Yang belum ada (sengaja)

- Login, auth, session, guard.
- Portal client & admin.
- Chatbot dan penyimpanan lead.
- Database, API route, backend.
- CMS / admin panel untuk edit konten.
- Dark mode, multi-bahasa, newsletter, FAQ, halaman layanan terpisah.

---

## 4. Roadmap fitur (fase berikutnya)

Urutan usulan. Detail teknis ada di [`ARSITEKTUR.md`](ARSITEKTUR.md).

### Fase 2 — Backend & auth
- NestJS + PostgreSQL, modul `auth` (JWT, 2 role: `client`, `admin`).
- Halaman login nyata + proteksi route portal.
- Migrasi konten statis ke DB bila sudah butuh edit tanpa deploy.

### Fase 3 — Portal Client
- Dashboard proyek, timeline tahapan, galeri progress, invoice & termin,
  dokumen (unduh nyata), notifikasi.
- Semua data dari API, bukan mock.

### Fase 4 — Portal Admin
- Multi-project dashboard, RAB dengan filter per proyek (perbaiki bug Bolt),
  generate invoice (nomor otomatis, kirim ke klien), manajemen dokumen (upload nyata),
  manajemen user (CRUD nyata), kelola lead.

### Fase 5 — Chatbot & lead
- Chatbot yang benar-benar memanggil LLM, menulis lead ke tabel `leads`.
- Halaman admin lead membaca tabel yang sama.
- Batasan: estimasi harga tetap heuristik per m², bukan komitmen harga.

### Kandidat fitur tambahan
- Halaman detail layanan (SEO per layanan).
- Blog/artikel.
- Form kontak yang juga menyimpan lead ke DB (WhatsApp tetap jadi kanal utama).
- Google Analytics / Vercel Analytics.
- Testimoni & proyek dikelola dari admin.

---

## 5. Catatan pemeliharaan

- Setiap kali fitur ditambah atau statusnya berubah, perbarui tabel di bagian 1.
- Prototype Bolt (`../project`) **jangan diubah** — dipakai sebagai referensi visual
  dan sumber data saat migrasi portal nanti.
- Skema data mock (Project, Stage, Invoice, Termin, Document, RAB, Lead) adalah
  rancangan awal untuk skema DB. Lihat [`ARSITEKTUR.md`](ARSITEKTUR.md) bagian 4.
