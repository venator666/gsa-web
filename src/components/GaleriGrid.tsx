"use client";

import { useState } from "react";
import Image from "next/image";
import { Info as InfoIcon } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/content";

function categoryLabel(c: GalleryCategory) {
  return galleryCategories.find((x) => x.value === c)?.label ?? c;
}

export function GaleriGrid() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((p) => p.category === filter);

  return (
    <>
      <section className="section-pad bg-neutral-50">
        <div className="container-page">
          <div className="mb-8 max-w-3xl text-sm leading-relaxed text-neutral-600">
            Foto-foto ini adalah referensi sementara untuk portofolio dan bukan dokumentasi proyek GSA.
          </div>
          <div className="mb-8 flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c.value}
                onClick={() => setFilter(c.value)}
                aria-pressed={filter === c.value}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 ${
                  filter === c.value
                    ? "bg-brand-600 text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-600 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-neutral-500">
              Belum ada gambar referensi pada kategori ini.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.title} — gambar referensi`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 to-transparent" />
                    <Badge
                      tone="brand"
                      className="absolute left-3 top-3 bg-white/90 text-brand-700"
                    >
                      {categoryLabel(p.category)}
                    </Badge>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-lg font-bold">{p.title}</p>
                      <p className="text-xs text-white/80">Gambar referensi · Pexels</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        size="xl"
        title={selected?.title}
      >
        {selected && (
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
              <Image
                src={selected.image}
                alt={`${selected.title} — gambar referensi`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-5 leading-relaxed text-neutral-600">
              {selected.description}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <Info label="Kategori" value={categoryLabel(selected.category)} />
              <Info label="Sumber" value="Pexels · Gambar referensi" />
            </div>
            <div className="mt-5 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              Gambar ini hanya foto referensi sementara, bukan dokumentasi proyek GSA.
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-bold text-neutral-800">{value}</p>
    </div>
  );
}
