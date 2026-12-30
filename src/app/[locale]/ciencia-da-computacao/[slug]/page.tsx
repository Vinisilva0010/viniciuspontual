import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import InteractiveMechanism from "@/components/projects/InteractiveMechanism";
import { blogDiagramLabels } from "@/lib/blog-diagrams";
import { csTopics, getCsTopic } from "@/lib/cs-topics";

export function generateStaticParams() {
  return csTopics.flatMap((t) => [{ locale: "en", slug: t.slug }, { locale: "pt", slug: t.slug }]);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const topic = getCsTopic(slug);
  if (!topic) return {};
  const loc = locale === "pt" ? "pt" : "en";
  const c = topic[loc];
  const url = `https://viniciuspontual.zanvexis.com/${loc}/ciencia-da-computacao/${topic.slug}`;
  return {
    title: `${c.title} — ${loc === "pt" ? "Ciência da Computação" : "Computer Science"} — Vinicius Silva Pontual`,
    description: c.description,
    alternates: { canonical: url, languages: { en: `https://viniciuspontual.zanvexis.com/en/ciencia-da-computacao/${topic.slug}`, pt: `https://viniciuspontual.zanvexis.com/pt/ciencia-da-computacao/${topic.slug}`, "x-default": `https://viniciuspontual.zanvexis.com/en/ciencia-da-computacao/${topic.slug}` } },
    openGraph: { title: c.title, description: c.description, url, type: "article", images: [{ url: "/profile.jpg", alt: "Vinicius Silva Pontual" }] }, twitter: { card: "summary_large_image", title: c.title, description: c.description, images: ["/profile.jpg"] },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", lineHeight: 1.1 }} className="font-black tracking-tight text-black">{title}</h2>
      {children}
    </section>
  );
}

export default async function ComputerScienceTopicPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const loc = raw === "pt" ? "pt" : "en";
  const pt = loc === "pt";
  const topic = getCsTopic(slug);
  if (!topic) notFound();
  const c = topic[loc];
  const idx = csTopics.findIndex((t) => t.slug === topic.slug);
  const prev = idx > 0 ? csTopics[idx - 1] : undefined;
  const next = idx < csTopics.length - 1 ? csTopics[idx + 1] : undefined;
  const labels = pt
    ? { problem: "O problema real", mechanism: "O mecanismo, desenhado", math: "A matemática por trás", work: "Onde aparece no trabalho", mistake: "O erro de quem não sabe", back: "Todos os assuntos", prev: "Assunto anterior", next: "Próximo assunto" }
    : { problem: "The real problem", mechanism: "The mechanism, drawn out", math: "The math behind it", work: "Where it shows up in the work", mistake: "The mistake of whoever does not know it", back: "All topics", prev: "Previous topic", next: "Next topic" };

  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.description, inLanguage: pt ? "pt-BR" : "en", mainEntityOfPage: `https://viniciuspontual.zanvexis.com/${loc}/ciencia-da-computacao/${topic.slug}`, author: { "@type": "Person", name: "Vinicius Silva Pontual", url: "https://viniciuspontual.zanvexis.com", sameAs: ["https://www.linkedin.com/in/vinicius-pontual-dev", "https://github.com/Vinisilva0010", "https://x.com/vini77pontual"] } };
  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-4 sm:px-6 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="breadcrumb" className="font-mono text-xs sm:text-sm font-black uppercase text-neutral-600">
        <Link href="/" className="underline decoration-2">Home</Link> <span aria-hidden>/</span>{" "}
        <Link href="/ciencia-da-computacao" className="underline decoration-2">{pt ? "Ciência da Computação" : "Computer Science"}</Link> <span aria-hidden>/</span>{" "}
        <span className="text-black">{c.title}</span>
      </nav>
      <header className="mt-8 max-w-4xl">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[1.05] text-black">{c.title}</h1>
        <p className="mt-5 text-lg sm:text-2xl font-semibold leading-relaxed text-neutral-800">{c.description}</p>
      </header>

      <article className="mt-12 max-w-3xl space-y-14">
        <Section title={labels.problem}>
          {c.problem.map((p, i) => <p key={i} className="text-lg sm:text-xl leading-relaxed text-neutral-900">{p}</p>)}
        </Section>

        <section className="space-y-5">
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", lineHeight: 1.1 }} className="font-black tracking-tight text-black">{labels.mechanism}</h2>
          <figure>
            <InteractiveMechanism
              boxes={c.boxes.map(([label, sub]) => ({ label, sub }))}
              steps={c.steps.map(([state, title, body, evidence], i) => ({ state, title, body, evidence, active: i }))}
              accent={topic.accent}
              paper={topic.paper}
              labels={blogDiagramLabels(pt)}
            />
          </figure>
        </section>

        <Section title={labels.math}>
          {c.mechanism.map((p, i) => <p key={i} className="text-lg sm:text-xl leading-relaxed text-neutral-900">{p}</p>)}
        </Section>

        <Section title={labels.work}>
          <p className="text-lg sm:text-xl leading-relaxed text-neutral-900">{c.work}</p>
        </Section>

        <section className="border-4 border-black bg-yellow-100 p-6 sm:p-8 space-y-4">
          <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.1rem)", lineHeight: 1.15 }} className="font-black tracking-tight text-black">{labels.mistake}</h2>
          <p className="text-lg sm:text-xl font-semibold leading-relaxed text-black">{c.mistake}</p>
        </section>
      </article>

      <nav className="mt-16 grid gap-4 border-t-4 border-black pt-8 sm:grid-cols-2" aria-label={labels.back}>
        {prev ? (
          <Link href={`/ciencia-da-computacao/${prev.slug}`} className="border-2 border-black p-5 hover:bg-neutral-100">
            <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">← {labels.prev}</div>
            <div className="mt-2 text-xl font-black tracking-tight text-black">{prev[loc].title}</div>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/ciencia-da-computacao/${next.slug}`} className="border-2 border-black p-5 text-right hover:bg-neutral-100">
            <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{labels.next} →</div>
            <div className="mt-2 text-xl font-black tracking-tight text-black">{next[loc].title}</div>
          </Link>
        )}
      </nav>
      <div className="mt-8">
        <Link href="/ciencia-da-computacao" className="font-mono text-sm font-black uppercase underline decoration-2">{labels.back} →</Link>
      </div>
    </main>
  );
}
