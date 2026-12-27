import type { Metadata } from "next";
import BlogList from "@/components/blog/BlogList";
export const metadata:Metadata={title:"Blog — Vinicius Silva Pontual",description:"Technical notes on AI agent harnesses, encrypted computation and receivables mechanisms. Mechanism first, honest limits."};
export default async function BlogPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params; const pt=locale==="pt";
 return <main className="mx-auto w-full min-w-0 max-w-5xl px-4 sm:px-6 py-10">
  <header className="border-b-4 border-black pb-8">
   <div className="font-mono text-sm font-black uppercase tracking-widest text-neutral-600">Vinicius Silva Pontual</div>
   <h1 className="mt-3 text-5xl sm:text-7xl font-black uppercase tracking-tighter text-black">Blog</h1>
   <p className="mt-4 max-w-3xl text-lg sm:text-xl font-semibold leading-relaxed text-neutral-800">{pt?"Notas técnicas sobre agentes de IA, computação criptografada e mecanismos de recebíveis. Mecanismo primeiro, limite declarado.":"Technical notes on AI agents, encrypted computation and receivables mechanisms. Mechanism first, limits stated."}</p>
  </header>
  <BlogList/>
 </main>;
}
