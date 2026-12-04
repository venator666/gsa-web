import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm, ContactInfo } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontak & Konsultasi",
  description:
    "Konsultasi gratis rencana proyek Anda dengan tim Griyo Sumber Agung. Hubungi kami via WhatsApp, telepon, atau email.",
};

export default function KontakPage() {
  return (
    <>
      <section className="bg-neutral-900 py-16 text-white">
        <div className="container-page">
          <SectionHeading
            invert
            eyebrow="Kontak"
            title="Konsultasi Gratis"
            subtitle="Ceritakan rencana proyek Anda. Tim ahli GSA akan menghubungi Anda dalam 1×24 jam."
          />
        </div>
      </section>

      <section className="section-pad bg-neutral-50">
        <div className="container-page grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
