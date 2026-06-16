"use client";

import { stats } from "@/lib/data";
import Counter from "./ui/Counter";
import Reveal from "./ui/Reveal";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy-800 py-16">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-navy-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-gold-400">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-navy-100/80">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
