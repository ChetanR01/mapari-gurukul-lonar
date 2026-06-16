"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, CheckCircle2 } from "lucide-react";
import { school, faqs } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const info = [
  { icon: MapPin, label: "Visit Us", value: school.address },
  { icon: Phone, label: "Call Us", value: school.phoneDisplay, href: `tel:${school.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email Us", value: school.email, href: `mailto:${school.email}` },
  { icon: Clock, label: "School Hours", value: school.hours },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Admission Enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nClass of Interest: ${data.get("class")}\n\nMessage:\n${data.get("message")}`
    );
    window.location.href = `mailto:${school.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="We'd Love to Hear From You"
          subtitle="Have a question about admissions, programs or a campus visit? Reach out — our team is here to help."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <Reveal direction="right">
            <div className="grid gap-4 sm:grid-cols-2">
              {info.map((item) => {
                const Cmp = item.icon;
                const inner = (
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-100 bg-navy-50/50 p-5 transition hover:border-gold-200 hover:bg-gold-50/40">
                    <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-navy-700 text-gold-300">
                      <Cmp className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-800">{item.label}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="block">{inner}</a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 shadow-soft">
              <iframe
                title="Mapari Gurukul International School location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&output=embed`}
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="left">
            <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
              <h3 className="font-display text-2xl font-bold text-navy-800">Admission Enquiry</h3>
              <p className="mt-1 text-sm text-slate-500">Fill in the form and we&apos;ll get back to you shortly.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Full Name" placeholder="Parent / Student name" required />
                <Field name="phone" label="Phone" type="tel" placeholder="+91 90000 00000" required />
                <Field name="email" label="Email" type="email" placeholder="you@example.com" />
                <div className="flex flex-col">
                  <label htmlFor="class" className="mb-1.5 text-sm font-medium text-navy-800">Class of Interest</label>
                  <select id="class" name="class" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-800 outline-none transition focus:border-gold-400 focus:bg-white focus:ring-2 focus:ring-gold-300/40">
                    <option>Pre-Primary</option>
                    <option>Class 1 – 5</option>
                    <option>Class 6 – 10</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-col">
                <label htmlFor="message" className="mb-1.5 text-sm font-medium text-navy-800">Message</label>
                <textarea id="message" name="message" rows={4} placeholder="How can we help you?" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-800 outline-none transition focus:border-gold-400 focus:bg-white focus:ring-2 focus:ring-gold-300/40" />
              </div>

              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-7 py-3.5 font-semibold text-navy-900 shadow-lg transition hover:-translate-y-0.5">
                <Send className="h-5 w-5" /> Send Enquiry
              </button>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-3 text-sm font-medium text-emerald-700"
                  >
                    <CheckCircle2 className="h-5 w-5" /> Thank you! Your email app should open to send the enquiry.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <Reveal className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">FAQ</span>
            <h3 className="mt-3 text-3xl font-bold text-navy-800">Frequently Asked Questions</h3>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
                  <button
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-navy-800">{f.q}</span>
                    <ChevronDown className={`h-5 w-5 flex-shrink-0 text-gold-600 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {faqOpen === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="mb-1.5 text-sm font-medium text-navy-800">
        {label} {required && <span className="text-gold-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-800 outline-none transition placeholder:text-slate-400 focus:border-gold-400 focus:bg-white focus:ring-2 focus:ring-gold-300/40"
      />
    </div>
  );
}
