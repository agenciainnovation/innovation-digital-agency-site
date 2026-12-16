import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioCopy } from "@/data/siteData";
import { caseBriefingPath } from "@/lib/projects";
import { trackEvent } from "@/lib/tracking";

const FinalCta = ({ caseMode = false, caseOrigin }: { caseMode?: boolean; caseOrigin?: string }) => (
  <section className="bg-primary text-primary-foreground">
    <div className="editorial-container py-20 lg:py-28">
      <p className="eyebrow mb-8">Your brand could be next.</p>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 className="display-lg font-semibold lg:col-span-8">{caseMode ? portfolioCopy.ctaHeadline : "O próximo grande projeto pode ser o seu."}</h2>
        <div className="lg:col-span-4">
          <p className="mb-8 max-w-md text-lg leading-relaxed text-primary-foreground/75">
            {caseMode ? portfolioCopy.ctaDescription : "Grandes transformações começam com uma conversa. Vamos construir o próximo capítulo da sua marca?"}
          </p>
          <Link
            to={caseOrigin ? caseBriefingPath(caseOrigin) : "/briefing"}
            onClick={() => { trackEvent("click_cta", { location: "final_cta" }); if (caseOrigin) trackEvent("click_case_cta", { case: caseOrigin }); }}
            className="inline-flex min-h-14 items-center justify-between gap-8 border border-background bg-background px-6 font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            {caseMode ? "Iniciar meu projeto" : "Vamos conversar"} <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default FinalCta;
