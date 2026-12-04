import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GaleriGrid } from "@/components/GaleriGrid";

export const metadata: Metadata = {
  title: "Portofolio Proyek",
  description:
    "Portofolio Proyek Griyo Sumber Agung; foto referensi sementara, bukan dokumentasi proyek GSA.",
};

export default function GaleriPage() {
  return (
    <>
      <section className="bg-neutral-900 py-16 text-white">
        <div className="container-page">
          <SectionHeading
            invert
            eyebrow="Portofolio Proyek"
            title="Portofolio Griyo Sumber Agung"
            subtitle="Foto proyek asli akan ditambahkan setelah dikonfirmasi owner. Foto yang tampil saat ini hanya referensi sementara, bukan dokumentasi proyek GSA."
          />
        </div>
      </section>
      <GaleriGrid />
    </>
  );
}
