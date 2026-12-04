# Foto Proyek

Taruh foto proyek di folder ini, lalu ubah path-nya di `src/lib/content.ts`.

## Aturan

- **Nama file**: huruf kecil, pakai tanda hubung. Contoh: `rumah-minimalis-after.jpg`
- **Format**: `.jpg` atau `.webp` (webp lebih ringan). Hindari PNG untuk foto.
- **Ukuran**: lebar 1200–1600px, di bawah 400 KB per file. Kompres dulu di [squoosh.app](https://squoosh.app).
- **Rasio**: 4:3 untuk foto galeri (mis. 1600×1200), karena kartu memakai `aspect-[4/3]`.

## Cara pakai

1. Simpan file, misal `public/images/proyek/rumah-minimalis-after.jpg`
2. Buka `src/lib/content.ts`, cari proyeknya, ganti:

```ts
afterImage: "/images/proyek/rumah-minimalis-after.jpg",
```

Path selalu diawali `/images/proyek/` (tanpa `public`).

## Placeholder

Foto saat ini masih dari Pexels (hotlink). Setelah semua foto asli masuk,
hapus `images.remotePatterns` di `next.config.ts` supaya build gagal bila
masih ada URL eksternal yang tertinggal.
