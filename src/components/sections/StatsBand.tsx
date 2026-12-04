"use client";

import { highlights } from "@/lib/content";

/** Pita layanan utama tanpa angka dummy. */
export function StatsBand() {
  return (
    <section className="bg-brand-600 py-12">
      <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="text-center text-white">
              <Icon className="mx-auto h-8 w-8 text-accent-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-bold md:text-base">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
