"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Form";
import { projectTypes } from "@/lib/content";
import { site, waLink } from "@/lib/site";

const emptyForm = { nama: "", hp: "", email: "", jenis: "", pesan: "" };

/** Susun pesan WhatsApp dari isi form. */
function buildMessage(f: typeof emptyForm): string {
  return [
    "Halo GSA, saya ingin berkonsultasi.",
    "",
    `Nama: ${f.nama}`,
    `No. HP: ${f.hp}`,
    f.email ? `Email: ${f.email}` : null,
    `Jenis proyek: ${f.jenis}`,
    "",
    `Pesan: ${f.pesan}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage(form)), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="p-6 md:p-8">
        <div className="flex animate-scale-in flex-col items-center justify-center py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-neutral-900">
            Lanjutkan di WhatsApp
          </h2>
          <p className="mt-2 max-w-sm text-neutral-500">
            Tab WhatsApp seharusnya sudah terbuka. Jika belum, klik tombol di bawah
            untuk mengirim pesan Anda ke tim GSA.
          </p>
          <Button
            className="mt-6"
            href={waLink(buildMessage(form))}
            external
          >
            <MessageSquare className="h-4 w-4" /> Buka WhatsApp
          </Button>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm(emptyForm);
            }}
            className="mt-4 text-sm font-semibold text-neutral-500 underline-offset-4 transition-colors hover:text-brand-600 hover:underline"
          >
            Kirim pesan lain
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-neutral-900">Form Konsultasi</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Isi form ini, lalu pesan akan diteruskan ke WhatsApp tim kami.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Nama Lengkap"
            value={form.nama}
            onChange={(v) => setForm({ ...form, nama: v })}
            placeholder="Nama Anda"
            required
          />
          <Input
            label="No. HP"
            value={form.hp}
            onChange={(v) => setForm({ ...form, hp: v })}
            placeholder="08xx-xxxx-xxxx"
            type="tel"
            required
          />
        </div>
        <Input
          label="Email (opsional)"
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          placeholder="email@anda.com"
        />
        <Select
          label="Jenis Proyek"
          value={form.jenis}
          onChange={(v) => setForm({ ...form, jenis: v })}
          options={[
            { value: "", label: "— Pilih jenis proyek —" },
            ...projectTypes.map((t) => ({ value: t, label: t })),
          ]}
          required
        />
        <Textarea
          label="Pesan"
          value={form.pesan}
          onChange={(v) => setForm({ ...form, pesan: v })}
          placeholder="Ceritakan detail kebutuhan proyek Anda..."
          required
          rows={4}
        />
        <Button type="submit" fullWidth size="lg">
          <Send className="h-4 w-4" /> Kirim via WhatsApp
        </Button>
      </form>
    </Card>
  );
}

export function ContactInfo() {
  const rows = [
    { icon: <MapPin className="h-5 w-5" />, title: "Alamat", value: site.contact.address },
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Telepon",
      value: site.contact.phone,
      href: `tel:${site.contact.phoneHref}`,
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    { icon: <Clock className="h-5 w-5" />, title: "Jam Operasional", value: site.contact.hours },
  ];

  return (
    <div className="space-y-5">
      <Card className="p-6">
        <h2 className="mb-4 text-base font-bold text-neutral-900">Informasi Kontak</h2>
        <ul className="space-y-4 text-sm">
          {rows.map((r) => (
            <li key={r.title} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                {r.icon}
              </div>
              <div>
                <p className="font-semibold text-neutral-900">{r.title}</p>
                {r.href ? (
                  <a href={r.href} className="text-neutral-500 transition-colors hover:text-brand-600">
                    {r.value}
                  </a>
                ) : (
                  <p className="text-neutral-500">{r.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="aspect-[4/3] w-full bg-neutral-200">
          <iframe
            title={`Lokasi kantor ${site.name}`}
            src={site.mapEmbedUrl}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
        <div className="flex items-center gap-2 p-4 text-sm text-neutral-600">
          <MapPin className="h-4 w-4 text-accent-500" /> Lokasi kantor pusat GSA
        </div>
      </Card>
    </div>
  );
}
