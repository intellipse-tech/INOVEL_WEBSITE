import { motion } from "framer-motion";
import {
  Sparkles,
  Cpu,
  Layers,
  MessagesSquare,
  Handshake,
  Building2,
} from "lucide-react";
import { SectionHeader } from "./Section";

const features = [
  {
    icon: Sparkles,
    title: "Custom Solutions",
    desc: "Every business is different. That's why every solution we build is designed around your goals, workflows and challenges.",
  },
  {
    icon: Building2,
    title: "Business-First Approach",
    desc: "Technology should support your business—not complicate it. Every decision we make focuses on solving real business problems.",
  },
  {
    icon: Cpu,
    title: "AI Where It Creates Value",
    desc: "We don't implement AI because it's popular. We implement AI where it saves time, improves efficiency and delivers measurable value.",
  },
  {
    icon: Layers,
    title: "Built to Scale",
    desc: "Your technology should grow alongside your business. Every solution is designed with future scalability in mind.",
  },
  {
    icon: MessagesSquare,
    title: "Transparent Communication",
    desc: "From consultation to deployment, we keep you informed throughout every stage of the project.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    desc: "Our relationship doesn't end after deployment. We continue supporting and improving your technology as your business grows.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.08),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Why INOVEL"
          title={<>Why Businesses Choose INOVEL</>}
          description="Six commitments that shape how we work — from the first consultation through to long-term support after launch."
        />


        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elev"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:gradient-brand group-hover:text-white">
                <f.icon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
