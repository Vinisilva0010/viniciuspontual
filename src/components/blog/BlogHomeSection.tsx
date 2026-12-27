"use client";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import BlogList from "./BlogList";
export default function BlogHomeSection(){
 const pt=useLocale()==="pt";
 return <section id="blog" className="border-t-4 border-black pt-10 pb-4">
  <div className="flex items-end justify-between gap-4">
   <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">Blog</h2>
   <Link href="/blog" className="font-mono text-sm font-black uppercase underline decoration-2">{pt?"Todos os posts →":"All posts →"}</Link>
  </div>
  <div className="mt-6"><BlogList limit={3}/></div>
 </section>;
}
