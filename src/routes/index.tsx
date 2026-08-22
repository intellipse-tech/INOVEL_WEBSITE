import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Industries } from "@/components/site/Industries";
import { Process } from "@/components/site/Process";
import { WhyUs } from "@/components/site/WhyUs";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CTABanner } from "@/components/site/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "INOVEL — AI Systems, Custom Software & Automation for Business",
      },
      {
        name: "description",
        content:
          "INOVEL builds AI agents, SaaS platforms, websites, mobile apps and workflow automation that remove manual work and help businesses run on better systems.",
      },
      {
        property: "og:title",
        content: "INOVEL — AI Systems, Custom Software & Automation",
      },
      {
        property: "og:description",
        content:
          "A software engineering studio building AI, SaaS, web, mobile and automation solutions around how your business actually works.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <CTABanner />
        <Industries />
        <Process />
        <WhyUs />
        <Contact />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
