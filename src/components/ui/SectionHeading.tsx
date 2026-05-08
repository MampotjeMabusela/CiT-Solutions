"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={centered ? "text-center" : ""}
    >
      <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 120 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className={`mt-4 h-[3px] rounded-full bg-accent-cyan ${centered ? "mx-auto" : ""}`}
      />
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm text-text-secondary md:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
