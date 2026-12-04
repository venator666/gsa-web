/**
 * DATA KONTEN WEBSITE
 * ------------------------------------------------------------------
 * Semua teks & gambar yang tampil di halaman publik ada di sini.
 * Tidak perlu membuka file komponen untuk mengubah konten.
 *
 * GANTI FOTO:
 *   1. Taruh file di  public/images/proyek/  (mis. "rumah-minimalis.jpg")
 *   2. Ganti nilai image/beforeImage/afterImage menjadi  "/images/proyek/rumah-minimalis.jpg"
 *   Foto saat ini masih placeholder dari Pexels — ganti sebelum go-live.
 */

import {
  Building2,
  Clock,
  Hammer,
  Home,
  Ruler,
  ShieldCheck,
  Sofa,
  Store,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

export type Advantage = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Highlight = {
  id: string;
  icon: LucideIcon;
  label: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  message: string;
};

export const services: Service[] = [
  {
    id: "s1",
    icon: Ruler,
    title: "Kontraktor Design & Build",
    description:
      "Layanan terpadu dari perencanaan desain hingga pelaksanaan pembangunan.",
    features: ["Konsep desain", "Perencanaan teknis", "Pelaksanaan konstruksi"],
  },
  {
    id: "s2",
    icon: Sofa,
    title: "Workshop Furniture",
    description:
      "Produksi furniture custom untuk hunian, kantor, dan ruang komersial.",
    features: ["Kitchen set", "Lemari custom", "Furniture ruang kerja"],
  },
  {
    id: "s3",
    icon: Building2,
    title: "Kusen Kayu & Aluminium",
    description:
      "Pembuatan kusen dan elemen bangunan sesuai kebutuhan ruang dan desain.",
    features: ["Kusen kayu", "Kusen aluminium", "Pintu dan jendela"],
  },
  {
    id: "s4",
    icon: Hammer,
    title: "Renovasi Rumah & Kantor",
    description:
      "Perubahan, perbaikan, dan pembaruan ruang agar lebih fungsional.",
    features: ["Renovasi hunian", "Renovasi kantor", "Perbaikan ruang"],
  },
  {
    id: "s5",
    icon: Store,
    title: "Interior & Custom Space",
    description:
      "Penataan interior dan elemen custom untuk menciptakan ruang yang sesuai kebutuhan.",
    features: ["Desain interior", "Canopy & railing", "Built-in furniture"],
  },
  {
    id: "s6",
    icon: Wrench,
    title: "Pekerjaan Kayu & Logam",
    description:
      "Pengerjaan komponen kayu dan logam untuk melengkapi kebutuhan bangunan.",
    features: ["Material kayu", "Material logam", "Produksi workshop"],
  },
];

export const advantages: Advantage[] = [
  {
    id: "a1",
    icon: ShieldCheck,
    title: "Legalitas Tersedia",
    description:
      "Dokumen legalitas usaha tersedia sebagai dasar informasi dan verifikasi calon klien.",
  },
  {
    id: "a2",
    icon: Clock,
    title: "Berpengalaman Sejak 2009",
    description: "Tim memiliki pengalaman kerja sejak 2009 menurut informasi perusahaan.",
  },
  {
    id: "a3",
    icon: Home,
    title: "Design & Build",
    description: "Perencanaan dan pengerjaan dapat dikoordinasikan dalam satu layanan.",
  },
  {
    id: "a4",
    icon: Wrench,
    title: "Didukung Workshop",
    description: "Workshop mendukung produksi furniture dan komponen bangunan custom.",
  },
];

/**
 * Pita highlight di beranda.
 * SENGAJA TEKS, BUKAN ANGKA: data operasional (jumlah proyek, jumlah klien)
 * belum diberikan owner. Jangan mengembalikan angka karangan.
 */
export const highlights: Highlight[] = [
  { id: "h1", icon: Home, label: "Design & Build" },
  { id: "h2", icon: Sofa, label: "Workshop Furniture" },
  { id: "h3", icon: Building2, label: "Kusen Kayu & Aluminium" },
  { id: "h4", icon: Hammer, label: "Renovasi Rumah & Kantor" },
];

/**
 * Testimoni klien.
 * SENGAJA KOSONG: belum ada testimoni asli yang diberikan owner.
 * Jangan mengisi dengan nama/cerita karangan.
 * Section testimoni otomatis disembunyikan selama array ini kosong.
 */
export const testimonials: Testimonial[] = [];

/** Rating Google Maps listing. Kuantitas ulasan tidak dipakai sebagai klaim baru. */
export const googleRating = {
  score: 5.0,
  reviews: 2,
  provider: "Google Maps",
} as const;

/**
 * Foto galeri berikut adalah referensi visual, bukan dokumentasi proyek GSA.
 * Ganti dengan foto proyek asli setelah mendapat persetujuan owner.
 */
export const galleryCategories = [
  { value: "all", label: "Semua Referensi" },
  { value: "residensial", label: "Hunian" },
  { value: "komersial", label: "Komersial" },
  { value: "interior", label: "Interior" },
] as const;

export type GalleryCategory = Exclude<
  (typeof galleryCategories)[number]["value"],
  "all"
>;

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  description: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "referensi-hunian",
    title: "Referensi Hunian Modern",
    category: "residensial",
    image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Inspirasi tampilan hunian modern. Foto ini hanya referensi visual, bukan proyek GSA.",
  },
  {
    id: "referensi-komersial",
    title: "Referensi Bangunan Komersial",
    category: "komersial",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Inspirasi fasad bangunan komersial. Foto ini hanya referensi visual, bukan proyek GSA.",
  },
  {
    id: "referensi-interior",
    title: "Referensi Interior Dapur",
    category: "interior",
    image: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Inspirasi desain interior dapur. Foto ini hanya referensi visual, bukan proyek GSA.",
  },
  {
    id: "referensi-kantor",
    title: "Referensi Kantor Modern",
    category: "komersial",
    image: "https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Inspirasi bangunan dan ruang kantor modern. Foto ini hanya referensi visual, bukan proyek GSA.",
  },
] as const;

/** Pilihan "Jenis Proyek" pada form konsultasi. */
export const projectTypes = [
  "Design & Build",
  "Workshop Furniture",
  "Kusen Kayu & Aluminium",
  "Renovasi Rumah & Kantor",
  "Interior",
] as const;
