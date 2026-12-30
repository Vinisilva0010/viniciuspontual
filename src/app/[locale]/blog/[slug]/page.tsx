import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { blogAuthor, blogPosts, formatBlogDate, getBlogPost, readingTimeMinutes, sectionId, sortedBlogPosts } from "@/lib/blog-posts";
import InteractiveMechanism from "@/components/projects/InteractiveMechanism";
import ShareButtons from "@/components/blog/ShareButtons";
import { blogDiagramLabels, blogDiagrams } from "@/lib/blog-diagrams";

export function generateStaticParams(){return blogPosts.flatMap(p=>[{locale:"en",slug:p.slug},{locale:"pt",slug:p.slug}]);}

export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params; const post=getBlogPost(slug); if(!post) return {};
 const loc=locale==="pt"?"pt":"en"; const c=post[loc];
 const url=`https://viniciuspontual.zanvexis.com/${loc}/blog/${post.slug}`;
 return {
  title:`${c.title} — Vinicius Silva Pontual`,
  description:c.description,
  keywords:post.tags,
  authors:[{name:blogAuthor.name,url:`https://viniciuspontual.zanvexis.com/${loc}`}],
  alternates:{canonical:url,languages:{en:`https://viniciuspontual.zanvexis.com/en/blog/${post.slug}`,pt:`https://viniciuspontual.zanvexis.com/pt/blog/${post.slug}`,"x-default":`https://viniciuspontual.zanvexis.com/en/blog/${post.slug}`}},
  openGraph:{title:c.title,description:c.description,url,type:"article",publishedTime:post.date,modifiedTime:post.updated??post.date,authors:[blogAuthor.name],tags:post.tags,section:c.category,images:[{url:"/profile.jpg",alt:blogAuthor.name}]},
  twitter:{card:"summary",title:c.title,description:c.description,images:["/profile.jpg"]},
 };
}

export default async function BlogPostPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale:raw,slug}=await params; const locale=raw==="pt"?"pt":"en"; const pt=locale==="pt";
 const post=getBlogPost(slug); if(!post) notFound();
 const c=post[locale]; const diagram=blogDiagrams[post.slug];
 const idx=sortedBlogPosts.findIndex(p=>p.slug===post.slug);
 const newer=idx>0?sortedBlogPosts[idx-1]:undefined;
 const older=idx<sortedBlogPosts.length-1?sortedBlogPosts[idx+1]:undefined;
 const related=post.related.map(getBlogPost).filter(Boolean);
 const jsonLd={"@context":"https://schema.org","@type":"BlogPosting",headline:c.title,description:c.description,datePublished:post.date,dateModified:post.updated??post.date,author:{"@type":"Person",name:blogAuthor.name,url:"https://viniciuspontual.zanvexis.com",sameAs:["https://www.linkedin.com/in/vinicius-pontual-dev","https://github.com/Vinisilva0010","https://x.com/vini77pontual"]},image:"https://viniciuspontual.zanvexis.com/profile.jpg",publisher:{"@type":"Person",name:blogAuthor.name},keywords:post.tags.join(", "),articleSection:c.category,inLanguage:pt?"pt-BR":"en",mainEntityOfPage:`https://viniciuspontual.zanvexis.com/${locale}/blog/${post.slug}`};

 return <main className="mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6 py-10">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
  <nav aria-label="breadcrumb" className="font-mono text-xs sm:text-sm font-black uppercase text-neutral-600">
   <Link href="/" className="underline decoration-2">Home</Link> <span aria-hidden>/</span>{" "}
   <Link href="/blog" className="underline decoration-2">Blog</Link> <span aria-hidden>/</span>{" "}
   <span className="text-black">{c.category}</span>
  </nav>

  <header className="mt-8 max-w-4xl">
   <div className="font-mono text-xs sm:text-sm font-black uppercase tracking-widest text-neutral-600">{c.category}</div>
   <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tighter leading-[1.05] text-black">{c.title}</h1>
   <p className="mt-5 text-lg sm:text-2xl font-semibold leading-relaxed text-neutral-800">{c.description}</p>
   <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 border-y-2 border-black py-5">
    <div className="flex items-center gap-3">
     <Image src={blogAuthor.avatar} alt={blogAuthor.name} width={48} height={48} className="h-12 w-12 rounded-full border-2 border-black object-cover"/>
     <div className="leading-tight">
      <div className="font-black text-black">{blogAuthor.name}</div>
      <div className="text-sm font-semibold text-neutral-600">{blogAuthor[locale].role}</div>
     </div>
    </div>
    <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">
     <div>{pt?"Publicado em":"Published"} {formatBlogDate(post.date,locale)}</div>
     {post.updated&&post.updated!==post.date&&<div>{pt?"Atualizado em":"Updated"} {formatBlogDate(post.updated,locale)}</div>}
     <div>{readingTimeMinutes(post,locale)} {pt?"min de leitura":"min read"}</div>
    </div>
    <div className="ms-auto"><ShareButtons title={c.title} pt={pt}/></div>
   </div>
   <div className="mt-5 flex flex-wrap gap-2">
    {post.tags.map(t=><Link key={t} href="/blog" className="border-2 border-black px-2.5 py-1 font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white">{t}</Link>)}
   </div>
  </header>

  {diagram&&<figure className="mt-10">
   <InteractiveMechanism boxes={diagram[locale].boxes} steps={diagram[locale].steps} accent={diagram.accent} paper={diagram.paper} labels={blogDiagramLabels(pt)}/>
   <figcaption className="mt-3 max-w-4xl text-sm sm:text-base font-semibold leading-relaxed text-neutral-700">{c.figureCaption}</figcaption>
  </figure>}

  <aside className="mt-10 max-w-4xl border-4 border-black bg-neutral-50 p-6 sm:p-8" aria-label={pt?"Pontos principais":"Key takeaways"}>
   <h2 style={{fontSize:"0.9rem"}} className="font-mono text-sm font-black uppercase tracking-widest text-black">{pt?"Pontos principais":"Key takeaways"}</h2>
   <ul className="mt-4 space-y-3">
    {c.keyTakeaways.map((k,i)=><li key={i} className="flex gap-3 text-base sm:text-lg font-semibold leading-relaxed text-neutral-900"><span aria-hidden className="font-black">—</span><span>{k}</span></li>)}
   </ul>
  </aside>

  <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
   <article className="min-w-0 max-w-3xl space-y-14">
    {c.sections.map(s=><section key={s.heading} id={sectionId(s.heading)} className="scroll-mt-28 space-y-5">
     <h2 style={{fontSize:"clamp(1.8rem,4vw,2.6rem)",lineHeight:1.1}} className="text-2xl sm:text-4xl font-black tracking-tight text-black">{s.heading}</h2>
     {s.subheading&&<h3 style={{fontSize:"clamp(1.3rem,3vw,1.7rem)"}} className="text-xl sm:text-2xl font-black tracking-tight text-neutral-800">{s.subheading}</h3>}
     {s.paragraphs.map((p,i)=><p key={i} className="text-lg sm:text-xl leading-relaxed text-neutral-900">{p}</p>)}
     {s.bullets&&<ul className="space-y-3 border-l-4 border-black pl-5">{s.bullets.map((b,i)=><li key={i} className="text-base sm:text-lg font-semibold leading-relaxed text-neutral-900">{b}</li>)}</ul>}
     {s.code&&<figure>
      {s.codeTitle&&<figcaption className="border-4 border-b-0 border-black bg-black px-5 py-2 font-mono text-xs font-black uppercase tracking-widest text-white">{s.codeTitle}</figcaption>}
      <pre className="overflow-x-auto border-4 border-black bg-neutral-100 p-5 font-mono text-sm sm:text-base font-bold leading-relaxed text-black">{s.code}</pre>
     </figure>}
     {s.callout&&<aside className="border-4 border-black bg-yellow-100 p-5 sm:p-6 text-lg sm:text-xl font-black leading-relaxed text-black">{s.callout}</aside>}
    </section>)}

    <section className="border-t-4 border-black pt-8" aria-label={pt?"Referências":"References"}>
     <h2 style={{fontSize:"clamp(1.6rem,3vw,2.2rem)"}} className="text-2xl sm:text-3xl font-black tracking-tight text-black">{pt?"Referências":"References"}</h2>
     <ul className="mt-4 space-y-2">
      {c.references.map(r=><li key={r.href+r.label} className="text-base sm:text-lg font-semibold">
       {r.href.startsWith("http")
        ?<a href={r.href} target="_blank" rel="noreferrer" className="underline decoration-2 underline-offset-4 hover:bg-black hover:text-white">{r.label} ↗</a>
        :<a href={r.href} className="underline decoration-2 underline-offset-4 hover:bg-black hover:text-white">{r.label} →</a>}
      </li>)}
      {post.projectHref&&<li className="text-base sm:text-lg font-semibold"><Link href={post.projectHref} className="underline decoration-2 underline-offset-4 hover:bg-black hover:text-white">{pt?"Página do projeto com o desenho interativo":"Project page with the interactive diagram"} →</Link></li>}
      {post.repoHref&&<li className="text-base sm:text-lg font-semibold"><a href={post.repoHref} target="_blank" rel="noreferrer" className="underline decoration-2 underline-offset-4 hover:bg-black hover:text-white">GitHub ↗</a></li>}
     </ul>
     <div className="mt-8"><ShareButtons title={c.title} pt={pt}/></div>
    </section>

    <footer className="border-4 border-black p-6 sm:p-8">
     <div className="flex flex-wrap items-start gap-5">
      <Image src={blogAuthor.avatar} alt={blogAuthor.name} width={72} height={72} className="h-[72px] w-[72px] rounded-full border-2 border-black object-cover"/>
      <div className="min-w-0 flex-1">
       <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{pt?"Escrito por":"Written by"}</div>
       <div className="mt-1 text-2xl font-black tracking-tight text-black">{blogAuthor.name}</div>
       <div className="font-semibold text-neutral-600">{blogAuthor[locale].role}</div>
       <p className="mt-3 max-w-2xl text-base sm:text-lg font-semibold leading-relaxed text-neutral-800">{blogAuthor[locale].bio}</p>
       <Link href="/blog" className="mt-4 inline-block font-mono text-sm font-black uppercase underline decoration-2">{pt?"Todos os artigos →":"All articles →"}</Link>
      </div>
     </div>
    </footer>
   </article>

   <aside className="hidden lg:block">
    <nav className="sticky top-28 border-2 border-black p-5" aria-label={pt?"Neste artigo":"In this article"}>
     <h2 style={{fontSize:"0.75rem"}} className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{pt?"Neste artigo":"In this article"}</h2>
     <ol className="mt-4 space-y-2.5">
      {c.sections.map((s,i)=><li key={s.heading}><a href={`#${sectionId(s.heading)}`} className="text-sm font-bold leading-snug text-neutral-800 underline-offset-4 hover:underline"><span className="font-mono text-neutral-500">{String(i+1).padStart(2,"0")}</span> {s.heading}</a></li>)}
     </ol>
     <div className="mt-6 border-t-2 border-black pt-4 font-mono text-xs font-black uppercase text-neutral-600">
      {readingTimeMinutes(post,locale)} {pt?"min de leitura":"min read"}<br/>{formatBlogDate(post.date,locale)}
     </div>
    </nav>
   </aside>
  </div>

  <nav className="mt-16 grid gap-4 border-t-4 border-black pt-8 sm:grid-cols-2" aria-label={pt?"Artigos anterior e próximo":"Previous and next articles"}>
   {older?<Link href={`/blog/${older.slug}`} className="border-2 border-black p-5 hover:bg-neutral-100">
     <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">← {pt?"Artigo anterior":"Previous article"}</div>
     <div className="mt-2 text-xl font-black tracking-tight text-black">{older[locale].title}</div>
     <div className="mt-1 font-mono text-xs font-black uppercase text-neutral-600">{formatBlogDate(older.date,locale)} · {readingTimeMinutes(older,locale)} min</div>
    </Link>:<span/>}
   {newer&&<Link href={`/blog/${newer.slug}`} className="border-2 border-black p-5 text-right hover:bg-neutral-100">
     <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{pt?"Próximo artigo":"Next article"} →</div>
     <div className="mt-2 text-xl font-black tracking-tight text-black">{newer[locale].title}</div>
     <div className="mt-1 font-mono text-xs font-black uppercase text-neutral-600">{formatBlogDate(newer.date,locale)} · {readingTimeMinutes(newer,locale)} min</div>
    </Link>}
  </nav>

  {related.length>0&&<section className="mt-14" aria-label={pt?"Artigos relacionados":"Related articles"}>
   <h2 style={{fontSize:"clamp(1.6rem,3vw,2.2rem)"}} className="text-2xl sm:text-3xl font-black tracking-tight text-black">{pt?"Artigos relacionados":"Related articles"}</h2>
   <div className="mt-5 grid gap-4 sm:grid-cols-2">
    {related.map(r=>r&&<article key={r.slug} className="border-2 border-black p-5">
      <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{formatBlogDate(r.date,locale)} · {readingTimeMinutes(r,locale)} {pt?"min":"min read"} · {r[locale].category}</div>
      <h3 style={{fontSize:"clamp(1.3rem,2.5vw,1.7rem)",lineHeight:1.15}} className="mt-2 text-xl sm:text-2xl font-black tracking-tight text-black"><Link href={`/blog/${r.slug}`} style={{fontSize:"inherit",fontWeight:"inherit",lineHeight:"inherit"}} className="hover:underline underline-offset-4 decoration-4">{r[locale].title}</Link></h3>
      <p className="mt-2 font-semibold leading-relaxed text-neutral-800">{r[locale].description}</p>
      <Link href={`/blog/${r.slug}`} className="mt-4 inline-block font-mono text-sm font-black uppercase underline decoration-2">{pt?"Ler artigo →":"Read article →"}</Link>
     </article>)}
   </div>
  </section>}
 </main>;
}
