import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Linkedin,
  Instagram,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "./Section";
import { useState } from "react";
import { z } from "zod";
import { site, whatsappLink } from "@/lib/site";
import { supabase } from "@/lib/supabase";

const socialIcons = {
  LinkedIn: Linkedin,
  Instagram,
} as const;

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Please enter your full name" })
    .max(100, { message: "Name must be less than 100 characters" }),

  company: z
    .string()
    .trim()
    .max(100)
    .optional(),

  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(255),

  phone: z
    .string()
    .trim()
    .max(30)
    .optional(),

  service: z
    .string()
    .trim()
    .min(1)
    .max(100),

  message: z
    .string()
    .trim()
    .min(10, {
      message: "Please describe your project in a little more detail",
    })
    .max(2000, {
      message: "Description must be less than 2000 characters",
    }),
});

const services = [
  "Not sure yet — need advice",
  "AI Agents",
  "AI Chatbots",
  "AI Automation",
  "Workflow Automation",
  "WhatsApp Automation",
  "Website Development",
  "SaaS Development",
  "Custom Software",
  "Mobile App Development",
  "CRM / ERP",
  "API Integration",
  "Cloud Solutions",
  "Dashboards & Analytics",
  "Digital Marketing",
  "Maintenance & Support",
];

const steps = [
  {
    n: "01",
    title: "We review your requirements",
    desc: "We read through what you've sent and look at how it fits the way your business currently operates.",
  },
  {
    n: "02",
    title: "We schedule a consultation",
    desc: "A short call to discuss your goals, answer questions and clarify anything we need before proposing an approach.",
  },
  {
    n: "03",
    title: "We prepare a tailored solution",
    desc: "You receive a clear proposal covering scope, approach, timeline and cost — shaped around your business, not a template.",
  },
  {
    n: "04",
    title: "Once approved, development begins",
    desc: "We start building, with regular updates and working demos so you can see progress at every stage.",
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const form = e.currentTarget;

    setSent(false);
    setErrors({});
    setSubmitting(true);

    const fd = new FormData(form);

    const raw = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const result = contactSchema.safeParse(raw);

    if (!result.success) {
      const next: Record<string, string> = {};

      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);

        if (!next[key]) {
          next[key] = issue.message;
        }
      }

      setErrors(next);
      setSubmitting(false);
      return;
    }

    const d = result.data;

    // --------------------------------------------------
    // 1. Save inquiry to Supabase
    // --------------------------------------------------

    const { error: databaseError } = await supabase
      .from("contact_submissions")
      .insert({
        name: d.name,
        company: d.company || null,
        email: d.email,
        phone: d.phone || null,
        service: d.service,
        message: d.message,
      });

    if (databaseError) {
      console.error(
        "INOVEL contact form database error:",
        databaseError,
      );

      setErrors({
        form:
          "We couldn't submit your inquiry right now. Please try again or contact us directly.",
      });

      setSubmitting(false);
      return;
    }

    // --------------------------------------------------
    // 2. Send email notification through Edge Function
    // --------------------------------------------------

    const { error: emailError } =
      await supabase.functions.invoke(
        "send-contact-email",
        {
          body: {
            name: d.name,
            company: d.company || "",
            email: d.email,
            phone: d.phone || "",
            service: d.service,
            message: d.message,
          },
        },
      );

    if (emailError) {
      console.error(
        "INOVEL email notification error:",
        emailError,
      );

      // IMPORTANT:
      // The inquiry is already safely stored in Supabase.
      // Therefore we don't show a form failure to the visitor
      // just because the notification email failed.
    }

    // --------------------------------------------------
    // 3. Success
    // --------------------------------------------------

    setSubmitting(false);
    setSent(true);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Start a conversation"
          title={<>Let's Talk About Your Project</>}
          description="Every successful solution begins with understanding your business. Tell us about your goals, challenges or ideas. We'll review your requirements, discuss possible solutions, and help you determine the best approach for your project."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">

          {/* Contact Information */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-60px",
            }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl gradient-brand p-8 text-white shadow-elev lg:col-span-2"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />

            <h3 className="text-2xl font-semibold text-white">
              Prefer to just talk?
            </h3>

            <p className="mt-2 text-sm text-white/85">
              Message us on any channel below. You'll speak
              with an engineer, not a salesperson, and we
              usually reply within one business day.
            </p>

            <ul className="mt-8 space-y-5 text-sm">

              <InfoRow
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />

              <InfoRow
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={site.phone}
                href={site.phoneHref}
              />

              <InfoRow
                icon={
                  <MessageCircle className="h-4 w-4" />
                }
                label="WhatsApp"
                value={site.phone}
                href={whatsappLink}
                external
              />

            </ul>

            <div className="mt-8 flex items-center gap-3">
              {site.social.map((s) => {
                const Icon =
                  socialIcons[
                    s.label as keyof typeof socialIcons
                  ];

                if (!Icon) {
                  return null;
                }

                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.aside>

          {/* Contact Form */}
          <motion.form
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-60px",
            }}
            transition={{
              duration: 0.5,
              delay: 0.05,
            }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-border bg-surface p-8 shadow-soft lg:col-span-3"
          >

            <h3 className="text-lg font-semibold text-navy">
              Request your free consultation
            </h3>

            <p className="mt-1.5 text-sm text-muted-foreground">
              Takes about a minute. No sales sequence, no
              obligation.
            </p>

            {/* General error */}
            {errors.form && (
              <div className="mt-6 rounded-2xl border border-destructive/20 bg-destructive/5 p-5 text-sm leading-relaxed text-destructive">
                <p className="font-semibold">
                  Something went wrong.
                </p>

                <p className="mt-1">
                  {errors.form}
                </p>
              </div>
            )}

            {/* Success */}
            {sent && (
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm leading-relaxed text-navy">
                <p className="font-semibold">
                  Thank you for contacting INOVEL.
                </p>

                <p className="mt-1 text-muted-foreground">
                  We have received your inquiry. Our team will
                  review your requirements and get back to you
                  as soon as possible.
                </p>
              </div>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <Field
                label="Full Name"
                name="name"
                placeholder="Jane Doe"
                required
                error={errors.name}
              />

              <Field
                label="Company (optional)"
                name="company"
                placeholder="Acme Inc."
                error={errors.company}
              />

              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="jane@acme.com"
                required
                error={errors.email}
              />

              <Field
                label="Phone (optional)"
                name="phone"
                placeholder="+91 90000 00000"
                error={errors.phone}
              />

              <div className="sm:col-span-2">

                <label className="mb-1.5 block text-xs font-medium text-navy">
                  What do you need help with?
                </label>

                <select
                  name="service"
                  defaultValue={services[0]}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-4 focus:ring-primary/10"
                >
                  {services.map((service) => (
                    <option
                      key={service}
                      value={service}
                    >
                      {service}
                    </option>
                  ))}
                </select>

              </div>

              <div className="sm:col-span-2">

                <label className="mb-1.5 block text-xs font-medium text-navy">
                  What's the problem you're trying to solve?
                </label>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="e.g. Our team re-enters order details into three systems every day and mistakes keep slipping through."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />

                {errors.message && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {errors.message}
                  </p>
                )}

              </div>

            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

              <p className="text-xs text-muted-foreground">
                We'll only use your details to reply to this
                enquiry.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-elev transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {submitting
                  ? "Sending..."
                  : "Start the conversation"}

                {!submitting && (
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </button>

            </div>

          </motion.form>
        </div>

        {/* What Happens Next */}
        <div className="mt-16">

          <h3 className="text-center text-2xl font-semibold tracking-tight text-navy">
            What Happens Next?
          </h3>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step, index) => (
              <motion.div
                key={step.n}
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-40px",
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="relative rounded-2xl border border-border bg-surface p-6 shadow-soft"
              >

                <span className="text-xs font-semibold uppercase tracking-wider gradient-text">
                  Step {step.n}
                </span>

                <h4 className="mt-2 text-sm font-semibold text-navy">
                  {step.title}
                </h4>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>

              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
        {icon}
      </span>

      <div>
        <div className="text-[11px] uppercase tracking-wider text-white/70">
          {label}
        </div>

        <div className="text-sm font-medium text-white">
          {value}
        </div>
      </div>
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          {...(external
            ? {
                target: "_blank",
                rel: "noreferrer",
              }
            : {})}
          className="flex items-start gap-3 transition-opacity hover:opacity-85"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-start gap-3">
          {content}
        </div>
      )}
    </li>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>

      <label className="mb-1.5 block text-xs font-medium text-navy">
        {label}
      </label>

      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/60 focus:ring-4 focus:ring-primary/10 ${
          error
            ? "border-destructive focus:border-destructive"
            : "border-border focus:border-primary"
        }`}
      />

      {error && (
        <p className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}

    </div>
  );
}