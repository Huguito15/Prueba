"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { TestimonialData } from "@/modules/content/data/testimonials";

const AUTOPLAY_MS = 7000;
const SWIPE_THRESHOLD = 80;

export function TestimonialsCarousel({ testimonials }: { testimonials: TestimonialData[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex(((next % testimonials.length) + testimonials.length) % testimonials.length);
    },
    [index, testimonials.length]
  );

  useEffect(() => {
    if (reduceMotion || paused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [reduceMotion, paused, testimonials.length]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) goTo(index + 1);
    else if (info.offset.x > SWIPE_THRESHOLD) goTo(index - 1);
  }

  const current = testimonials[index];

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Testimonios de clientes"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goTo(index - 1);
        if (e.key === "ArrowRight") goTo(index + 1);
      }}
    >
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={index}
            custom={direction}
            initial={reduceMotion ? false : { opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            drag={reduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            aria-live="polite"
            className="mx-auto flex max-w-2xl cursor-grab flex-col items-center border border-border bg-background p-10 text-center active:cursor-grabbing"
          >
            <div className="flex gap-1 text-terracotta-deep" aria-hidden>
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-2xl leading-relaxed text-foreground">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm text-text-muted">
              <span className="block font-medium text-foreground">{current.authorName}</span>
              {current.location}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Testimonio anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-surface"
        >
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.authorName}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir al testimonio ${i + 1} de ${testimonials.length}`}
              aria-current={i === index}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === index ? "bg-terracotta-deep" : "bg-border"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Siguiente testimonio"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-surface"
        >
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
