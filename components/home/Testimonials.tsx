import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/faq";

export function Testimonials() {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="bg-white section-y">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Testimonios"
            title="Lo que dicen quienes ya trabajaron con nosotros"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={`${item.author}-${item.company}`}
              className="rounded-[var(--radius)] border border-border bg-surface p-6 shadow-card"
            >
              <p className="text-sm leading-relaxed text-text md:text-base">
                “{item.quote}”
              </p>
              <footer className="mt-5">
                <p className="font-display text-sm font-semibold text-text">
                  {item.author}
                </p>
                <p className="text-sm text-text-muted">
                  {item.role}
                  {item.company ? ` · ${item.company}` : ""}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
