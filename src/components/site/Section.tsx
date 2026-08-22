import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function CTABanner({
  label = "Book a Free Consultation",
  title = "Ready to Build Something Meaningful?",
  description = "Technology should help your business move forward—not hold it back. Let's discuss your ideas and explore how INOVEL can build the right solution for your business.",
  secondaryLabel = "Explore Our Services",
  secondaryHref = "#services",
  href = "#contact",
}: {
  label?: string;
  title?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  href?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl gradient-brand p-10 shadow-elev sm:p-14"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
              {title}
            </h3>
            {description && (
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {description}
              </p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={href}
              className="inline-flex items-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-soft transition-transform hover:-translate-y-0.5"
            >
              {label}
            </a>
            {secondaryLabel && (
              <a
                href={secondaryHref}
                className="inline-flex items-center rounded-full border border-white/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
