"use client";

import { facilities } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Facilities() {
  return (
    <section id="facilities" className="section-pad relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          eyebrow="Campus & Facilities"
          title="World-Class Facilities, Close to Home"
          subtitle="Thoughtfully designed infrastructure that supports learning, creativity, health and play at every step."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.08}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold-400/40 hover:bg-white/10">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-navy-900">
                  <Icon name={f.icon} className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-100/70">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
