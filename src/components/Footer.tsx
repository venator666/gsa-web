import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LogoFull } from "@/components/Logo";
import { site, waLink } from "@/lib/site";
import { services } from "@/lib/content";

export async function Footer() {
  "use cache";
  const year = new Date().getFullYear();
  const socials = site.social.filter((s) => s.href);

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <LogoFull invert size="h-16" />
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Membangun ruang hidup yang berkualitas dengan dedikasi, presisi, dan
              kepercayaan sejak {site.foundedYear}.
            </p>
            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-300 transition-colors hover:bg-brand-600 hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Navigasi</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="text-neutral-400 transition-colors hover:text-accent-400">Beranda</Link></li>
              <li><Link href="/galeri" className="text-neutral-400 transition-colors hover:text-accent-400">Portofolio Proyek</Link></li>
              <li><Link href="/kontak" className="text-neutral-400 transition-colors hover:text-accent-400">Kontak &amp; Konsultasi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Layanan</h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {services.map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent-400" />
                <a href={`tel:${site.contact.phoneHref}`} className="transition-colors hover:text-accent-400">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent-400" />
                <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-accent-400">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
            >
              Chat via WhatsApp →
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-page py-5 text-center text-xs text-neutral-500">
          © {year} {site.name}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
