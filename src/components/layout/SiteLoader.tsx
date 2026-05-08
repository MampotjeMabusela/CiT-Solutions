"use client";

import { Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconChip } from "@/components/ui/IconChip";

export function SiteLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-bg-primary"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div style={{ animation: "spinLens 1.2s linear infinite" }}>
              <IconChip icon={Shield} size="lg" />
            </motion.div>
            <p className="text-xs uppercase tracking-[0.3em] text-text-secondary">
              Initializing secure view
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
