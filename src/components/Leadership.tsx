"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { leadership, images } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Leadership() {
  return (
    <section className="section-pad bg-navy-50/50">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Leadership"
          title="Guided by Vision & Passion"
          subtitle="A dedicated team of educators and mentors committed to every child's success."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {leadership.map((person, i) => {
            const img = images[person.image as keyof typeof images] as string;
            return (
              <Reveal key={person.name} delay={i * 0.12}>
                <div className="flex h-full flex-col gap-6 rounded-3xl bg-white p-7 shadow-soft sm:flex-row">
                  <div className="relative h-40 w-full flex-shrink-0 overflow-hidden rounded-2xl sm:h-44 sm:w-40">
                    <Image src={img} alt={person.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <Quote className="h-8 w-8 text-gold-400" />
                    <p className="mt-2 flex-1 text-sm italic leading-relaxed text-slate-600">
                      &ldquo;{person.quote}&rdquo;
                    </p>
                    <div className="mt-4">
                      <p className="font-display text-lg font-bold text-navy-800">{person.name}</p>
                      <p className="text-sm font-medium text-gold-600">{person.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
