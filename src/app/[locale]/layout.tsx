import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";

import Footer from "@/components/layout/Footer";
import "../globals.css";

const DESCRIPTIONS: Record<string, string> = {
  pt: "Engenharia de software focada em sistemas de alta performance, blockchain e arquiteturas seguras.",
  en: "Software engineering focused on high-performance systems, blockchain and secure architectures.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://viniciuspontual.zanvexis.com"),
    title: "Vinicius Silva Pontual | AI Agent Engineer",
    description: DESCRIPTIONS[locale] ?? DESCRIPTIONS.en,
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