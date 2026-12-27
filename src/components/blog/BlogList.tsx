"use client";
import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { blogAuthor, formatBlogDate, readingTimeMinutes, sortedBlogPosts, type BlogPost } from "@/lib/blog-posts";

function Meta({post,locale}:{post:BlogPost;locale:"en"|"pt"}){
 const pt=locale==="pt";
 return <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-black uppercase tracking-widest text-neutral-600">
  <span>{formatBlogDate(post.date,locale)}</span><span aria-hidden>·</span>
  <span>{readingTimeMinutes(post,locale)} {pt?"min de leitura":"min read"}</span><span aria-hidden>·</span>
  <span>{post[locale].category}</span>
 </div>;
}
function Tags({post}:{post:BlogPost}){
 return <div className="mt-3 flex flex-wrap gap-2">{post.tags.map(t=><span key={t} className="border-2 border-black px-2 py-0.5 font-mono text-[11px] font-black uppercase">{t}</span>)}</div>;
}
function Byline({locale}:{locale:"en"|"pt"}){
 return <div className="mt-4 flex items-center gap-3">
  <Image src={blogAuthor.avatar} alt={blogAuthor.name} width={36} height={36} className="h-9 w-9 rounded-full border-2 border-black object-cover"/>
  <div className="text-sm font-bold leading-tight text-black">{blogAuthor.name}<div className="font-semibold text-neutral-600">{blogAuthor[locale].role}</div></div>
 </div>;
}

export default function BlogList({limit}:{limit?:number}){
 const locale=useLocale()==="pt"?"pt":"en"; const pt=locale==="pt";
 const [tag,setTag]=useState<string|null>(null);
 const allTags=[...new Set(sortedBlogPosts.flatMap(p=>p.tags))];
 const filtered=tag?sortedBlogPosts.filter(p=>p.tags.includes(tag)):sortedBlogPosts;
 const posts=limit?filtered.slice(0,limit):filtered;
 const featured=!limit&&!tag?posts[0]:undefined;
 const rest=featured?posts.slice(1):posts;
 return <div>
  {!limit&&<div className="flex flex-wrap gap-2 py-6" role="group" aria-label={pt?"Filtrar por tema":"Filter by topic"}>
   <button onClick={()=>setTag(null)} className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-black uppercase ${!tag?"bg-black text-white":"hover:bg-neutral-200"}`}>{pt?"Todos":"All"}</button>
   {allTags.map(t=><button key={t} onClick={()=>setTag(tag===t?null:t)} className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-black uppercase ${tag===t?"bg-black text-white":"hover:bg-neutral-200"}`}>{t}</button>)}
  </div>}
  {featured&&(()=>{const c=featured[locale];return (
   <article className="border-4 border-black bg-neutral-50 p-6 sm:p-10">
    <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{pt?"Artigo mais recente":"Latest article"}</div>
    <div className="mt-4"><Meta post={featured} locale={locale}/></div>
    <h2 style={{fontSize:"clamp(2rem,5vw,3.2rem)",lineHeight:1.05}} className="mt-3 text-3xl sm:text-5xl font-black tracking-tighter leading-[1.05] text-black"><Link href={`/blog/${featured.slug}`} style={{fontSize:"inherit",fontWeight:"inherit",lineHeight:"inherit"}} className="hover:underline underline-offset-4 decoration-4">{c.title}</Link></h2>
    <p className="mt-4 max-w-3xl text-lg sm:text-xl font-semibold leading-relaxed text-neutral-800">{c.description}</p>
    <Tags post={featured}/><Byline locale={locale}/>
    <Link href={`/blog/${featured.slug}`} className="mt-6 inline-block border-4 border-black bg-black px-5 py-2.5 font-mono text-sm font-black uppercase text-white hover:bg-white hover:text-black">{pt?"Ler artigo →":"Read article →"}</Link>
   </article>);})()}
  <div className="border-t-4 border-black mt-2">
   {rest.map(post=>{const c=post[locale];return (
    <article key={post.slug} className="border-b-2 border-black py-7">
     <Meta post={post} locale={locale}/>
     <h3 style={{fontSize:"clamp(1.5rem,3vw,2.1rem)",lineHeight:1.15}} className="mt-2 font-black tracking-tight text-black"><Link href={`/blog/${post.slug}`} style={{fontSize:"inherit",fontWeight:"inherit",lineHeight:"inherit"}} className="hover:underline underline-offset-4 decoration-4">{c.title}</Link></h3>
     <p className="mt-2 max-w-3xl text-base sm:text-lg font-semibold leading-relaxed text-neutral-800">{c.description}</p>
     <Tags post={post}/>
     {!limit&&<Byline locale={locale}/>}
     <Link href={`/blog/${post.slug}`} className="mt-4 inline-block font-mono text-sm font-black uppercase underline decoration-2">{pt?"Ler artigo →":"Read article →"}</Link>
    </article>);})}
   {posts.length===0&&<p className="py-10 text-lg font-semibold text-neutral-700">{pt?"Nenhum artigo neste tema ainda.":"No articles on this topic yet."}</p>}
  </div>
 </div>;
}
