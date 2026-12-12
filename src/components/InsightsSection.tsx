import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "@/data/siteData";
const InsightsSection = () => (
  <section className="bg-light-section py-20 text-light-foreground lg:py-28"><div className="editorial-container"><div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow mb-6">04 / Thinking forward</p><h2 className="display-md max-w-3xl font-medium">Ideias para quem pensa além.</h2></div><Link to="/insights" className="inline-flex min-h-11 items-center gap-2 font-semibold">Todos os Insights <ArrowUpRight className="h-5 w-5" /></Link></div><div className="grid gap-8 md:grid-cols-3">{articles.slice(0,3).map((article,index) => <Link to={`/insights/${article.slug}`} key={article.slug} className="group border-t border-light-foreground/30 pt-6"><div className="mb-8 flex items-center justify-between text-xs"><span className="uppercase">{article.category}</span><span className="text-light-foreground/50">0{index+1}</span></div><h3 className="text-2xl font-medium leading-tight group-hover:underline">{article.title}</h3><p className="mt-5 text-sm leading-relaxed text-light-foreground/65">{article.excerpt}</p><ArrowUpRight className="mt-6 h-5 w-5" /></Link>)}</div></div></section>
);
export default InsightsSection;
