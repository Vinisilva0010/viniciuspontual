import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { csTopics } from "@/lib/cs-topics";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const pt = locale === "pt";
  const title = pt ? "Ciência da Computação — Vinicius Silva Pontual" : "Computer Science — Vinicius Silva Pontual";
  const description = pt
    ? "Tudo que aprendi na faculdade de Ciência da Computação, assunto por assunto: o problema real, o mecanismo desenhado, onde aparece no trabalho e o erro de quem não sabe."
    : "Everything I learned in my Computer Science degree, topic by topic: the real problem, the mechanism drawn out, where it shows up in the work, and the mistake made by whoever does not know it.";
  return { title, description, alternates: { canonical: `https://viniciuspontual.zanvexis.com/${pt ? "pt" : "en"}/ciencia-da-computacao`, languages: { en: "https://viniciuspontual.zanvexis.com/en/ciencia-da-computacao", pt: "https://viniciuspontual.zanvexis.com/pt/ciencia-da-computacao", "x-default": "https://viniciuspontual.zanvexis.com/en/ciencia-da-computacao" } }, openGraph: { title, description, type: "website" } };
}

export default async function ComputerSciencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = locale === "pt" ? "pt" : "en";
  const pt = loc === "pt";
  return (
    <main className="mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6 py-10">
      <header className="border-b-4 border-black pb-8">
        <nav aria-label="breadcrumb" className="font-mono text-xs sm:text-sm font-black uppercase text-neutral-600">
          <Link href="/" className="underline decoration-2">Home</Link> <span aria-hidden>/</span>{" "}
          <span className="text-black">{pt ? "Ciência da Computação" : "Computer Science"}</span>
        </nav>
        <h1 className="mt-6 text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[1.02] text-black">
          {pt ? "Ciência da Computação" : "Computer Science"}
        </h1>
        <p className="mt-5 max-w-3xl text-lg sm:text-xl font-semibold leading-relaxed text-neutral-800">
          {pt
            ? "Tudo que aprendi na faculdade de Ciência da Computação — sou formado em B.S. em Ciências da Computação — organizado assunto por assunto. Cada página mostra o problema real que o assunto resolve, o mecanismo num desenho interativo, a matemática por trás com exemplo concreto, onde isso aparece no trabalho de verdade e o erro que comete quem não sabe. É meu caderno de estudo aberto: quando bate a dúvida, volto aqui e leio."
            : "Everything I learned in my Computer Science degree — I hold a B.S. in Computer Science — organized topic by topic. Each page shows the real problem the topic solves, the mechanism in an interactive diagram, the math behind it with a concrete example, where it shows up in real work, and the mistake made by whoever does not know it. It is my open study notebook: when a doubt hits, I come back here and read."}
        </p>
      </header>
      <div>
        {csTopics.map((topic) => {
          const c = topic[loc];
          return (
            <Link key={topic.slug} href={`/ciencia-da-computacao/${topic.slug}`} className="block border-b-2 border-black py-6 group">
              <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.1rem)", lineHeight: 1.15 }} className="font-black tracking-tight text-black group-hover:underline underline-offset-4 decoration-4">
                {c.title}
              </h2>
              <p className="mt-2 max-w-3xl text-base sm:text-lg font-semibold leading-relaxed text-neutral-800">{c.description}</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
