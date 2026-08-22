import { Linkedin, Instagram } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/inovel-mark.png.asset.json";
import { site } from "@/lib/site";


const quick = ["Home", "About", "Services", "Industries", "How We Work", "Why Choose Us", "Contact"];
const svc = ["AI Agents & Automation", "SaaS Development", "Custom Software", "Mobile Apps", "CRM & ERP", "Cloud & Integrations"];

const socialIcons = { LinkedIn: Linkedin, Instagram } as const;

const hrefFor = (l: string) => {
  const map: Record<string, string> = {
    Home: "#home",
    About: "#about",
    Services: "#services",
    Industries: "#industries",
    "How We Work": "#process",
    "Why Choose Us": "#why",
    Contact: "#contact",
  };
  return map[l] ?? "#home";
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img
               src="/inovel_logo.png"
               alt="INOVEL logo"
               width={36}
               height={36}
               className="h-9 w-9 object-contain"
              />
              <span className="text-lg font-semibold tracking-tight text-white">
                INOVEL
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              INOVEL builds AI-powered software, automation systems, websites,
              SaaS platforms and custom digital solutions that help businesses
              work smarter, operate more efficiently and grow with confidence.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {site.social.map((s) => {
                const I = socialIcons[s.label as keyof typeof socialIcons];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <I className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterCol title="Quick Links" items={quick.map((l) => ({ label: l, href: hrefFor(l) }))} />
          <FooterCol title="Services" items={svc.map((l) => ({ label: l, href: "#services" }))} />

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-white">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} INOVEL. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              className="text-white/70 transition-colors hover:text-white"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
