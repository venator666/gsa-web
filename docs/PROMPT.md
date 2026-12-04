# Prompt Siap Pakai untuk AI Agent

Kumpulan prompt untuk sesi agent berikutnya. Salin blok yang dibutuhkan, ganti
bagian dalam `<>` bila perlu. Semua prompt mengasumsikan agent dijalankan di root
`D:\UEU\Skripsi\BoltAI\gsa-web`.

---

## 0. Prompt pembuka (pakai di setiap sesi baru)

```
Kamu bekerja di repo D:\UEU\Skripsi\BoltAI\gsa-web — website company profile
PT Griyo Sumber Agung (Next.js 16 App Router + TypeScript + Tailwind CSS 4).

Sebelum menulis kode:
1. Baca AGENTS.md di root repo. Itu aturan wajib proyek.
2. Baca docs/ARSITEKTUR.md bagian 1–3 untuk struktur dan keputusan teknis.
3. Baca docs/FITUR.md bagian 1 untuk tahu fitur mana yang sudah ada.

Ringkas dalam 5 baris: stack, batasan fase sekarang, file tempat konten, dan
status build/lint terakhir. Jangan mengubah kode dulu.
```

---

## 1. Edit konten (tanpa coding)

```
Di D:\UEU\Skripsi\BoltAI\gsa-web, ubah <konten yang mau diubah>.

Aturan:
- Konten hanya boleh diubah di src/lib/site.ts (data perusahaan) atau
  src/lib/content.ts (layanan, proyek, testimoni, statistik).
- Jangan hardcode teks di komponen.
- Kalau mengganti foto: taruh file di public/images/proyek/, lalu ubah path di
  content.ts menjadi "/images/proyek/<nama-file>".
- Setelah selesai: jalankan `npm run build` dan `npm run lint`, laporkan hasilnya.

Selesai bila: build sukses, lint 0 warning, dan <halaman terkait> menampilkan
perubahan di `npm run dev`.
```

---

## 2. Tambah proyek ke galeri

```
Tambahkan proyek baru ke galeri D:\UEU\Skripsi\BoltAI\gsa-web.

Data proyek:
- Judul: <judul>
- Kategori: <renovasi | bangun-baru | komersial | residensial>
- Lokasi: <kota>
- Durasi: <mis. 4 bulan>
- Tahun: <mis. 2025>
- Deskripsi: <1–2 kalimat>
- Foto: <path file lokal, atau "pakai placeholder">

Aturan:
- Tambah satu objek ke array `projects` di src/lib/content.ts.
- `id` unik, lanjutkan pola yang ada (p7, p8, ...).
- `category` wajib salah satu nilai di projectCategories, kalau tidak filter gagal.
- Foto lokal: letakkan di public/images/proyek/, path "/images/proyek/<file>".
- Jangan ubah komponen.

Selesai bila: proyek muncul di /galeri, filter kategorinya bekerja, dan modal
detail menampilkan before/after.
```

---

## 3. Ganti nomor WhatsApp / data kontak

```
Di D:\UEU\Skripsi\BoltAI\gsa-web, ganti data kontak perusahaan:
- Alamat: <alamat>
- Telepon tampil: <nomor>, versi tel: <+62...>
- Email: <email>
- Jam operasional: <jam>
- Nomor WhatsApp: <628...>  (tanpa + dan tanpa 0 di depan)
- Media sosial: <facebook/instagram/linkedin URL atau kosongkan>

Aturan:
- Semua perubahan hanya di src/lib/site.ts.
- Nomor WhatsApp harus format internasional tanpa "+" — helper waLink() akan
  membuang non-digit, tapi format yang benar tetap wajib.
- Jangan menyentuh komponen; Navbar/Footer/ContactForm/FAB membaca dari site.ts.

Selesai bila: npm run build sukses, dan link wa.me di navbar, FAB, serta hasil
submit form kontak memakai nomor baru.
```

---

## 4. Deploy ke Vercel

```
Deploy D:\UEU\Skripsi\BoltAI\gsa-web ke Vercel.

Langkah:
1. Pastikan `npm run build` sukses dan semua route `○ (Static)`.
2. git init (bila belum), commit, buat repo GitHub, push.
3. Import repo di Vercel — framework Next.js terdeteksi otomatis.
   Tidak ada environment variable yang perlu diisi.
4. Setelah domain didapat, ubah `url` di src/lib/site.ts, commit, push.

Selesai bila: URL produksi terbuka, /galeri dan /kontak bisa diakses langsung,
dan sitemap.xml memakai domain baru.
```

---

## 5. Fase 2 — Backend NestJS + Auth

```
Bangun backend untuk D:\UEU\Skripsi\BoltAI\gsa-web.

Stack: NestJS + PostgreSQL + Prisma + JWT.
Rujukan: docs/ARSITEKTUR.md bagian 4 (skema data) dan 5.1 (daftar endpoint).

Scope fase ini HANYA:
1. Scaffold NestJS baru di folder sibling `gsa-api`.
2. Prisma schema untuk tabel `users`, `projects`, dan `leads` (tiga dulu).
3. Modul auth: POST /auth/login (email+password, bcrypt), POST /auth/refresh,
   GET /auth/me. Role: `client`, `admin`.
4. Seed 2 user: 1 admin, 1 client.
5. Di gsa-web: halaman /login (form email+password, tanpa role switcher),
   simpan token di httpOnly cookie lewat server action, redirect sesuai role.

JANGAN:
- Jangan bangun portal client/admin dulu.
- Jangan migrasi konten publik ke DB.
- Jangan tambahkan dependency di gsa-web selain yang benar-benar perlu.

Selesai bila: login dengan seed user berhasil, /auth/me mengembalikan user,
dan halaman publik tetap statis (build masih ○ Static).
```

---

## 6. Fase 3 — Portal Client

```
Bangun portal client di D:\UEU\Skripsi\BoltAI\gsa-web.

Rujukan:
- Tampilan & fitur: docs/FITUR.md bagian 2.2 (6 halaman portal client prototype)
- Skema data: docs/ARSITEKTUR.md bagian 4
- Endpoint: docs/ARSITEKTUR.md bagian 5.1

Ketentuan:
- Route group (portal) dengan layout sidebar sendiri — navbar/footer publik
  tidak boleh ikut tampil.
- Halaman: dashboard, progress, galeri progress, invoice, dokumen, notifikasi.
- Data dari NestJS, bukan mock. Setiap query wajib difilter `client_id` di server.
- Proteksi: middleware/server-side check role `client`; admin tidak boleh masuk.
- Dokumen: tombol unduh benar-benar mengunduh file.

Selesai bila: client seed bisa login, melihat proyeknya sendiri, dan tidak bisa
membuka data client lain (uji dengan mengubah id di URL).
```

---

## 7. Fase 4 — Portal Admin

```
Bangun portal admin di D:\UEU\Skripsi\BoltAI\gsa-web.

Rujukan: docs/FITUR.md bagian 2.3 dan daftar bug di bagian 2.4.

Halaman: dashboard multi-project, detail project + RAB, generate invoice,
manajemen dokumen, manajemen user, kelola lead.

Wajib memperbaiki bug prototype Bolt:
1. Filter proyek di halaman RAB harus benar-benar memfilter tabel (WHERE project_id).
2. Nomor invoice digenerate server (INV-{YYYY}-{sequence}), bukan hardcoded.
3. Form tambah user harus bisa diketik dan benar-benar menyimpan.
4. Upload dokumen memakai <input type="file"> nyata + object storage.
5. Tombol hapus/edit harus berfungsi atau tidak ditampilkan sama sekali.

Selesai bila: setiap tombol yang terlihat punya efek nyata, dan tidak ada data
mock yang tersisa di portal.
```

---

## 8. Fase 5 — Chatbot + Lead

```
Bangun chatbot di D:\UEU\Skripsi\BoltAI\gsa-web.

Rujukan alur yang sudah ada: docs/FITUR.md bagian 2.1 (ChatbotWidget prototype).

Ketentuan:
- Widget mengambang di halaman publik, menggantikan/mendampingi FAB WhatsApp.
- Backend NestJS: POST /chatbot/message (streaming), POST /leads.
- Setiap lead WAJIB tersimpan ke tabel `leads` dan muncul di halaman admin lead.
- Estimasi harga tetap heuristik per m² dari tabel konfigurasi — jangan
  mengarang harga.
- Batasi biaya: maksimal N pesan per sesi, rate limit per IP.
- Sertakan fallback ke WhatsApp bila chatbot gagal.

Selesai bila: lead baru dari chatbot langsung muncul di portal admin tanpa refresh
manual, dan percakapan tidak pernah kehilangan data saat halaman di-reload.
```

---

## 9. Audit kualitas sebelum go-live

```
Lakukan audit sebelum go-live D:\UEU\Skripsi\BoltAI\gsa-web.

Periksa dan laporkan:
1. Semua gambar sudah lokal (tidak ada URL pexels di src/lib/content.ts).
2. `site.ts` tidak menyisakan nilai TODO (alamat, telepon, email, WhatsApp, url).
3. `npm run build` sukses, semua route ○ (Static), `npm run lint` 0 warning.
4. Tidak ada teks placeholder di UI.
5. Tautan wa.me, tel:, dan mailto: memakai data yang benar.
6. Meta title & description unik per halaman.
7. Tampilan 375px tidak ada horizontal scroll.
8. Semua tombol ikon punya aria-label; modal bisa ditutup dengan Escape.
9. Tidak ada dependency yang tidak dipakai di package.json.

Laporkan sebagai tabel: item | status | tindakan. Jangan mengubah kode sebelum
laporan disetujui.
```
