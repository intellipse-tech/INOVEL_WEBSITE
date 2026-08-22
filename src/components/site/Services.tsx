import { motion } from "framer-motion";
import {
  Bot,
  MessageSquare,
  Brain,
  Globe,
  Layers,
  Code2,
  Smartphone,
  Megaphone,
  MessagesSquare,
  Database,
  Cloud,
  Workflow,
  Plug,
  BarChart3,
  LifeBuoy,
  Gauge,
  Sparkles,
  Boxes,
} from "lucide-react";
import { SectionHeader } from "./Section";

const categories = [
  {
    id: "ai",
    icon: Sparkles,
    name: "AI Solutions",
    summary:
      "Apply AI where it removes real work — supporting customers, handling routine steps, and keeping information moving between your systems automatically.",
    services: [
      {
        icon: Brain,
        title: "AI Agents",
        desc: "Build intelligent assistants that automate repetitive tasks, improve productivity, and help your team focus on higher-value work.",
      },
      {
        icon: MessageSquare,
        title: "AI Chatbots",
        desc: "Provide instant customer support, answer common questions, and improve customer experience around the clock.",
      },
      {
        icon: Bot,
        title: "AI Automation",
        desc: "Reduce manual work by connecting systems, automating repetitive processes, and improving operational efficiency.",
      },
      {
        icon: Workflow,
        title: "Workflow Automation",
        desc: "Streamline approvals, reports, notifications, and business operations through intelligent automation.",
      },
      {
        icon: MessagesSquare,
        title: "WhatsApp Automation",
        desc: "Engage customers faster with automated conversations, lead qualification, appointment scheduling and customer support.",
      },
    ],
  },
  {
    id: "software",
    icon: Boxes,
    name: "Software Development",
    summary:
      "Products and platforms engineered for how your business actually works, built to perform today and extend as your requirements change.",
    services: [
      {
        icon: Globe,
        title: "Website Development",
        desc: "Create modern, responsive websites that strengthen your online presence and convert visitors into customers.",
      },
      {
        icon: Layers,
        title: "SaaS Development",
        desc: "Build scalable cloud-based software designed around your business model and future growth.",
      },
      {
        icon: Code2,
        title: "Custom Software Development",
        desc: "Develop software built specifically for your business instead of forcing your business to adapt to generic tools.",
      },
      {
        icon: Smartphone,
        title: "Mobile App Development",
        desc: "Deliver intuitive Android and iOS applications that keep your business connected with customers wherever they are.",
      },
    ],
  },
  {
    id: "business",
    icon: Gauge,
    name: "Business Solutions",
    summary:
      "The systems around your product: unified data, connected platforms, reliable infrastructure and the insight to make confident decisions.",
    services: [
      {
        icon: Database,
        title: "CRM & ERP Solutions",
        desc: "Centralize customer data, business operations and internal workflows into one efficient system.",
      },
      {
        icon: Plug,
        title: "API Integration",
        desc: "Connect your existing software and automate data flow between platforms.",
      },
      {
        icon: Cloud,
        title: "Cloud Solutions",
        desc: "Deploy secure, scalable cloud infrastructure that supports business growth.",
      },
      {
        icon: BarChart3,
        title: "Business Dashboards & Analytics",
        desc: "Transform business data into meaningful insights that support better decisions.",
      },
      {
        icon: Megaphone,
        title: "Digital Marketing",
        desc: "Increase online visibility and attract qualified customers through strategic digital marketing.",
      },
      {
        icon: LifeBuoy,
        title: "Maintenance & Technical Support",
        desc: "Keep your software secure, optimized and running smoothly with continuous technical support.",
      },
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title={<>Three areas of work, one delivery team</>}
          description="Most projects start in one of these areas and grow into the others. You work with the same engineers throughout — nothing gets handed off to a separate department."
        />

        <div className="mt-16 space-y-16">
          {categories.map((cat) => (
            <div key={cat.id}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-navy">
                      {cat.name}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {cat.summary}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-primary">
                  {cat.services.length} services
                </span>
              </motion.div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.services.map((s, i) => (
                  <motion.article
                    key={s.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elev"
                  >
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-opacity group-hover:bg-secondary/25" />
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:gradient-brand group-hover:text-white">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h4 className="relative mt-5 text-base font-semibold text-navy">
                      {s.title}
                    </h4>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
