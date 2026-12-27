import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { blogPosts, formatBlogDate, getBlogPost } from "@/lib/blog-posts";
import InteractiveMechanism from "@/components/projects/InteractiveMechanism";
import { blogDiagramLabels, blogDiagrams } from "@/lib/blog-diagrams";
export function generateStaticParams(){return blogPosts.flatMap(p=>[{locale:"en",slug:p.slug},{locale:"pt",slug:p.slug}]);}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params; const post=getBlogPost(slug); if(!post) return {};
 const c=post[locale==="pt"?"pt":"en"];
 return {title:`${c.title} — Vinicius Silva Pontual`,description:c.description,openGraph:{title:c.title,description:c.description,type:"article",publishedTime:post.date,authors:["Vinicius Silva Pontual"]}};
}
export default async function BlogPostPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale:raw,slug}=await params; const locale=raw==="pt"?"pt":"en"; const post=getBlogPost(slug); if(!post) notFound();
 const c=post[locale]; const pt=locale==="pt"; const diagram=blogDiagrams[post.slug];
 return <main className="mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6 py-10">
  <Link href="/blog" className="font-mono text-sm font-black uppercase underline decoration-2">← Blog</Link>
  <header className="mt-8 border-b-4 border-black pb-8">
   <div className="font-mono text-xs sm:text-sm font-black uppercase tracking-widest text-neutral-600">{formatBlogDate(post.date,locale)} · {post.tags.join(" / ")}</div>
   <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tighter leading-[1.05] text-black">{c.title}</h1>
   <p className="mt-5 text-lg sm:text-2xl font-semibold leading-relaxed text-neutral-800">{c.description}</p>
   <div className="mt-6 font-mono text-sm font-black uppercase text-neutral-600">Vinicius Silva Pontual</div>
  </header>
  {diagram&&<div className="py-10"><InteractiveMechanism boxes={diagram[locale].boxes} steps={diagram[locale].steps} accent={diagram.accent} paper={diagram.paper} labels={blogDiagramLabels(pt)} /></div>}
  <article className="py-10 space-y-12">
   {c.sections.map(s=><section key={s.heading} className="space-y-5">
    <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-black">{s.heading}</h2>
    {s.paragraphs.map((p,i)=><p key={i} className="text-lg sm:text-xl leading-relaxed text-neutral-900">{p}</p>)}
    {s.code&&<pre className="overflow-x-auto border-4 border-black bg-neutral-100 p-5 font-mono text-sm sm:text-base font-bold leading-relaxed text-black">{s.code}</pre>}
   </section>)}
  </article>
  {(post.projectHref||post.repoHref)&&<footer className="border-t-4 border-black pt-8 flex flex-wrap gap-4 font-mono text-sm font-black uppercase">
   {post.projectHref&&<Link href={post.projectHref} className="border-4 border-black px-4 py-2 hover:bg-black hover:text-white">{pt?"Página do projeto →":"Project page →"}</Link>}
   {post.repoHref&&<a href={post.repoHref} target="_blank" rel="noreferrer" className="border-4 border-black px-4 py-2 hover:bg-black hover:text-white">GitHub →</a>}
  </footer>}
 </main>;
}
