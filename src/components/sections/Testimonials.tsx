"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

/** Carousel testimoni. Tidak dirender selama belum ada testimoni asli dari owner. */
export function Testimonials() {
  const [active, setActive] = useState(0);

  if (testimonials.length === 0) return null;

  const total = testimonials.length;
  const current = testimonials[Math.min(active, total - 1)];

  return (
    <section className="section-pad bg-neutral-50">
      <div className="container-page">
        <SectionHeading center eyebrow="Testimoni" title="Apa Kata Klien Kami" />
        <div className="mx-auto mt-12 max-w-3xl">
          <Card className="relative p-8 md:p-12">
            <Quote
              className="absolute -top-4 left-8 h-10 w-10 text-brand-200"
              aria-hidden="true"
            />
            <div
              className="flex items-center gap-1 text-accent-500"
              aria-label={`Rating ${current.rating} dari 5`}
            >
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-5 text-lg leading-relaxed text-neutral-700 md:text-xl">
              &ldquo;{current.message}&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-bold text-white"
                aria-hidden="true"
              >
                {current.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-neutral-900">{current.name}</p>
                <p className="text-sm text-neutral-500">
                  {current.role} · {current.location}
                </p>
              </div>
            </div>
            {total > 1 && (
              <>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    onClick={() => setActive((i) => (i - 1 + total) % total)}
                    aria-label="Testimoni sebelumnya"
                    className="rounded-lg border border-neutral-200 p-2 text-neutral-500 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setActive((i) => (i + 1) % total)}
                    aria-label="Testimoni berikutnya"
                    className="rounded-lg border border-neutral-200 p-2 text-neutral-500 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 flex justify-center gap-2">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.id}
                      onClick={() => setActive(i)}
                      aria-label={`Testimoni ${i + 1}`}
                      aria-current={i === active ? "true" : undefined}
                      className={`h-2 rounded-full transition-all ${
                        i === active ? "w-8 bg-brand-600" : "w-2 bg-neutral-300"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
