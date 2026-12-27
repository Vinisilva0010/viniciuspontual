"use client";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { formatBlogDate, sortedBlogPosts } from "@/lib/blog-posts";
export default function BlogList({limit}:{limit?:number}){
 const locale=useLocale()==="pt"?"pt":"en";
 const posts=limit?sortedBlogPosts.slice(0,limit):sortedBlogPosts;
 return <div className="border-t-4 border-black">
  {posts.map(post=>{const c=post[locale];return (
   <article key={post.slug} className="border-b-2 border-black py-6">
    <div className="font-mono text-xs font-black uppercase tracking-widest text-neutral-600">{formatBlogDate(post.date,locale)} · {post.tags.join(" / ")}</div>
    <h3 style={{fontSize:"clamp(1.5rem,3vw,2rem)",lineHeight:1.15}} className="mt-2 font-black tracking-tight text-black"><Link href={`/blog/${post.slug}`} className="hover:underline underline-offset-4 decoration-4">{c.title}</Link></h3>
    <p className="mt-2 max-w-3xl text-base sm:text-lg font-semibold leading-relaxed text-neutral-800">{c.description}</p>
    <Link href={`/blog/${post.slug}`} className="mt-3 inline-block font-mono text-sm font-black uppercase underline decoration-2">{locale==="pt"?"Ler post →":"Read post →"}</Link>
   </article>);})}
 </div>;
}
