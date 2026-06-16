"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Facebook, Instagram, Linkedin } from "./ui/Brand";
import { navLinks, school } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-navy-900 text-navy-100 text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-gold-300 transition">
              <Phone className="h-3.5 w-3.5 text-gold-400" /> {school.phoneDisplay}
            </a>
            <a href={`mailto:${school.email}`} className="flex items-center gap-2 hover:text-gold-300 transition">
              <Mail className="h-3.5 w-3.5 text-gold-400" /> {school.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-navy-200/80">{school.hours}</span>
            <span className="h-4 w-px bg-navy-700" />
            <div className="flex items-center gap-3">
              <a href={school.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-gold-300 transition"><Facebook className="h-4 w-4" /></a>
              <a href={school.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold-300 transition"><Instagram className="h-4 w-4" /></a>
              <a href={school.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-gold-300 transition"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 shadow-lg backdrop-blur-md" : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-6">
          <a href="#home" className="flex items-center gap-3 group">
            <Image src="/logo.svg" alt={`${school.name} logo`} width={48} height={48} className="h-11 w-11 transition-transform group-hover:scale-105" priority />
            <span className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-bold text-navy-800">Mapari Gurukul</span>
              <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">International School</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative px-4 py-2 text-[15px] font-medium text-navy-700 transition-colors hover:text-gold-600 after:absolute after:bottom-1 after:left-4 after:h-0.5 after:w-0 after:bg-gold-500 after:transition-all hover:after:w-[calc(100%-2rem)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#admissions"
              className="hidden sm:inline-flex items-center rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-2.5 text-sm font-semibold text-navy-900 shadow-md shadow-gold-500/30 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold-500/40"
            >
              Apply Now
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-[70] h-full w-[82%] max-w-sm bg-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Image src="/logo.svg" alt="logo" width={36} height={36} className="h-9 w-9" />
                  <span className="font-display font-bold text-navy-800">Mapari Gurukul</span>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex flex-col p-3">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      onClick={() => setOpen(false)}
                      href={l.href}
                      className="block rounded-xl px-4 py-3.5 text-base font-medium text-navy-700 hover:bg-navy-50 hover:text-gold-600 transition"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="px-5">
                <a
                  href="#admissions"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-3 text-sm font-semibold text-navy-900 shadow-md"
                >
                  Apply for Admission
                </a>
                <div className="mt-6 space-y-2 text-sm text-navy-700">
                  <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold-600" /> {school.phoneDisplay}</a>
                  <a href={`mailto:${school.email}`} className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold-600" /> {school.email}</a>
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <a href={school.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-navy-50 text-navy-700 hover:bg-gold-500 hover:text-white transition"><Facebook className="h-4 w-4" /></a>
                  <a href={school.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-navy-50 text-navy-700 hover:bg-gold-500 hover:text-white transition"><Instagram className="h-4 w-4" /></a>
                  <a href={school.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full bg-navy-50 text-navy-700 hover:bg-gold-500 hover:text-white transition"><Linkedin className="h-4 w-4" /></a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
