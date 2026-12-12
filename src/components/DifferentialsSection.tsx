import { differentials } from "@/data/siteData";
const DifferentialsSection = () => (
  <section id="diferenciais" className="py-20 lg:py-28">
    <div className="editorial-container">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6"><p className="eyebrow mb-8 text-primary">A connected perspective</p><h2 className="display-md max-w-xl font-medium">Não pensamos em serviços isolados. Pensamos no seu negócio como um todo.</h2></div>
        <div className="grid gap-x-8 md:grid-cols-2 lg:col-span-6">{differentials.map((item, index) => <div key={item.title} className="border-t border-border py-7"><span className="text-xs text-primary">0{index + 1}</span><h3 className="mb-3 mt-4 text-xl font-medium">{item.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p></div>)}</div>
      </div>
    </div>
  </section>
);
export default DifferentialsSection;
