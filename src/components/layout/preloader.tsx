"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "aurea-preloader-shown";
const DISPLAY_MS = 1800;

type PreloaderState = "pending" | "visible" | "hidden";

export function Preloader() {
  const [state, setState] = useState<PreloaderState>("pending");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyShown = sessionStorage.getItem(STORAGE_KEY);

    if (reducedMotion || alreadyShown) {
      setState("hidden");
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, "1");
    setState("visible");
    const timer = setTimeout(() => setState("hidden"), DISPLAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (state === "visible") {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [state]);

  return (
    <AnimatePresence>
      {state === "visible" ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-charcoal"
          aria-hidden
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-serif text-3xl tracking-[0.25em] text-warm-white">
              AUREA <span className="text-terracotta">Habitat</span>
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
              className="h-px w-32 origin-left bg-terracotta"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
