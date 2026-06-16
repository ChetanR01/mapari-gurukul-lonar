"use client";

import Image from "next/image";
import { Target, Eye, CheckCircle2, Award } from "lucide-react";
import { school, images, whyChoose } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Images */}
          <Reveal direction="right">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={images.about}
                  alt="Students learning at Mapari Gurukul International School"
                  width={1100}
                  height={800}
                  className="h-[460px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-white shadow-card sm:block">
                <Image
                  src={images.aboutSecondary}
                  alt="Campus activity"
                  width={400}
                  height={300}
                  className="h-36 w-full object-cover"
                />
              </div>
              <div className="absolute -left-5 top-8 flex items-center gap-3 rounded-2xl bg-navy-800 px-5 py-4 text-white shadow-xl">
                <Award className="h-9 w-9 text-gold-400" />
                <div>
                  <p className="text-2xl font-bold leading-none">{new Date().getFullYear() - school.established}+</p>
                  <p className="text-xs text-navy-100/80">Years of Excellence</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div>
            <SectionHeading
              center={false}
              eyebrow="About Our School"
              title="A Foundation of Knowledge, Values & Character"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-slate-600 leading-relaxed">
                Founded in {school.established} on Hirdav Road in the historic town
                of Lonar, <strong className="text-navy-800">{school.name}</strong> was
                born of a simple yet powerful dream — to bring world-class,
                value-based CBSE education to the children of Lonar and Buldhana,
                close to home.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We blend a modern, technology-enabled curriculum with the timeless
                values of Indian culture, helping every child grow into a
                confident, curious and compassionate individual ready for the world
                of tomorrow.
              </p>
            </Reveal>

            {/* Vision / Mission */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.15}>
                <div className="h-full rounded-2xl border border-slate-100 bg-navy-50/60 p-6">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-700 text-gold-300">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-800">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To be the most trusted school in the region, shaping
                    future-ready citizens of strong character and global outlook.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="h-full rounded-2xl border border-slate-100 bg-gold-50 p-6">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 text-navy-900">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-800">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To nurture each child&apos;s potential through holistic, joyful
                    and value-driven learning in a safe, caring environment.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {whyChoose.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-600" />
                    {w}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
