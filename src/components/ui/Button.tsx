"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { motion } from "framer-motion";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={clsx(
          "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300",
          "shadow-[0_0_25px_rgba(0,212,255,0.24)]",
          variant === "primary"
            ? "bg-accent-cyan text-bg-primary hover:bg-cyan-300"
            : "bg-accent-orange text-white hover:bg-orange-500",
          className,
        )}
      >
        {children}
      </Link>
    </motion.div>
  );
}
