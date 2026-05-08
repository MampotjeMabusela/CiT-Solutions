"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "CiT Solutions delivered one of the cleanest CCTV installations we have ever seen. Every camera angle was planned perfectly.",
    name: "Thabo Mokoena",
    location: "Midrand",
  },
  {
    quote:
      "Their team gave us reliable monitoring with clear footage and instant alerts. We finally feel fully protected.",
    name: "Lerato Ndlovu",
    location: "Sandton",
  },
  {
    quote:
      "From consultation to final setup, the service was professional, punctual, and extremely well-executed.",
    name: "Sipho Dlamini",
    location: "Centurion",
  },
  {
    quote:
      "Remote viewing works flawlessly across our devices, and the system has been stable since day one.",
    name: "Ayesha Khan",
    location: "Rosebank",
  },
  {
    quote:
      "They transformed our warehouse security with excellent camera placement and practical guidance for our team.",
    name: "Michael Petersen",
    location: "Kempton Park",
  },
  {
    quote:
      "After-sales support has been outstanding. CiT Solutions responds quickly and resolves issues efficiently.",
    name: "Naledi Maseko",
    location: "Fourways",
  },
  {
    quote:
      "The quality-to-price value is exceptional. Premium results without unnecessary costs.",
    name: "Johan van der Merwe",
    location: "Randburg",
  },
  {
    quote:
      "CiT Solutions is the security partner we trust most for dependable surveillance and long-term support.",
    name: "Precious Khumalo",
    location: "Johannesburg South",
  },
];

export function TestimonialRotator() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((prev) => (prev === 0 ? 1 : 0));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const visibleTestimonials = useMemo(
    () => (page === 0 ? testimonials.slice(0, 4) : testimonials.slice(4, 8)),
    [page],
  );

  return (
    <div className="mt-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {visibleTestimonials.map((testimonial) => (
            <article
              key={`${testimonial.name}-${testimonial.location}`}
              className="glass-card rounded-2xl border border-white/15 bg-bg-primary/35 p-5"
            >
              <p className="text-sm leading-6 text-slate-200">&ldquo;{testimonial.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-white">{testimonial.name}</p>
              <p className="text-xs uppercase tracking-wider text-accent-cyan">{testimonial.location}</p>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
