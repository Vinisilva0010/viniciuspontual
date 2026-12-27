import { Link } from "@/i18n/routing";
import InteractiveMechanism from "./InteractiveMechanism";
import { labelsFor, projects, type Locale } from "./projectData";

export default function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const p = projects[slug][locale];
  const l = labelsFor(locale);
  return (
    <article className="space-y-10 pb-20">
      <header className="border-b-4 border-black pb-8 space-y-5">
        <Link href="/" className="font-mono text-sm font-black uppercase underline decoration-2">← {l.back}</Link>
        <p className="font-mono text-xs sm:text-sm font-black uppercase tracking-[.2em] pt-4" style={{ color: p.accent }}>{p.kicker}</p>
        <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">{p.title}</h1>
        <p className="text-xl sm:text-2xl font-extrabold leading-snug max-w-4xl">{p.tagline}</p>
        <p className="text-base sm:text-lg font-semibold leading-relaxed max-w-4xl">{p.plain}</p>
        <div className="flex flex-wrap gap-3 items-center">
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="border-2 border-black bg-black px-5 py-3 font-black uppercase text-sm shadow-[5px_5px_0_rgba(0,0,0,.3)]" style={{ color: "#fff" }}>{l.repo} ↗</a>
          <span className="font-mono text-xs font-bold uppercase border-2 border-black px-3 py-2 bg-white">{p.material}</span>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black uppercase">{l.mechanism}</h2>
        <InteractiveMechanism boxes={p.boxes} steps={p.steps} accent={p.accent} paper={p.paper} labels={l} />
        <p className="text-2xl sm:text-4xl font-black leading-tight border-l-8 pl-5 py-2" style={{ borderColor: p.accent }}>{p.payoff}</p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="border-4 border-black bg-white p-6 shadow-[6px_6px_0_#000]">
          <h2 className="text-xl sm:text-2xl font-black uppercase mb-4" style={{ color: p.accent }}>{l.real}</h2>
          <ul className="space-y-3">
            {p.real.map((x) => <li key={x} className="font-semibold leading-relaxed border-b border-neutral-300 pb-3 last:border-0">✓ {x}</li>)}
          </ul>
        </div>
        <div className="border-4 border-black p-6 shadow-[6px_6px_0_#000]" style={{ background: p.paper }}>
          <h2 className="text-xl sm:text-2xl font-black uppercase mb-4">{l.limits}</h2>
          <ul className="space-y-3">
            {p.limits.map((x) => <li key={x} className="font-semibold leading-relaxed border-b border-neutral-400 pb-3 last:border-0">— {x}</li>)}
          </ul>
        </div>
      </section>

      <section className="border-4 border-black bg-black p-6 sm:p-8">
        <p className="font-mono text-xs font-black uppercase tracking-[.25em]" style={{ color: "#fff" }}>{l.proofNext}</p>
        <p className="text-xl sm:text-2xl font-extrabold leading-snug mt-3" style={{ color: "#fff" }}>{p.next}</p>
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 font-black uppercase underline decoration-2" style={{ color: "#fff" }}>{p.repo.replace("https://", "")} ↗</a>
      </section>
    </article>
  );
}

export async function projectPageProps(slug: string, params: Promise<{ locale: string }>) {
  const { locale } = await params;
  return { slug, locale: (locale === "pt" ? "pt" : "en") as Locale };
}
