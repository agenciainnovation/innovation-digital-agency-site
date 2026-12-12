import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Share2 } from "lucide-react";
import { articles } from "@/data/siteData";
import { Button } from "@/components/ui/button";
import PageMeta from "@/components/PageMeta";
import FinalCta from "@/components/FinalCta";
import NotFound from "@/pages/NotFound";
import { useState } from "react";
const InsightDetail = () => {
  const {slug}=useParams(); const article=articles.find(item=>item.slug===slug); const [copied,setCopied]=useState(false);
  if(!article) return <NotFound />;
  const words=article.blocks.flatMap(block=>[block.heading,...block.paragraphs,...(block.bullets??[])]).join(" ").split(/\s+/).length;
  const share = async () => { try { if(navigator.share) await navigator.share({title:article.title,url:window.location.href}); else {await navigator.clipboard.writeText(window.location.href); setCopied(true);} } catch {setCopied(false);} };
  return <><PageMeta title={article.title} description={article.excerpt} path={`/insights/${slug}`} type="article" publishedAt={article.publishedAt} /><article className="editorial-container py-16 lg:py-24"><Link to="/insights" className="text-link mb-10 text-sm"><ArrowLeft className="h-4 w-4" /> Todos os Insights</Link><p className="eyebrow mb-8 text-primary">{article.category}</p><h1 className="display-md max-w-5xl font-medium">{article.title}</h1><p className="mt-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">{article.excerpt}</p><div className="mb-14 mt-8 flex flex-wrap items-center gap-6 border-b border-border pb-8 text-sm text-muted-foreground"><span>{article.author}</span><time dateTime={article.publishedAt}>{new Date(`${article.publishedAt}T12:00:00`).toLocaleDateString("pt-BR")}</time><span>{Math.max(1,Math.ceil(words/200))} min de leitura</span><Button onClick={share} variant="ghost" className="min-h-11 rounded-none"><Share2 className="h-4 w-4" />{copied?"Link copiado":"Compartilhar"}</Button></div><div className="mx-auto max-w-3xl space-y-12">{article.blocks.map(block=><section key={block.heading}><h2 className="mb-6 text-2xl font-medium">{block.heading}</h2><div className="space-y-5 text-lg leading-relaxed text-muted-foreground">{block.paragraphs.map(p=><p key={p}>{p}</p>)}{block.bullets&&<ul className="list-disc space-y-4 pl-6">{block.bullets.map(item=><li key={item}>{item}</li>)}</ul>}</div></section>)}</div><aside className="mt-20 border-t border-border pt-10"><h2 className="mb-8 text-2xl">Outras perspectivas</h2><div className="grid gap-8 md:grid-cols-3">{articles.filter(item=>item.slug!==slug).map(item=><Link key={item.slug} to={`/insights/${item.slug}`} className="text-lg hover:text-primary">{item.title}</Link>)}</div></aside></article><FinalCta /></>;
};
export default InsightDetail;
