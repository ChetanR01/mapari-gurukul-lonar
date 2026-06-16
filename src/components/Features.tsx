"use client";

import { features } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Features() {
  return (
    <section className="section-pad relative bg-navy-50/50 bg-grid">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="An Environment Built for Every Child to Thrive"
          subtitle="From smart classrooms to sports, arts and science — we give children everything they need to learn, play and grow."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-200 hover:shadow-card">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-700 text-gold-300 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-900">
                  <Icon name={f.icon} className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-navy-800">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
