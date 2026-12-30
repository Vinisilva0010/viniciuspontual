import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const pt = locale === "pt";
  const title = pt ? "Contato — Vinicius Silva Pontual" : "Contact — Vinicius Silva Pontual";
  const description = pt
    ? "Fale com Vinicius Silva Pontual sobre agentes de IA, Rust, Solana e sistemas backend em produção."
    : "Contact Vinicius Silva Pontual about AI agents, Rust, Solana and production backend systems.";
  return { title, description, alternates: alternatesFor("/contato", locale), openGraph: { title, description, url: alternatesFor("/contato", locale).canonical, type: "website", images: [{ url: "/profile.jpg", alt: "Vinicius Silva Pontual" }] } };
}
export default function ContactLayout({ children }: { children: React.ReactNode }) { return children; }
