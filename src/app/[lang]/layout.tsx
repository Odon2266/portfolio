import { Suspense } from "react";
import en from "@/dictionaries/en.json";
import fr from "@/dictionaries/fr.json";
import type { Locale } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { FooterGrid } from "@/components/FooterGrid";

export function generateStaticParams(): { lang: Locale }[] {
  return [{ lang: "en" }, { lang: "fr" }];
}

async function LocalizedPortfolio({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === "fr" ? "fr" : "en";
  const dict = locale === "fr" ? fr : en;

  return (
    <main>
      <Navbar lang={locale} labels={dict.nav} />
      <Hero lang={locale} dict={dict.hero} />
      <TechStack title={dict.techStackTitle} />
      <Projects
        lang={locale}
        title={dict.projectsTitle}
        ctaLabel={dict.viewProject}
      />
      <FooterGrid lang={locale} dict={dict.footer} />
    </main>
  );
}

export default function PortfolioPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f7f5]" />}>
      <LocalizedPortfolio params={params} />
    </Suspense>
  );
}