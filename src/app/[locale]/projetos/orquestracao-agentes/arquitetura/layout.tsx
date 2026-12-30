import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projectMetadata } from "@/lib/project-seo";

// page.tsx is a client component and cannot export metadata; this server
// layout carries the per-locale title/description/canonical/hreflang.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return projectMetadata("orquestracao-agentes/arquitetura", locale);
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
