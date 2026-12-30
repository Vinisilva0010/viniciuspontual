import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { alternatesFor } from "@/lib/seo";
import { projectSeo, projectSeoSlugs } from "@/lib/project-seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const pt = locale === "pt";
  const title = pt ? "Projetos — Vinicius Silva Pontual" : "Projects — Vinicius Silva Pontual";
  const description = pt
    ? "Todos os projetos: agentes de IA com guardrails, Rust, Solana, RWA e sistemas em produção, cada um com mecanismo, prova e limites honestos."
    : "All projects: AI agents with guardrails, Rust, Solana, RWA and production systems, each with mechanism, proof and honest limits.";
  const alternates = alternatesFor("/projetos", locale);
  return { title, description, alternates, openGraph: { title, description, url: alternates.canonical, type: "website" } };
}

export default async function ProjectsIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = locale === "pt" ? "pt" : "en";
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 space-y-10">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
          {loc === "pt" ? "Projetos" : "Projects"}
        </h1>
        <p className="text-base sm:text-lg font-semibold leading-relaxed">
          {loc === "pt"
            ? "Cada projeto com o mecanismo desenhado, o que é real e o que ainda não está provado."
            : "Each project with the mechanism drawn, what is real and what is not proven yet."}
        </p>
      </header>
      <ul className="divide-y-2 divide-black border-y-4 border-black">
        {projectSeoSlugs.map((slug) => (
          <li key={slug}>
            <Link href={`/projetos/${slug}`} className="block py-5 group">
              <span className="block text-xl sm:text-2xl font-black leading-tight group-hover:underline underline-offset-4 decoration-4">
                {projectSeo[slug][loc].title}
              </span>
              <span className="block mt-1 font-semibold leading-relaxed opacity-80">
                {projectSeo[slug][loc].description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
