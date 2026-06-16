"use client";

import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : "text-left"}>
      <div className={`max-w-2xl ${center ? "mx-auto" : ""}`}>
        {eyebrow && (
          <span
            className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] ${
              light ? "text-gold-300" : "text-gold-600"
            }`}
          >
            <span className="h-px w-6 bg-current" />
            {eyebrow}
            <span className="h-px w-6 bg-current" />
          </span>
        )}
        <h2
          className={`mt-4 text-3xl sm:text-4xl lg:text-[2.7rem] leading-tight font-bold ${
            light ? "text-white" : "text-navy-800"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              light ? "text-navy-100/80" : "text-slate-500"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
