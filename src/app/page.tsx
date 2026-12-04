import Image from "next/image";
import { ArrowRight, Building2, MapPin, Ruler } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import {
  advantages,
  services,
  highlights,
} from "@/lib/content";
import { site, waLink } from "@/lib/site";

const heroWa = waLink(
  "Halo GSA, saya ingin berkonsultasi mengenai proyek konstruksi di wilayah Jabodetabek.",
);

// Ilustrasi stok untuk hero; ganti dengan foto proyek GSA format landscape saat tersedia.
const heroImage = "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=2000";
const aboutImage = "/images/company/gsa-signboard.jpeg";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-neutral-900">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/85 to-neutral-900/40" />
        <div className="container-page relative py-24 md:py-32">
          <div className="max-w-2xl animate-slide-up">
            <Badge tone="accent" className="mb-5">
              Kontraktor Umum · Depok, Jabodetabek &amp; Indonesia
            </Badge>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
              Mitra Konstruksi untuk{" "}
              <span className="text-accent-400">Hunian &amp; Bangunan</span> Anda
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">
              Griyo Sumber Agung menangani konstruksi umum, renovasi, interior,
              dan pekerjaan custom untuk rumah maupun bangunan komersial. Kami
              melayani proyek di seluruh Indonesia, dengan fokus layanan di Jabodetabek.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={heroWa} external size="lg">
                Konsultasikan Proyek <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                href="/galeri"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Portofolio Proyek
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-300">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-accent-400" /> Konstruksi &amp; Renovasi
              </div>
              <div className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-accent-400" /> Design &amp; Build
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent-400" /> Jabodetabek &amp; Indonesia
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG KAMI */}
      <section className="section-pad bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-in">
            <div className="relative">
              <Image
                src={aboutImage}
                alt="Papan nama Griyo Sumber Agung di lokasi perusahaan"
                width={1280}
                height={437}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full rounded-2xl object-contain shadow-xl"
              />
              <div className="ml-auto mt-4 w-fit rounded-2xl bg-brand-600 px-6 py-4 text-white shadow-lg">
                <p className="text-2xl font-extrabold">{site.foundedYear}</p>
                <p className="text-sm text-white/80">Berkarya Sejak</p>
              </div>
            </div>
          </div>
          <div className="animate-fade-in">
            <SectionHeading
              eyebrow="Tentang Kami"
              title="Mitra Design & Build Anda"
              subtitle={`Griyo Sumber Agung berdiri di Depok, Jawa Barat. Kami menangani kebutuhan design & build, desain interior, furniture, kusen kayu dan aluminium, hingga renovasi rumah dan kantor.`}
            />
            <div className="mt-8 grid grid-cols-2 gap-4">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="rounded-xl border border-neutral-200 p-5">
                    <Icon className={`${i % 2 === 0 ? "text-brand-600" : "text-accent-500"} h-6 w-6`} aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold text-neutral-800">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section className="section-pad bg-neutral-50">
        <div className="container-page">
          <SectionHeading
            center
            eyebrow="Layanan Kami"
            title="Layanan Griyo Sumber Agung"
            subtitle="Empat layanan utama sesuai bidang usaha perusahaan."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.id} hover className="group p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-neutral-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    {s.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-neutral-600"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> {f}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <SectionHeading
            center
            eyebrow="Mengapa Memilih Kami"
            title="Keunggulan yang Membedakan"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.id} className="animate-fade-in text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-100 text-accent-500">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    {a.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <StatsBand />
      <Testimonials />

      {/* CTA */}
      <section className="bg-neutral-900 py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-600 px-8 py-14 text-center text-white md:px-16">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold md:text-4xl">
                Siap Membangun Bersama Kami?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                Konsultasikan rencana konstruksi, renovasi, atau interior Anda. GSA melayani
                kebutuhan proyek di seluruh Indonesia, dengan fokus di Jabodetabek.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button variant="secondary" size="lg" href={heroWa} external>
                  Konsultasi Sekarang <ArrowRight className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  href="/galeri"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  Portofolio Proyek
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
