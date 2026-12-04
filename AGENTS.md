<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Aturan Proyek — GSA Company Profile

Website company profile **PT Griyo Sumber Agung**, perusahaan general construction
Yogyakarta. Bahasa UI: **Indonesia**. Semua copy di `src/lib/content.ts`.

## Stack (jangan diganti tanpa diminta)

- Next.js 16.5 (App Router) — **bukan** Pages Router
- React 19
- TypeScript strict
- Tailwind CSS 4 — konfigurasi via `@theme` di `src/app/globals.css`, **tidak ada
  `tailwind.config.js`**. Jangan buat file itu.
- lucide-react untuk ikon
- npm

## Batasan fase sekarang (compro statis)

- **Tanpa database.** Jangan tambah Prisma, Supabase, Drizzle, Mongo, dsb.
- **Tanpa auth, tanpa portal, tanpa chatbot.** Itu fase berikutnya — lihat
  `docs/ARSITEKTUR.md`.
- **Tanpa environment variable.** Jangan buat `.env`.
- **Tanpa state global.** Tidak perlu Redux/Zustand/Context; cukup `useState` lokal.
- Jangan tambah dependency baru kalau stdlib, Next.js, atau yang sudah ada bisa
  menyelesaikannya. Diskusikan dulu kalau benar-benar perlu.

## Di mana mengubah apa

| Perubahan | File |
|---|---|
| Alamat, telepon, email, jam, nomor WA, sosmed, URL peta, domain | `src/lib/site.ts` |
| Layanan, keunggulan, statistik, testimoni, proyek, kategori, jenis proyek, foto | `src/lib/content.ts` |
| Layout global, metadata, font, Navbar/Footer/FAB | `src/app/layout.tsx` |
| Section beranda | `src/app/page.tsx` |
| Galeri + filter + modal | `src/components/GaleriGrid.tsx` |
| Form kontak + info kontak | `src/components/ContactForm.tsx` |
| Warna brand, animasi, utility `.container-page` | `src/app/globals.css` |

**Jangan hardcode** teks konten, nomor telepon, atau URL di komponen. Selalu lewat
`site` / `content`. Kalau butuh data baru, tambahkan ke salah satu file itu.

## Konvensi kode

- **Server Component adalah default.** Tandai `"use client"` hanya pada file yang
  benar-benar butuh state/event/effect.
- Import pakai alias `@/` (`@/lib/site`, `@/components/ui/Button`).
- Pakai komponen yang sudah ada di `src/components/ui/` sebelum menulis yang baru:
  `Button` (punya `href` untuk link, `onClick` untuk aksi), `Card`, `Badge`,
  `SectionHeading`, `Modal`, `Form` (`Input`, `Textarea`, `Select`).
- Warna: hanya token `brand-*` (merah), `accent-*` (oranye), dan `neutral-*`.
  **Jangan pakai biru/navy** — bertentangan dengan identitas logo.
- Teks UI Bahasa Indonesia. Nama variabel/fungsi Bahasa Inggris.
- Jangan menambah class Tailwind secara dinamis (`bg-${x}-100`) — JIT tidak
  men-generate-nya. Pakai map objek berisi string literal.
- Gambar: `next/image`, `sizes` diisi, `alt` bermakna (kosong hanya untuk dekoratif).
- Aksesibilitas: setiap `button` ikon wajib `aria-label`; jangan hapus
  `focus-visible:` ring; jangan hilangkan fokus keyboard.
- Jangan menambah komentar yang menjelaskan hal yang sudah jelas dari kode.

## Aturan build

- `npm run build` harus sukses dan semua route tetap `○ (Static)`.
- `npm run lint` harus bersih (0 warning).
- `cacheComponents` aktif: jangan panggil `new Date()` / `Math.random()` di
  komponen yang di-prerender tanpa `"use cache"` pada komponen tersebut.
- Setelah mengubah tampilan, verifikasi di browser pada lebar 375px dan 1440px.

## Dokumentasi wajib diperbarui

Kalau kamu menambah/mengubah fitur, perbarui bersamaan:

- fitur baru atau status fitur berubah → `docs/FITUR.md`
- struktur file / alur data / keputusan teknis → `docs/ARSITEKTUR.md`
- cara edit konten berubah → `README.md`
- field baru di `site.ts` / `content.ts` → tabel di `README.md`

## Jangan dilakukan

- Jangan mengubah isi `../project` (hasil Bolt AI) — itu arsip referensi.
- Jangan hapus blok `BEGIN:nextjs-agent-rules` di file ini.
- Jangan `git commit` / `git push` tanpa diminta.
- Jangan mengubah nomor WhatsApp placeholder menjadi nomor karangan sendiri.
