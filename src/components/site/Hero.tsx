import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Bot,
  Cloud,
  LineChart,
  Workflow,
  Smartphone,
  Globe,
  Layers,
  Plug,
  MessageSquare,
} from "lucide-react";

const capabilities = [
  "AI automation & agents",
  "SaaS & custom software",
  "Websites & mobile apps",
  "Cloud, CRM & integrations",
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 lg:pt-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.18),transparent_55%)]" />
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-0 top-10 h-[28rem] w-[28rem] rounded-full bg-secondary/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-primary shadow-soft backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            A technology partner for modern businesses
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Building <span className="gradient-text">Intelligent Software</span>{" "}
            for Modern Businesses.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            INOVEL helps businesses simplify operations, automate repetitive
            work, and build scalable digital solutions—from AI-powered
            automation and SaaS platforms to custom software, websites, and
            mobile applications. Every solution is designed around your business
            goals, helping you improve efficiency, reduce manual work, and
            create long-term value.
          </p>

          <ul className="mt-7 grid max-w-lg gap-2.5 sm:grid-cols-2">
            {capabilities.map((c) => (
              <li
                key={c}
                className="flex items-center gap-2 text-sm text-foreground/80"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Sparkles className="h-3 w-3" />
                </span>
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-elev transition-transform hover:-translate-y-0.5"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Explore Our Services
            </a>
          </div>

          <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Practical Technology. Purpose-Built Solutions. Long-Term
            Partnerships.
          </p>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto aspect-[5/5] w-full max-w-xl">
            {/* Central dashboard card */}
            <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-surface p-5 shadow-elev ring-1 ring-border">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  Operations dashboard
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { I: LineChart, l: "Analytics" },
                  { I: Layers, l: "SaaS" },
                  { I: Bot, l: "AI agents" },
                ].map(({ I, l }, i) => (
                  <div key={l} className="rounded-xl bg-muted p-3">
                    <I className="h-4 w-4 text-primary" />
                    <div className="mt-2 text-[9px] font-medium text-muted-foreground">
                      {l}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-border">
                      <div
                        className="h-1.5 rounded-full gradient-brand"
                        style={{ width: `${45 + i * 18}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-border bg-background p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-navy">
                    Workflow automation
                  </span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    Running
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {[MessageSquare, Bot, Plug, Cloud].map((I, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <I className="h-3 w-3" />
                      </span>
                      {i < 3 && (
                        <span className="h-px w-4 bg-gradient-to-r from-primary/50 to-secondary/50" />
                      )}
                    </div>
                  ))}
                </div>
                <svg
                  viewBox="0 0 200 60"
                  className="mt-3 h-14 w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="g" x1="0" x2="1">
                      <stop offset="0" stopColor="#2563EB" />
                      <stop offset="1" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 45 C 30 20, 50 55, 80 35 S 130 10, 160 30 S 200 20, 200 25"
                    fill="none"
                    stroke="url(#g)"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>

            {/* Floating cards */}
            <FloatingCard
              className="left-0 top-2"
              delay={0}
              icon={<Globe className="h-4 w-4 text-primary" />}
              title="Websites"
              subtitle="Fast, built to convert"
            />
            <FloatingCard
              className="-right-2 top-14"
              delay={0.6}
              icon={<Plug className="h-4 w-4 text-primary" />}
              title="API integrations"
              subtitle="Your tools, connected"
            />
            <FloatingCard
              className="bottom-10 left-0"
              delay={1.2}
              icon={<Smartphone className="h-4 w-4 text-primary" />}
              title="Mobile apps"
              subtitle="iOS · Android"
            />
            <FloatingCard
              className="bottom-16 -right-2"
              delay={1.8}
              icon={<Cloud className="h-4 w-4 text-primary" />}
              title="Cloud infrastructure"
              subtitle="Deployed & monitored"
            />
            <FloatingCard
              className="-bottom-2 left-1/2 -translate-x-1/2"
              delay={2.4}
              icon={<Workflow className="h-4 w-4 text-primary" />}
              title="Automation"
              subtitle="Manual steps removed"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
  delay,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  delay: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute flex items-center gap-3 rounded-2xl bg-surface/90 p-3 pr-4 shadow-elev ring-1 ring-border backdrop-blur ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
        {icon}
      </span>
      <div>
        <div className="text-xs font-semibold text-navy">{title}</div>
        <div className="text-[10px] text-muted-foreground">{subtitle}</div>
      </div>
    </motion.div>
  );
}
