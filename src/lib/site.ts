/**
 * DATA PERUSAHAAN
 * ------------------------------------------------------------------
 * Satu-satunya tempat untuk identitas, kontak, dan tautan luar.
 * Ubah di sini → navbar, footer, halaman kontak, tombol WhatsApp,
 * dan metadata SEO ikut berubah.
 *
 * Cari penanda "TODO" untuk data yang masih sementara.
 */

export const site = {
  name: "Griyo Sumber Agung",
  shortName: "GSA",
  tagline: "Design & Build",

  /** TODO: ganti dengan domain final setelah deploy. Dipakai sitemap & metadata. */
  url: "https://gsa-web-tawny.vercel.app",

  description:
    "Griyo Sumber Agung — spesialis design & build, desain interior, workshop furniture, kusen kayu dan aluminium, serta renovasi rumah dan kantor.",

  /** Tahun pengalaman menurut informasi Google Maps; tahun pendirian legal perlu konfirmasi owner. */
  foundedYear: 2009,

  contact: {
    /** Alamat operasional dari Google Maps dan kop surat perusahaan. */
    address: "Jl. Dahlia No.105-A, RT.7/RW.2, Pasir Gunung Selatan, Cimanggis, Kota Depok, Jawa Barat 16451",
    phone: "0821-1201-7443",
    phoneHref: "+6282112017443",
    /** Email kontak perusahaan dari owner. */
    email: "Griyosumberagung@gmail.com",
    hours: "Setiap hari, 07.30–17.00 WIB",
    /** Nomor WhatsApp dari listing Google Maps. */
    whatsapp: "6282112017443",
  },

  /** URL Google Maps perlu diganti dengan link place resmi bila sudah tersedia. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Griyo%20Sumber%20Agung%20Jl.%20Dahlia%20No.105-A%20Depok", 

  social: [
    // Isi href dengan URL profil. Kosongkan ("") untuk menyembunyikan ikonnya.
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
  ],

  /** TODO: ganti bbox & marker sesuai titik kantor operasional yang terverifikasi. */
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=106.8420%2C-6.3710%2C106.8620%2C-6.3510&layer=mapnik&marker=-6.3610%2C106.8520",
} as const;

/**
 * Bangun tautan WhatsApp dengan pesan yang sudah terisi otomatis.
 * Dipakai tombol "Konsultasi" dan form kontak.
 */
export function waLink(message?: string): string {
  const number = site.contact.whatsapp.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}
