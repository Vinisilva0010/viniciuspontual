import { blogAuthor, sortedBlogPosts } from "@/lib/blog-posts";
export function generateStaticParams(){return [{locale:"en"},{locale:"pt"}];}
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
export async function GET(_req:Request,{params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw==="pt"?"pt":"en"; const pt=locale==="pt";
 const base="https://viniciuspontual.zanvexis.com";
 const items=sortedBlogPosts.map(p=>{const c=p[locale];const url=`${base}/${locale}/blog/${p.slug}`;return `    <item>
      <title>${esc(c.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(c.description)}</description>
      <category>${esc(c.category)}</category>
      ${p.tags.map(t=>`<category>${esc(t)}</category>`).join("\n      ")}
      <author>${esc(blogAuthor.name)}</author>
      <pubDate>${new Date(p.date+"T12:00:00Z").toUTCString()}</pubDate>
    </item>`;}).join("\n");
 const xml=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog — Vinicius Silva Pontual</title>
    <link>${base}/${locale}/blog</link>
    <atom:link href="${base}/${locale}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${pt?"Artigos técnicos sobre agentes de IA, computação criptografada e mecanismos de recebíveis.":"Technical articles on AI agents, encrypted computation and receivables mechanisms."}</description>
    <language>${pt?"pt-BR":"en"}</language>
${items}
  </channel>
</rss>`;
 return new Response(xml,{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
