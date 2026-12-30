import type { Metadata } from "next";
import BlogList from "@/components/blog/BlogList";
import { sortedBlogPosts } from "@/lib/blog-posts";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params; const pt=locale==="pt";
 const title=pt?"Blog — Vinicius Silva Pontual":"Blog — Vinicius Silva Pontual";
 const description=pt?"Artigos técnicos sobre agentes de IA, computação criptografada e mecanismos de recebíveis. Mecanismo primeiro, exemplo calculado, limite declarado.":"Technical articles on AI agents, encrypted computation and receivables mechanisms. Mechanism first, worked example, limits stated.";
 return {title,description,alternates:{canonical:`https://viniciuspontual.zanvexis.com/${pt?"pt":"en"}/blog`,languages:{en:"https://viniciuspontual.zanvexis.com/en/blog",pt:"https://viniciuspontual.zanvexis.com/pt/blog","x-default":"https://viniciuspontual.zanvexis.com/en/blog"},types:{"application/rss+xml":`https://viniciuspontual.zanvexis.com/${pt?"pt":"en"}/blog/rss.xml`}},openGraph:{title,description,type:"website",images:[{url:"/profile.jpg",alt:"Vinicius Silva Pontual"}]},twitter:{card:"summary",title,description}};
}
export default async function BlogPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params; const pt=locale==="pt";
 return <main className="mx-auto w-full min-w-0 max-w-5xl px-4 sm:px-6 py-10">
  <header className="border-b-4 border-black pb-8">
   <nav aria-label="breadcrumb" className="font-mono text-xs sm:text-sm font-black uppercase text-neutral-600">Home <span aria-hidden>/</span> <span className="text-black">Blog</span></nav>
   <div className="mt-6 font-mono text-sm font-black uppercase tracking-widest text-neutral-600">Vinicius Silva Pontual · {sortedBlogPosts.length} {pt?"artigos":"articles"}</div>
   <h1 className="mt-3 text-5xl sm:text-7xl font-black uppercase tracking-tighter text-black">Blog</h1>
   <p className="mt-4 max-w-3xl text-lg sm:text-xl font-semibold leading-relaxed text-neutral-800">{pt?"Artigos técnicos sobre agentes de IA, computação criptografada e mecanismos de recebíveis. Cada artigo: desenho interativo do mecanismo, exemplo calculado, o que foi provado e o que não foi.":"Technical articles on AI agents, encrypted computation and receivables mechanisms. Every article: an interactive diagram of the mechanism, a worked example, what was proven and what was not."}</p>
   <div className="mt-6 flex flex-wrap gap-3 font-mono text-sm font-black uppercase">
    <a href={`/${pt?"pt":"en"}/blog/rss.xml`} className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white">RSS</a>
    <span className="border-2 border-black px-4 py-2 text-neutral-700">{pt?"Um artigo novo por dia":"One new article a day"}</span>
   </div>
  </header>
  <BlogList/>
 </main>;
}
