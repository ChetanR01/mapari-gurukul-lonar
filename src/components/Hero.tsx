"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PlayCircle, Star, ChevronDown } from "lucide-react";
import { school, images, highlights } from "@/lib/data";
import Icon from "./ui/Icon";

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setActive((p) => (p + 1) % images.heroSlides.length),
      5000
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence>
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: "linear" } }}
            className="absolute inset-0"
          >
            <Image
              src={images.heroSlides[active]}
              alt="Mapari Gurukul International School campus life"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
      </div>

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute left-10 bottom-24 h-56 w-56 rounded-full bg-navy-400/20 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/10 px-4 py-1.5 text-sm font-medium text-gold-200 backdrop-blur"
          >
            <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
            CBSE · English Medium · Est. {school.established}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-[4.1rem] font-bold leading-[1.05] text-white"
          >
            Where Young Minds{" "}
            <span className="text-gradient-gold">Rise &amp; Shine</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100/90"
          >
            {school.tagline}. A premier CBSE, English-medium school in{" "}
            {school.location} — nurturing confident, curious and compassionate
            learners from Pre-Primary to Class 10.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#admissions"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-7 py-3.5 text-base font-semibold text-navy-900 shadow-xl shadow-gold-500/30 transition-all hover:-translate-y-0.5"
            >
              Apply for Admission
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/15"
            >
              <PlayCircle className="h-5 w-5 text-gold-300" />
              Discover Our School
            </a>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:max-w-4xl"
        >
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                <Icon name={h.icon} className="h-5 w-5" />
              </div>
              <p className="font-semibold text-white">{h.title}</p>
              <p className="text-sm text-navy-100/70">{h.text}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {images.heroSlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-8 bg-gold-400" : "w-3 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 right-6 hidden lg:flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white animate-bounce"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
