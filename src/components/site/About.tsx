import { motion } from "framer-motion";
import { AlertTriangle, Wrench, Compass, Sparkles } from "lucide-react";
import { SectionHeader } from "./Section";

const pillars = [
  {
    icon: AlertTriangle,
    title: "Every business faces unique challenges",
    body: "Some struggle with repetitive manual work. Some need better software. Some need automation. Others need technology that can scale as they grow. The starting point is different every time, which is why the solution should be too.",
  },
  {
    icon: Wrench,
    title: "Technology should solve problems, not create complexity",
    body: "We work closely with every client to understand how their business operates before designing solutions that improve efficiency, simplify workflows, and support sustainable growth — rather than adding another system for your team to manage.",
  },
  {
    icon: Compass,
    title: "Built around the way your business works",
    body: "Whether it's AI automation, custom software, SaaS platforms, websites, mobile applications, or business systems, every solution we build is tailored to your operations, your data and the people who use it every day.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="About INOVEL"
          title={<>Technology Built Around Your Business</>}
          description="At INOVEL, we believe technology should make a business easier to run. We combine AI, software engineering and practical business thinking to build systems that improve efficiency and support long-term growth."
        />


        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elev"
            >
              <div className="absolute inset-x-0 top-0 h-1 gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:gradient-brand group-hover:text-white">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-navy">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-8 sm:flex-row sm:items-center"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
            <Sparkles className="h-4 w-4" />
          </span>
          <p className="text-sm leading-relaxed text-foreground/85">
            <strong className="font-semibold text-navy">
              A long-term technology partner:
            </strong>{" "}
            Our goal isn't simply to deliver software. It's to stay involved as
            your business changes — supporting, improving and extending your
            systems so you can adapt, innovate, and grow with confidence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
