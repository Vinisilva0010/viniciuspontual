import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";

import Footer from "@/components/layout/Footer";
import "../globals.css";

const DESCRIPTIONS: Record<string, string> = {
  pt: "Vinicius Silva Pontual — engenheiro de agentes de IA em Rust e Solana. Sistemas verificáveis, guardrails determinísticos e infraestrutura blockchain em produção.",
  en: "Vinicius Silva Pontual — AI agent engineer working in Rust and Solana. Verifiable systems, deterministic guardrails and production blockchain infrastructure.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.en;
  const title = "Vinicius Silva Pontual | AI Agent Engineer — Rust & Solana";
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://viniciuspontual.zanvexis.com"),
    title: { default: title, template: "%s" },
    description,
    keywords: ["AI agent engineer", "Rust", "Solana", "smart contracts", "backend engineer", "Vinicius Silva Pontual", "Zanvexis"],
    authors: [{ name: "Vinicius Silva Pontual", url: "https://viniciuspontual.zanvexis.com" }],
    creator: "Vinicius Silva Pontual",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description, siteName: "Vinicius Silva Pontual", locale: locale === "pt" ? "pt_BR" : "en_US", type: "website", images: [{ url: "/profile.jpg", alt: "Vinicius Silva Pontual" }] },
    twitter: { card: "summary_large_image", title, description, creator: "@vini77pontual", images: ["/profile.jpg"] },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col antialiased bg-[var(--color-base)] text-black">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1 min-w-0 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-32 pb-12">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}