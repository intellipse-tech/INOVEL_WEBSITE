import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { site } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — INOVEL" },
      {
        name: "description",
        content:
          "How INOVEL collects, uses and protects the information you share through our website and consultation enquiries.",
      },
      { property: "og:title", content: "Privacy Policy — INOVEL" },
      {
        property: "og:description",
        content:
          "How INOVEL collects, uses and protects the information you share with us.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://inovel-blueprint.lovable.app/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://inovel-blueprint.lovable.app/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-navy">Information we collect</h2>
            <p className="mt-2">
              When you contact us through this website, we collect the details you
              choose to send: your name, company, email address, phone number, the
              service you are interested in and your project description.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">How we use it</h2>
            <p className="mt-2">
              We use your details only to respond to your enquiry, discuss your
              project and prepare a proposal. We do not sell or rent your
              information, and we do not add you to marketing lists without your
              consent.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Confidentiality</h2>
            <p className="mt-2">
              Project information shared with us during discussions is treated as
              confidential and shared only with the engineers working on your
              enquiry.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Your choices</h2>
            <p className="mt-2">
              You can ask us to update or delete the information you have sent us
              at any time by writing to{" "}
              <a className="text-primary hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-navy">Contact</h2>
            <p className="mt-2">
              Questions about this policy? Email{" "}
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
