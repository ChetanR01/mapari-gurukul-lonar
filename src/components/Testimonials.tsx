"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIdx((p) => (p + d + testimonials.length) % testimonials.length);
    },
    []
  );

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const t = testimonials[idx];

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 text-[16rem] font-serif leading-none text-navy-50 select-none">
        &rdquo;
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Parent Voices"
          title="Loved by Our Parents & Families"
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={idx}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-card sm:p-12"
            >
              <Quote className="mx-auto h-10 w-10 text-gold-400" />
              <div className="mt-4 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6">
                <p className="font-display text-lg font-bold text-navy-800">{t.name}</p>
                <p className="text-sm font-medium text-gold-600">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-navy-700 transition hover:bg-navy-800 hover:text-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                  className={`h-2.5 rounded-full transition-all ${i === idx ? "w-7 bg-gold-500" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-navy-700 transition hover:bg-navy-800 hover:text-white">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
