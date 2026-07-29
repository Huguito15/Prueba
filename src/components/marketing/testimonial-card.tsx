import type { TestimonialData } from "@/modules/content/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: TestimonialData }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-border bg-warm-white p-8">
      <blockquote className="font-serif text-xl leading-relaxed text-charcoal">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 text-sm text-text-muted">
        <span className="block font-medium text-charcoal">{testimonial.authorName}</span>
        {testimonial.location}
      </figcaption>
    </figure>
  );
}
