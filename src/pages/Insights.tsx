import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { articles } from "@/data/siteData";
import { Button } from "@/components/ui/button";
import PageMeta from "@/components/PageMeta";
import FinalCta from "@/components/FinalCta";
const Insights = () => {
  const [query,setQuery] = useState(""); const [category,setCategory] = useState("Todos");
  const categories = ["Todos", ...new Set(articles.map(article => article.category))];
  const filtered = articles.filter(article => (category === "Todos" || article.category === category) && `${article.title} ${article.excerpt}`.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")));
  return <><PageMeta title="Insights" description="Ideias e perspectivas sobre branding, marketing, growth e tecnologia para quem pensa além." path="/insights" /><section className="editorial-container py-16 lg:py-24"><p className="eyebrow mb-8 text-primary">Innovation / Thinking forward</p><h1 className="display-lg max-w-4xl font-medium">Ideias para quem<br /><span className="text-primary">pensa além.</span></h1><div className="mt-12 flex flex-col justify-between gap-6 lg:flex-row"><div className="flex flex-wrap gap-2">{categories.map(item => <Button key={item} variant={item===category ? "default" : "outline"} onClick={() => setCategory(item)} className="min-h-11 rounded-none">{item}</Button>)}</div><label className="flex min-h-12 items-center gap-3 border-b border-border"><Search className="h-4 w-4 text-muted-foreground" /><span className="sr-only">Buscar artigos</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar ideias" className="w-full bg-transparent py-3 outline-none" /></label></div><div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">{filtered.map(article => <article key={article.slug} className="border-t border-border pt-6"><span className="eyebrow text-primary">{article.category}</span><Link to={`/insights/${article.slug}`}><h2 className="mb-5 mt-8 text-3xl font-medium leading-tight hover:underline">{article.title}</h2><p className="max-w-xl leading-relaxed text-muted-foreground">{article.excerpt}</p><span className="text-link mt-6">Ler artigo <ArrowUpRight className="h-5 w-5" /></span></Link></article>)}</div>{filtered.length===0 && <p role="status" className="py-16 text-muted-foreground">Nenhum artigo encontrado. Experimente outra busca.</p>}</section><FinalCta /></>;
};
export default Insights;
