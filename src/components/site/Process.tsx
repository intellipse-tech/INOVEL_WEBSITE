import { motion } from "framer-motion";
import {
  Compass,
  ClipboardList,
  PenTool,
  Code,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import { SectionHeader } from "./Section";

const steps = [
  { icon: Compass, title: "Consultation", desc: "A conversation about your goals and the work that's currently done by hand. No cost, no commitment." },
  { icon: ClipboardList, title: "Scoping & proposal", desc: "We write down exactly what will be built, what it will cost and how long it takes — before anyone commits." },
  { icon: PenTool, title: "Solution design", desc: "Screens, data structure and architecture agreed upfront, so changes happen on paper rather than mid-build." },
  { icon: Code, title: "Development & testing", desc: "Built in short cycles with a working demo you can use at the end of each one, plus testing on every release." },
  { icon: Rocket, title: "Launch & integration", desc: "Connected to your existing tools, migrated carefully, and rolled out without interrupting daily operations." },
  { icon: LifeBuoy, title: "Support & improvement", desc: "Monitoring, fixes and ongoing changes as the business evolves — with a named contact who knows your system." },
];

export function Process() {
  return (
    <section id="process" className="relative bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="How We Work"
          title={<>You'll always know what's happening and what it costs</>}
          description="Every project follows the same six stages. Nothing gets built before the scope and price are agreed in writing, and you see working software throughout."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent lg:block" />
          <ol className="grid gap-6 lg:grid-cols-2">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.05 }}
                className={`relative rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elev ${
                  i % 2 === 1 ? "lg:mt-16" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
                    <s.icon className="h-5 w-5" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[10px] font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
