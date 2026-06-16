"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { images } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const photos = images.gallery;

  const close = () => setOpen(null);
  const prev = () => setOpen((p) => (p === null ? p : (p - 1 + photos.length) % photos.length));
  const next = () => setOpen((p) => (p === null ? p : (p + 1) % photos.length));

  return (
    <section id="campus" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Life @ Mapari Gurukul"
          title="Moments That Make Us Smile"
          subtitle="A glimpse into the vibrant, joyful and busy life on our campus — learning, celebrating and growing together."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {photos.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 4) * 0.06}
              className={i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <button
                onClick={() => setOpen(i)}
                className={`group relative block w-full overflow-hidden rounded-2xl shadow-soft ${
                  i === 0 || i === 5 ? "h-full min-h-[200px] md:min-h-[416px]" : "h-48 md:h-[200px]"
                }`}
              >
                <Image
                  src={src}
                  alt={`Campus life ${i + 1}`}
                  fill
                  sizes="(max-width:768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-navy-900/0 transition group-hover:bg-navy-900/40" />
                <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-8 w-8 text-white" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button onClick={close} aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-3 sm:left-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-[70vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={photos[open]} alt={`Campus life ${open + 1}`} fill className="rounded-2xl object-contain" />
            </motion.div>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-3 sm:right-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
