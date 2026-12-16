import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { verifiedProjectResults } from "@/data/siteData";
import FadeUp from "@/components/FadeUp";

const ProofOfImpact = () => {
  if (!verifiedProjectResults.length) return null;
  return <section className="editorial-container py-20 lg:py-28" aria-labelledby="proof-title">
    <p className="eyebrow mb-8 text-primary">Proof of impact</p>
    <h2 id="proof-title" className="display-lg max-w-5xl text-balance">Estratégias que fazem sentido. Resultados que fazem a diferença.</h2>
    <div className="mt-14 grid gap-x-12 md:grid-cols-2">
      {verifiedProjectResults.map(result => <FadeUp key={`${result.slug}-${result.label}`}><div className="border-t border-border py-10"><p className="display-xl text-primary">{result.value}</p><p className="mt-6 max-w-lg text-xl leading-relaxed">{result.label}</p><Link to={`/projetos/${result.slug}`} className="text-link mt-4 text-muted-foreground">{result.client}<ArrowUpRight className="h-4 w-4" /></Link><p className="mt-3 text-xs text-muted-foreground">{result.period} · {result.comparisonBase}</p></div></FadeUp>)}
    </div>
    <Link to="/projetos" className="text-link mt-8">Conheça nossas histórias de transformação <ArrowUpRight className="h-5 w-5" /></Link>
  </section>;
};
export default ProofOfImpact;
