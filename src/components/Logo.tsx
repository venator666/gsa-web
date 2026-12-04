import Image from "next/image";

/**
 * Logo resmi GSA, diekstrak dari kop surat owner (public/images/brand/logo-gsa.png).
 * Rasio asli 586x346. Dipakai lewat <Image> agar tetap dioptimasi.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/logo-gsa.png"
      alt="Logo Griyo Sumber Agung"
      width={586}
      height={346}
      priority
      className={`w-auto ${className}`}
    />
  );
}

export function LogoFull({
  className = "",
  invert = false,
  size = "h-12",
}: {
  className?: string;
  /** Versi untuk latar gelap (footer): logo ditaruh di kartu putih agar tetap terbaca. */
  invert?: boolean;
  /** Ukuran tinggi logo, default h-12. Pakai h-8/h-9 untuk navbar agar pas. */
  size?: string;
}) {
  return (
    <span className={`flex items-center ${className}`}>
      <span
        className={`flex items-center rounded-xl px-3 py-2 ${
          invert ? "bg-white" : ""
        }`}
      >
        <Logo className={`${size} w-auto`} />
      </span>
    </span>
  );
}
