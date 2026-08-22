import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — INOVEL" },
      {
        name: "description",
        content:
          "The terms that apply to using the INOVEL website and to engagements for software, AI and automation projects.",
      },
      { property: "og:title", content: "Terms & Conditions — INOVEL" },
      {
        property: "og:description",
        content:
          "Terms that apply to the INOVEL website and to our software and automation engagements.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://inovel-blueprint.lovable.app/terms" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://inovel-blueprint.lovable.app/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-navy">Using this website</h2>
            <p className="mt-2">
              The content on this website is provided for information about
              INOVEL's services. We aim to keep it accurate and current, but it
              does not form part of any contract until a signed proposal is in
              place.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Enquiries and proposals</h2>
            <p className="mt-2">
              Consultations are free and carry no obligation. Scope, timeline,
              cost and deliverables for any project are defined in a written
              proposal agreed by both parties before work begins.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Intellectual property</h2>
            <p className="mt-2">
              Branding, text and visuals on this website belong to INOVEL. Code
              and deliverables produced for a client are transferred to that
              client as set out in the project agreement.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Liability</h2>
            <p className="mt-2">
              We are not liable for decisions made solely on the basis of general
              information published on this website. Project-specific
              responsibilities and warranties are covered in the project
              agreement.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Contact</h2>
            <p className="mt-2">
              Questions about these terms? Email{" "}
              <a className="text-primary hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              or call{" "}
              <a className="text-primary hover:underline" href={site.phoneHref}>
                {site.phone}
              </a>
              .
            </p>
          </section>
        </div>

        <Link
          to="/"
          className="mt-12 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-elev transition-transform hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
