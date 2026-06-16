"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { programs, wings, images } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Academics() {
  const [active, setActive] = useState(0);
  const current = programs[active];
  const img = images.programs[current.image as keyof typeof images.programs];

  return (
    <section id="academics" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Academics"
          title="A Learning Journey for Every Stage"
          subtitle="A seamless CBSE pathway from a child's very first day at school right through to the Class 10 board examinations."
        />

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {programs.map((p, i) => (
            <button
              key={p.key}
              onClick={() => setActive(i)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                active === i
                  ? "bg-navy-800 text-white shadow-lg"
                  : "bg-navy-50 text-navy-700 hover:bg-navy-100"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Active program */}
        <motion.div
          key={current.key}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid items-center gap-10 lg:grid-cols-2"
        >
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-[2rem] shadow-card">
              <Image
                src={img}
                alt={current.name}
                width={800}
                height={600}
                className="h-[400px] w-full object-cover"
              />
            </div>
            <span className={`absolute left-6 top-6 rounded-full bg-gradient-to-r ${current.color} px-5 py-2 text-sm font-semibold text-white shadow-lg`}>
              {current.grades}
            </span>
          </div>

          <div className="order-1 lg:order-2">
            <h3 className="font-display text-3xl font-bold text-navy-800">{current.name}</h3>
            <p className="mt-4 leading-relaxed text-slate-600">{current.blurb}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 rounded-xl bg-navy-50/70 px-4 py-3 text-sm font-medium text-navy-800">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-navy-900">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <a href="#admissions" className="mt-7 inline-flex items-center gap-2 font-semibold text-gold-600 hover:text-gold-700">
              Enquire about admissions <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Special wings */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border border-slate-100 bg-navy-50/50 p-8">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              Beyond the Classroom
            </p>
            <h3 className="mt-2 text-center text-2xl font-bold text-navy-800">Special Learning Wings</h3>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {wings.map((w) => (
                <div key={w.label} className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-soft transition hover:-translate-y-1">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-500/15 text-gold-600">
                    <Icon name={w.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-semibold text-navy-800">{w.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
