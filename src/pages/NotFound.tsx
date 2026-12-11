import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageMeta from "@/components/PageMeta";

const NotFound = () => (
  <section className="editorial-container flex min-h-[70vh] flex-col justify-center py-20">
    <PageMeta title="Página não encontrada" description="A página que você procurou não está disponível." path="/404" noindex />
    <p className="eyebrow mb-6 text-primary">Error / 404</p>
    <h1 className="display-lg max-w-4xl font-semibold">Essa página foi além.<br />E não deixou endereço.</h1>
    <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">O link pode ter mudado ou o conteúdo ainda não está publicado. Volte ao início para continuar explorando.</p>
    <Link to="/" className="text-link mt-10 self-start"><ArrowLeft className="h-5 w-5" /> Voltar à página inicial</Link>
  </section>
);

export default NotFound;
