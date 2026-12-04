# Progress Pengerjaan

Dokumen checkpoint. Diperbarui setiap tahap selesai supaya pekerjaan bisa
dilanjutkan tanpa mengulang dari awal.

Terakhir diperbarui: 4 Desember 2026

---

## Status

| # | Tahap | Status |
|---|---|---|
| 1 | Website compro statis (Next.js) | ✅ Selesai |
| 2 | Sinkronisasi data asli PT ke website | ✅ Selesai |
| 3 | Template company profile DOCX | ✅ Selesai |
| 4 | Template company profile PDF | ✅ Selesai |
| 5 | Kirim ke owner & revisi | ⬜ Belum |

## Update lanjutan — 4 Desember 2026

- Portofolio di URL `/galeri` memakai foto referensi sementara; belum berisi foto proyek asli GSA.
- Email perusahaan ditambahkan: `Griyosumberagung@gmail.com`.
- Foto papan nama owner ditambahkan untuk section Tentang Kami.
- Lint dan production build sukses.

## Update lanjutan — 4 Desember 2026 (checkpoint awal)

- Logo resmi diekstrak dari kop surat `kop GSA Jl.Dahlia.docx` dan dipakai di website.
- Website memakai alamat operasional Jl. Dahlia No.105-A.
- Visi, misi, dan sejarah usulan AI sudah dimasukkan ke template compro.
- Template DOCX dan PDF diregenerasi, PDF sekarang 9 halaman.
- Website build dan lint kembali sukses.

### File deliverable

- `D:\UEU\Skripsi\BoltAI\compro\Template_Company_Profile_GSA.docx`
- `D:\UEU\Skripsi\BoltAI\compro\Template_Company_Profile_GSA.pdf`
- `D:\UEU\Skripsi\BoltAI\gsa-web\public\images\brand\logo-gsa.png`
- `D:\UEU\Skripsi\BoltAI\gsa-web\public\images\company\gsa-signboard.jpeg`

### Catatan owner

Visi, misi, dan sejarah adalah redaksi usulan. Owner harus menyetujui sebelum
company profile dipakai sebagai dokumen resmi. Klaim layanan bersumber dari
informasi yang dikirim owner, bukan hasil audit independen.

---

## Tahap 1 — Website

`D:\UEU\Skripsi\BoltAI\gsa-web`

- Next.js 16.5 · React 19 · Tailwind 4 · TypeScript
- Halaman: `/`, `/galeri`, `/kontak`
- Build sukses, semua route `○ (Static)`, lint 0 warning
- Dokumentasi: `README.md`, `AGENTS.md`, `docs/FITUR.md`, `docs/ARSITUR.md`, `docs/PROMPT.md`

## Tahap 2 — Data asli PT

Data yang sudah dipakai:
- Alamat operasional: Jl. Dahlia No.105-A, RT.7/RW.2, Pasir Gunung Selatan,
  Cimanggis, Kota Depok, Jawa Barat 16451
- Telepon / WhatsApp: 0821-1201-7443
- Jam: 07.30–17.00 WIB
- Layanan: design & build, workshop furniture, kusen kayu & aluminium,
  renovasi rumah & kantor
- Foto dokumentasi owner: 5 file workshop, papan nama di `public/images/company/`, dan portofolio sementara dengan 4 foto referensi Pexels (bukan proyek GSA).

Data dummy yang **dihapus**:
- Alamat Yogyakarta, telepon 0274-xxxx, email info@gsa.co.id
- Statistik 320 proyek / 280 klien / 15 tahun / 45 tim
- 6 proyek dengan foto Pexels dan klien fiktif
- 4 testimoni fiktif (Budi Santoso, dst.)

---

## Data yang Masih Kurang (perlu ditanyakan ke owner)

1. Nomor WhatsApp resmi — apakah 0821-1201-7443 sudah benar untuk WA bisnis?
2. Email perusahaan — sudah diberikan: Griyosumberagung@gmail.com.
3. Tahun pendirian resmi (website memakai 2009 dari Google Maps).
4. Visi & misi.
5. Sejarah singkat perusahaan.
6. Jumlah proyek selesai (bila ingin ditampilkan).
7. Foto proyek selesai untuk portofolio asli (sekarang halaman Portofolio memakai foto referensi Pexels berlabel sementara).
8. Logo resmi format PNG/SVG.
9. Media sosial (Instagram/Facebook).
10. Susunan tim / struktur organisasi (opsional).
11. Testimoni klien asli (opsional).

**Kontradiksi alamat yang belum diputuskan:**

| Sumber | Alamat |
|---|---|
| NIB (legal) | Jl. Garuda I RT.06 RW.09, Pasir Gunung Selatan |
| Kop surat + Google Maps | Jl. Dahlia No.105-A RT.07/RW.02 |

Keputusan sementara: website memakai alamat **Dahlia**. Perlu konfirmasi owner
apakah Garuda I adalah alamat legal yang berbeda atau alamat lama.

**Catatan legalitas:** KBLI 41011 dan 42101 berstatus "Belum Terverifikasi" di OSS.
Jangan menulis perusahaan sebagai "tersertifikasi penuh".

---

## Tahap Berikutnya

Tahap 3 — Template company profile DOCX.
Rencana isi ada di bagian "Rencana Template COMPRO" di bawah.

---

## Rencana Template COMPRO

Format: DOCX (diedit owner) + PDF (pratinjau).

Struktur mengikuti pola compro kontraktor umum, disesuaikan dengan data yang
benar-benar tersedia:

1. **Cover** — logo, nama perusahaan, tagline, alamat
2. **Daftar Isi**
3. **Sambutan / Tentang Perusahaan** — profil singkat, tahun mulai, lokasi
4. **Visi & Misi** — placeholder untuk owner isi
5. **Layanan** — 4 layanan utama
6. **Workshop & Proses Produksi** — foto dokumentasi yang ada
7. **Portofolio** — placeholder, menunggu foto proyek selesai
8. **Legalitas** — NIB, KBLI, sertifikat standar (sesuai fakta)
9. **Kontak & Lokasi** — alamat Dahlia, telepon, jam, peta

Bagian yang datanya belum ada ditandai `[ISI DARI OWNER]` agar jelas mana yang
harus dilengkapi.
