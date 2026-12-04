# Arsitektur & Rencana Implementasi

Dokumen ini menjelaskan bagaimana `gsa-web` dibangun sekarang, dan bagaimana
rencana membangunnya sampai penuh (Next.js + NestJS + PostgreSQL).

- Inventaris fitur lengkap: [`FITUR.md`](FITUR.md)
- Prompt siap pakai untuk agent: [`PROMPT.md`](PROMPT.md)

---

## 1. Arsitektur saat ini (fase compro)

```
┌──────────────────────────────────────────────┐
│              Vercel (static)                 │
│                                              │
│  Next.js 16 App Router                       │
│  ├── /            beranda   (prerendered)    │
│  ├── /galeri      galeri    (prerendered)    │
│  └── /kontak      kontak    (prerendered)    │
│                                              │
│  Konten: src/lib/site.ts + content.ts        │
│  Gambar: public/images/proyek/ + Pexels      │
└──────────────────┬───────────────────────────┘
                   │ user klik "Konsultasi"
                   ▼
            wa.me (WhatsApp)
```

**Karakteristik:**

- Semua route diprerender saat build → `○ (Static)`. Tidak ada server lain.
- Tidak ada database. Konten adalah konstanta TypeScript yang ikut ter-bundle.
- Satu-satunya "jaringan" saat runtime: gambar Pexels (bila belum diganti lokal),
  iframe OpenStreetMap, dan tautan `wa.me`. Font sudah self-hosted lewat `next/font`.
- Tidak ada environment variable, tidak ada secrets.

**Konsekuensi yang perlu dipahami:**

| Hal | Konsekuensi |
|---|---|
| Ubah konten | Edit file → commit → push → Vercel rebuild (± 1 menit) |
| Lead dari form | Tidak tersimpan di mana pun; hanya masuk sebagai chat WhatsApp |
| Statistik kunjungan | Tidak ada tracking kecuali ditambahkan nanti |
| Gambar | Dioptimasi `next/image` saat request, di-cache Vercel |

**Kenapa tanpa `output: 'export'`:**
Vercel sudah menyajikan hasil build sebagai statis. Tidak memakai `export` membuat
kita tetap bisa menambah API route, server action, atau middleware di fase
berikutnya tanpa mengubah konfigurasi.

---

## 2. Peta file

```
src/
├── app/
│   ├── layout.tsx        root layout: font, metadata, Navbar, Footer, FAB
│   ├── page.tsx          beranda (server component, 7 section)
│   ├── galeri/page.tsx   header server + GaleriGrid (client)
│   ├── kontak/page.tsx   header server + ContactForm/ContactInfo (client)
│   ├── globals.css       @theme (warna brand/accent, animasi), utility
│   ├── icon.svg          favicon
│   ├── sitemap.ts        /sitemap.xml
│   └── robots.ts         /robots.txt
├── lib/
│   ├── site.ts           identitas & kontak perusahaan + waLink()
│   └── content.ts        semua konten halaman (services, projects, ...)
└── components/
    ├── Navbar.tsx        sticky, menu mobile, link aktif
    ├── Footer.tsx        async + "use cache" (karena new Date())
    ├── Logo.tsx          SVG logo + wordmark
    ├── WhatsAppFab.tsx   tombol WA mengambang
    ├── GaleriGrid.tsx    filter + grid + modal before/after
    ├── ContactForm.tsx   form → wa.me, ContactInfo, peta
    ├── ui/               Button, Card, Badge, Form, Modal, SectionHeading
    └── sections/         StatsBand, Testimonials
```

**Alur data:** komponen → import dari `lib/` → tidak ada state global.
Satu-satunya state adalah `useState` lokal di `GaleriGrid`, `ContactForm`,
`Testimonials`, `StatsBand`, dan `Navbar` (menu mobile).

**Batas server/client:**

| Server | Client (`"use client"`) |
|---|---|
| `page.tsx`, `galeri/page.tsx`, `kontak/page.tsx`, `Footer`, `WhatsAppFab` | `Navbar`, `GaleriGrid`, `ContactForm`, `Testimonials`, `StatsBand`, `ui/Modal`, `ui/Form` |

---

## 3. Keputusan teknis & alasannya

| Keputusan | Alasan |
|---|---|
| Next.js App Router | Fondasi frontend final; nanti tinggal tambah fetch ke NestJS |
| Tanpa database di fase compro | Tidak ada data yang perlu dipersistenkan; WhatsApp menampung lead |
| WhatsApp sebagai kanal konversi | Nol biaya, nol infra, dan memang kanal yang dipakai UMKM konstruksi |
| Konten di `lib/`, bukan MDX/CMS | Volume kecil, ingin satu tempat, tanpa build step tambahan |
| Tailwind v4 `@theme` | Default Next.js 16; token warna di CSS, bukan JS config |
| `next/font` | Font self-hosted → tidak ada request ke Google, CLS lebih baik |
| Tanpa `output: 'export'` | Jaga pintu untuk API route & server action di fase berikutnya |
| Tanpa library state | Semua interaksi lokal; Redux/Zustand belum memberi nilai |
| Tanpa framer-motion | 5 keyframe CSS sudah cukup; satu dependency lebih sedikit |
| Sosmed sebagai teks, bukan ikon brand | lucide-react versi baru menghapus ikon brand; tidak perlu dependency baru |

---

## 4. Skema data prototype → rancangan skema DB

Prototype Bolt menyimpan semua data di `src/data/mockData.ts`. Struktur itu adalah
rancangan awal yang baik untuk skema PostgreSQL nanti.

### 4.1 Entitas

```ts
// Sudah dipakai di compro (static)
Service      { id, icon, title, description, features[] }
Advantage    { id, icon, title, description }
Stat         { id, icon, label, value, suffix }
Testimonial  { id, name, role, location, rating, message }
Project      { id, title, category, location, duration, year,
               description, beforeImage, afterImage, client, status }

// Prototype portal — belum dibangun, acuan DB nanti
User         { id, name, email, role: 'client'|'admin', phone, avatarColor }
ProjectStage { id, projectId, name, status: 'done'|'in-progress'|'pending',
               date, progress }
ProgressPhoto{ id, projectId, stageId, url, caption, date }
Invoice      { id, projectId, number, date, amount,
               status: 'lunas'|'belum', termin }
PaymentTermin{ id, projectId, name, amount, status, dueDate }
DocumentItem { id, projectId, name,
               category: 'kontrak'|'izin'|'gambar-kerja'|'lainnya',
               size, date, url }
Notification { id, userId, type: 'progress'|'invoice'|'dokumen',
               title, message, date, read }
RabItem      { id, projectId, name, anggaran, realisasi }
AdminProject { id, name, clientId, status: 'berjalan'|'perencanaan'|'selesai',
               progress, startDate, budget, actual }
ChatbotLead  { id, name, contact, need, estimate,
               status: 'baru'|'follow-up'|'selesai', date }
```

### 4.2 Tabel PostgreSQL yang disarankan

| Tabel | Kolom kunci | Catatan |
|---|---|---|
| `users` | id, name, email (unique), password_hash, role, phone, created_at | `role` enum: `client`, `admin` |
| `projects` | id, title, slug, category, location, duration, year, description, status, client_id, start_date, budget | `category` enum |
| `project_images` | id, project_id, kind (`before`/`after`/`progress`), url, caption, stage_id, created_at | Gabungan before/after + progress photo |
| `project_stages` | id, project_id, name, sort_order, status, progress, date | `status` enum |
| `invoices` | id, project_id, number (unique), issued_at, due_at, amount, status | Nomor dibuat server, bukan hardcoded |
| `payment_termins` | id, project_id, name, amount, status, due_at | |
| `rab_items` | id, project_id, name, budget, actual | `selisih` dihitung, tidak disimpan |
| `documents` | id, project_id, name, category, size_bytes, url, created_at | |
| `notifications` | id, user_id, type, title, message, read_at, created_at | |
| `leads` | id, name, contact, need, estimate_min, estimate_max, source, status, created_at | **Harus ditulis chatbot**, dibaca admin |

Relasi utama: `users 1─n projects` (sebagai client), `projects 1─n {stages,
images, invoices, termins, rab_items, documents}`, `users 1─n notifications`.

### 4.3 Kesalahan prototype yang tidak boleh diulang

1. **Chatbot menulis lead ke state lokal** → admin tidak pernah melihatnya.
   Di versi DB, chatbot menulis ke tabel `leads`; admin membaca tabel yang sama.
2. **Filter proyek admin hanya mengubah tombol** → RAB harus `WHERE project_id = ?`.
3. **Nomor invoice hardcoded** → generate di server (`INV-{YYYY}-{seq}`).
4. **Info kontak diduplikasi 3×** → satu tabel `settings` atau tetap di config env.
5. **Class Tailwind dinamis** → selalu map objek berisi string literal.
6. **Login tanpa validasi** → JWT + `bcrypt`/`argon2`, guard per role.
7. **Dokumen tanpa file nyata** → object storage (S3/R2/Supabase Storage), URL di DB.

---

## 5. Rencana arsitektur target (fase penuh)

```
┌────────────────────┐       ┌─────────────────────┐       ┌──────────────┐
│  Next.js (Vercel)  │──────▶│  NestJS (VPS/Railway)│──────▶│ PostgreSQL   │
│  - public pages    │  REST │  - auth (JWT)        │       │              │
│  - /login          │       │  - projects          │       └──────────────┘
│  - /portal/client  │       │  - invoices          │       ┌──────────────┐
│  - /portal/admin   │       │  - documents         │──────▶│ Object store │
│  - /api proxy?     │       │  - rab               │       │ (S3/R2)      │
└────────────────────┘       │  - leads             │       └──────────────┘
                             │  - chatbot (LLM)     │
                             └─────────────────────┘
```

Prinsip:

- **Next.js tetap frontend.** Panggil NestJS lewat `fetch` di server component /
  server action supaya token tidak terekspos ke browser.
- **NestJS memegang otorisasi.** Filter data per `client_id` di query, bukan di UI.
- **Static pages tetap static.** Halaman publik tidak perlu berubah saat masuk DB —
  cukup ganti sumber `content.ts` menjadi query, dengan revalidasi.
- **Upload dokumen** ke object storage; DB hanya menyimpan metadata.

### 5.1 Modul NestJS yang diusulkan

| Modul | Endpoint inti | Role |
|---|---|---|
| `auth` | `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me` | publik / semua |
| `users` | `GET/POST/PATCH/DELETE /users` | admin |
| `projects` | `GET /projects`, `GET /projects/:id`, `POST/PATCH/DELETE` | client (miliknya) / admin |
| `stages` | `GET /projects/:id/stages`, `PATCH /stages/:id` | client (baca) / admin |
| `images` | `GET /projects/:id/images`, `POST /projects/:id/images` | client (baca) / admin |
| `invoices` | `GET /invoices`, `POST /invoices`, `GET /invoices/:id/pdf` | client (miliknya) / admin |
| `termins` | `GET /projects/:id/termins`, `PATCH /termins/:id` | client (baca) / admin |
| `documents` | `GET /projects/:id/documents`, `POST` (multipart), `GET /:id/download` | client (miliknya) / admin |
| `rab` | `GET /projects/:id/rab`, `POST/PATCH/DELETE /rab/:id` | admin |
| `notifications` | `GET /notifications`, `PATCH /notifications/:id/read` | client |
| `leads` | `POST /leads` (publik), `GET /leads`, `PATCH /leads/:id` | publik / admin |
| `chatbot` | `POST /chatbot/message` (SSE/stream) | publik |
| `settings` | `GET /settings/public`, `PATCH /settings` | publik / admin |

### 5.2 Rencana halaman Next.js fase penuh

```
/                       beranda (sekarang)
/galeri                 galeri (sekarang)
/galeri/[slug]          detail proyek (kandidat, lebih baik untuk SEO)
/layanan/[slug]         detail layanan (kandidat)
/kontak                 kontak (sekarang)
/login                  login 2 role
/portal/client/...      dashboard, progress, galeri, invoice, dokumen, notifikasi
/portal/admin/...       dashboard, project+RAB, invoice, dokumen, user, leads
```

Gunakan **route group** `(public)` dan `(portal)` dengan layout berbeda, sehingga
navbar/footer publik tidak ikut ke portal.

### 5.3 Urutan pengerjaan yang disarankan

1. **Setup NestJS + PostgreSQL + Prisma**, satu modul `projects` sebagai pilot.
2. **Auth JWT** (login, refresh, guard role). Halaman `/login` nyata.
3. **Portal client** dibangun bertahap: dashboard → progress → invoice → dokumen.
4. **Portal admin**, dimulai dari manajemen proyek + RAB (perbaiki bug filter).
5. **Upload dokumen** ke object storage.
6. **Chatbot** yang menulis ke `leads`, plus halaman admin lead.
7. **Migrasi konten publik** dari `content.ts` ke DB (opsional; hanya bila butuh
   edit tanpa deploy).
8. **Hardening**: rate limit endpoint publik, validasi DTO (`class-validator`),
   audit log untuk perubahan invoice/RAB, backup DB.

### 5.4 Yang harus diputuskan nanti

- Hosting NestJS (VPS, Railway, Fly.io, Render) dan PostgreSQL terkelola.
- Strategi auth: JWT + refresh cookie vs session di DB.
- Object storage: S3, Cloudflare R2, atau Supabase Storage.
- Apakah chatbot memakai LLM berbayar, dan bagaimana membatasi biaya per sesi.
- Apakah perlu multi-bahasa (ID/EN).
- Kebijakan retensi data lead & dokumen klien.
