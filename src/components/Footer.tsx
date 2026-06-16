"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Facebook, Instagram, Linkedin } from "./ui/Brand";
import { school, navLinks, programs } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image src="/logo.svg" alt={`${school.name} logo`} width={52} height={52} className="h-13 w-13" />
              <div>
                <p className="font-display text-lg font-bold text-white">Mapari Gurukul</p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">International School</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200/80">
              {school.tagline}. A premier CBSE, English-medium school in {school.location}, committed to holistic, value-based education since {school.established}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Social href={school.social.facebook} label="Facebook"><Facebook className="h-4 w-4" /></Social>
              <Social href={school.social.instagram} label="Instagram"><Instagram className="h-4 w-4" /></Social>
              <Social href={school.social.linkedin} label="LinkedIn"><Linkedin className="h-4 w-4" /></Social>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-bold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex items-center gap-1.5 text-navy-200/80 transition hover:text-gold-300">
                    <ArrowRight className="h-3.5 w-3.5 text-gold-500" /> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base font-bold text-white">Academics</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {programs.map((p) => (
                <li key={p.key}>
                  <a href="#academics" className="inline-flex items-center gap-1.5 text-navy-200/80 transition hover:text-gold-300">
                    <ArrowRight className="h-3.5 w-3.5 text-gold-500" /> {p.name} <span className="text-navy-400">· {p.grades}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#admissions" className="inline-flex items-center gap-1.5 text-navy-200/80 transition hover:text-gold-300">
                  <ArrowRight className="h-3.5 w-3.5 text-gold-500" /> Admissions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base font-bold text-white">Reach Us</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-400" />
                <span className="text-navy-200/80">{school.address}</span>
              </li>
              <li>
                <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-navy-200/80 transition hover:text-gold-300">
                  <Phone className="h-5 w-5 flex-shrink-0 text-gold-400" /> {school.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${school.email}`} className="flex items-center gap-3 text-navy-200/80 transition hover:text-gold-300">
                  <Mail className="h-5 w-5 flex-shrink-0 text-gold-400" /> {school.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-navy-300/70 sm:flex-row sm:text-left">
          <p>© {year} {school.name}, Lonar. All rights reserved.</p>
          <p>
            CBSE · English Medium · Pre-Primary to Class 10 · Lonar, Buldhana, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-navy-100 transition hover:bg-gold-500 hover:text-navy-900"
    >
      {children}
    </a>
  );
}
