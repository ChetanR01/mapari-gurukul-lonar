"use client";

import { ArrowUpRight } from "lucide-react";
import { events } from "@/lib/data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const tagColor: Record<string, string> = {
  Cultural: "bg-purple-100 text-purple-700",
  Sports: "bg-emerald-100 text-emerald-700",
  Event: "bg-sky-100 text-sky-700",
  Annual: "bg-gold-100 text-gold-700",
};

export default function Events() {
  return (
    <section className="section-pad bg-navy-50/50">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="News & Events"
          title="What's Happening on Campus"
          subtitle="From festivals and sports meets to annual celebrations — there's always something exciting at Mapari Gurukul."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition hover:-translate-y-1.5 hover:shadow-card">
                <div className="flex items-center justify-between bg-navy-800 px-5 py-4 text-white">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-3xl font-bold text-gold-400">{e.date.day}</span>
                    <span className="text-sm font-medium uppercase">{e.date.month}</span>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tagColor[e.tag] ?? "bg-slate-100 text-slate-700"}`}>
                    {e.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-navy-800">{e.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{e.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-600">
                    Read more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
