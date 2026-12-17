import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const LeadConfirmation = ({ heading = false }: { heading?: boolean }) => <div role="status" className="max-w-4xl bg-success p-6 text-success-foreground sm:p-10">
  <CheckCircle2 className="mb-6 h-10 w-10" />
  <p className="eyebrow mb-5">Let's create what's next.</p>
  {heading ? <h1 className="display-md font-medium">O próximo capítulo começa aqui.</h1> : <h3 className="text-2xl font-medium">O próximo capítulo começa aqui.</h3>}
  <p className="mt-6 max-w-2xl text-lg leading-relaxed">Recebemos suas informações. Nossa equipe entrará em contato para entender melhor seus desafios e explorar novas possibilidades para o seu negócio.</p>
  <div className="mt-8 flex flex-wrap gap-4">
    <Button asChild className="min-h-12 rounded-none bg-background text-foreground hover:bg-secondary"><Link to="/projetos">Explore nossos cases <ArrowUpRight className="h-4 w-4" /></Link></Button>
    <Link to="/" className="inline-flex min-h-12 items-center underline underline-offset-4">Voltar à página inicial</Link>
  </div>
</div>;
export default LeadConfirmation;
