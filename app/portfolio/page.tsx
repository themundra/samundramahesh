import { Section } from "@/components/Section";
import { PortfolioFilterList } from "@/components/PortfolioFilterList";
import { PortfolioScanStrip } from "@/components/PortfolioScanStrip";
import { Button } from "@/components/Button";
import { listPortfolio } from "@/lib/portfolio";
import { createMetadata } from "@/lib/seo";
import { portfolioPage } from "@/content/portfolio";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "Portfolio",
  description: `Selected products and case studies by ${site.name} — Trackify, Falano College, Courier Direct.`,
  path: "/portfolio",
});

export default function PortfolioPage() {
  const projects = listPortfolio();

  return (
    <>
      <Section
        eyebrow={portfolioPage.eyebrow}
        headline={portfolioPage.headline}
        support={portfolioPage.support}
      />

      <div className="container-site pb-4">
        <PortfolioScanStrip projects={projects} variant="snap" />
      </div>

      <section aria-label="Project summaries" className="pb-6 md:pb-12">
        <PortfolioFilterList projects={projects} />
      </section>

      <Section
        headline="Have a product in mind?"
        support="Website, app, or a related creative brief — I will reply with a clear next step."
      >
        <Button href="/contact">Get in touch</Button>
      </Section>
    </>
  );
}
