import { processSteps } from "@/data/siteData";
const ProcessSection = () => (
  <section className="border-y border-border bg-card py-20 lg:py-28">
    <div className="editorial-container">
      <div className="mb-14 grid gap-6 lg:grid-cols-12"><p className="eyebrow text-primary lg:col-span-3">02 / How we work</p><h2 className="display-md font-medium lg:col-span-9">Da estratégia à transformação.</h2></div>
      <ol className="grid gap-x-8 md:grid-cols-3 lg:grid-cols-6">{processSteps.map(step => <li key={step.step} className="border-t border-border py-8"><span className="font-sans text-sm text-primary">{step.step}</span><h3 className="mb-4 mt-8 text-xl font-medium">{step.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p></li>)}</ol>
    </div>
  </section>
);
export default ProcessSection;
