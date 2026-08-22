import { motion } from "framer-motion";
import {
  HeartPulse,
  Factory,
  ShoppingBag,
  Building2,
  Landmark,
  GraduationCap,
  UtensilsCrossed,
  HardHat,
  Truck,
  Briefcase,
  Rocket,
  Store,
} from "lucide-react";
import { SectionHeader } from "./Section";

const items = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Factory, name: "Manufacturing" },
  { icon: ShoppingBag, name: "Retail & E-commerce" },
  { icon: Building2, name: "Real Estate" },
  { icon: Landmark, name: "Finance" },
  { icon: GraduationCap, name: "Education" },
  { icon: UtensilsCrossed, name: "Hospitality" },
  { icon: HardHat, name: "Construction" },
  { icon: Truck, name: "Logistics" },
  { icon: Briefcase, name: "Professional Services" },
  { icon: Rocket, name: "Startups" },
  { icon: Store, name: "SMBs" },
];

export function Industries() {
  return (
    <section id="industries" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Industries"
          title={<>Industries where we can help</>}
          description="The technology differs by sector, but the underlying problems rarely do: scattered data, manual handovers and reporting that takes days. These are the industries our work applies to most directly."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface px-4 py-8 text-center transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elev"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:gradient-brand group-hover:text-white">
                <it.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium text-navy">{it.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
