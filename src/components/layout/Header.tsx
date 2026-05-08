"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { IconChip } from "@/components/ui/IconChip";
import { clsx } from "clsx";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg-primary/80 backdrop-blur-md">
      <div className="relative flex w-full items-center justify-between px-4 py-3 md:px-8 lg:px-12">
        <Link href="/" className="group shrink-0">
          <Image
            src="/cit-logo.svg"
            alt="CiT Solutions logo"
            width={430}
            height={90}
            priority
            className="h-auto w-[210px] md:w-[330px] lg:w-[380px]"
          />
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "text-sm font-medium transition-colors hover:text-accent-cyan",
                pathname === link.href ? "text-accent-cyan" : "text-text-secondary",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="/contact" className="px-4 py-2 text-xs">
            Get a Free Quote
          </Button>
        </div>
        <button
          className="md:hidden"
          aria-label="Open menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <IconChip icon={X} size="md" /> : <IconChip icon={Menu} size="md" />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="border-t border-white/10 bg-bg-secondary/95 px-4 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "rounded-lg px-3 py-2 text-sm font-medium",
                    pathname === link.href
                      ? "bg-accent-cyan/20 text-accent-cyan"
                      : "text-text-secondary",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
