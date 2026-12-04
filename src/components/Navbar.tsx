"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { LogoFull } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { site, waLink } from "@/lib/site";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Portofolio Proyek", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" aria-label="Beranda Griyo Sumber Agung" className="transition-opacity hover:opacity-80">
          <LogoFull size="h-9" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors hover:bg-neutral-100 hover:text-brand-600 ${
                  active ? "text-brand-600" : "text-neutral-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="flex items-center gap-2 text-sm font-semibold text-neutral-700 transition-colors hover:text-brand-600"
          >
            <Phone className="h-4 w-4 text-accent-500" />
            {site.contact.phone}
          </a>
          <Button href={waLink()} external size="sm">
            Konsultasi Sekarang
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          className="rounded-lg p-2 text-neutral-700 md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="menu-mobile" className="border-t border-neutral-200 bg-white md:hidden animate-fade-in-fast">
          <div className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
              >
                {link.label}
              </Link>
            ))}
            <Button
              href={waLink()}
              external
              fullWidth
              className="mt-2"
            >
              Konsultasi Sekarang
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
