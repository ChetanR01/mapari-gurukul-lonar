"use client";

import Image from "next/image";
import { ArrowRight, Phone, CalendarCheck } from "lucide-react";
import { admissionSteps, school, images } from "@/lib/data";
import Reveal from "./ui/Reveal";

export default function Admissions() {
  return (
    <section id="admissions" className="relative overflow-hidden">
      {/* CTA banner */}
      <div className="relative">
        <div className="absolute inset-0 -z-10">
          <Image src={images.cta} alt="Join Mapari Gurukul" fill className="object-cover" />
          <div className="absolute inset-0 bg-navy-900/90" />
        </div>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <Reveal direction="right">
              <div className="max-w-xl text-center lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 px-4 py-1.5 text-sm font-semibold text-gold-300">
                  <CalendarCheck className="h-4 w-4" /> Admissions Open {new Date().getFullYear()}–{(new Date().getFullYear() + 1).toString().slice(2)}
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                  Give Your Child the Gift of a Bright Future
                </h2>
                <p className="mt-4 text-navy-100/80">
                  Limited seats available across Pre-Primary to Class 10. Begin your child&apos;s journey with Lonar&apos;s premier CBSE school today.
                </p>
              </div>
            </Reveal>
            <Reveal direction="left" className="flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-7 py-3.5 font-semibold text-navy-900 shadow-xl transition hover:-translate-y-0.5">
                Enquire Now <ArrowRight className="h-5 w-5" />
              </a>
              <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                <Phone className="h-5 w-5" /> Call Us
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Process steps */}
      <div className="bg-white section-pad">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">Simple Process</span>
            <h3 className="mt-3 text-3xl font-bold text-navy-800">How to Apply</h3>
          </Reveal>

          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent lg:block" />
            {admissionSteps.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.1} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 grid h-18 w-18 place-items-center rounded-2xl bg-navy-800 p-5 font-display text-2xl font-bold text-gold-400 shadow-lg">
                    {s.num}
                  </div>
                  <h4 className="mt-5 text-lg font-bold text-navy-800">{s.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
