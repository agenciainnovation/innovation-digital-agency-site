import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUp, Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { contact, publishedProjects, siteConfig, socials, solutions, whatsappLink } from "@/data/siteData";
import { getUtmParams, trackEvent } from "@/lib/tracking";

const newsletterSchema = z.object({ email: z.string().trim().email("Informe um e-mail válido").max(255) });
type FormStatus = { type: "success" | "error"; message: string } | null;

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status?.type !== "success") return;
    const timeout = window.setTimeout(() => setStatus(null), 12000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const handleNewsletter = async (event: React.FormEvent) => {
    event.preventDefault();
    if (honeypot || submitting) return;
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus({ type: "error", message: parsed.error.issues[0].message });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
    const { error } = await supabase.from("newsletter_subscribers").insert({
      email: parsed.data.email,
      ...getUtmParams(),
    });

    if (error) {
      setStatus({ type: "error", message: "Não foi possível concluir agora. Tente novamente." });
    } else {
      setEmail("");
      setStatus({ type: "success", message: "Inscrição confirmada. Você receberá as próximas novidades da Innovation." });
      trackEvent("newsletter_signup", { location: "footer" });
    }
    } catch { setStatus({ type: "error", message: "Não foi possível concluir agora. Tente novamente." }); } finally { setSubmitting(false); }
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="editorial-container py-16 lg:py-24">
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-16 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-5 text-primary">Innovation / Beyond Marketing</p>
            <p className="display-md max-w-4xl font-semibold">Let’s create what’s next.</p>
          </div>
          <Link to="/briefing" className="text-link shrink-0 text-foreground">
            Iniciar um projeto <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="mb-6 inline-flex items-center gap-3">
              <img src={siteConfig.logo} alt="" className="h-10 w-10" />
              <span className="font-display font-bold uppercase tracking-widest">Innovation<span className="text-primary">.</span></span>
            </Link>
            <p className="max-w-sm leading-relaxed text-muted-foreground">{siteConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">Estratégia, criatividade e tecnologia para marcas que querem ir além.</p>
          </div>

          <nav className="lg:col-span-2" aria-label="Navegação do rodapé">
            <h2 className="eyebrow mb-5 text-foreground">Navegação</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/">Home</Link></li>
              <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/solucoes">Soluções</Link></li>
              {publishedProjects.length > 0 && <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/projetos">Projetos</Link></li>}
              <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/sobre">A Innovation</Link></li>
              <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/insights">Insights</Link></li>
              <li><Link className="inline-flex min-h-9 items-center hover:text-primary" to="/contato">Contato</Link></li>
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Soluções no rodapé">
            <h2 className="eyebrow mb-5 text-foreground">Expertise</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {solutions.map((solution) => (
                <li key={solution.slug}><Link className="inline-flex min-h-9 items-center hover:text-primary" to={`/solucoes/${solution.slug}`}>{solution.territory}</Link></li>
              ))}
              <li><Link className="inline-flex min-h-9 items-center text-primary hover:text-foreground" to="/diagnostico">Business Scan</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-5 text-foreground">Contato</h2>
            <a href={`mailto:${contact.email}`} className="break-all text-sm text-muted-foreground hover:text-primary">{contact.email}</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp", { location: "footer" })} className="mt-3 block text-sm text-muted-foreground hover:text-primary">{contact.whatsappDisplay}</a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{contact.location}</p>
            <div className="mt-5 flex gap-2">
              {[
                { href: socials.instagram, label: "Instagram", Icon: Instagram },
                { href: socials.facebook, label: "Facebook", Icon: Facebook },
                { href: socials.linkedin, label: "LinkedIn", Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-border pt-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display text-lg font-semibold">Ideias para quem pensa além.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Receba os novos Insights da Innovation.</p>
          </div>
          <form onSubmit={handleNewsletter} noValidate><input name="newsletter_confirm" value={honeypot} onChange={e => setHoneypot(e.target.value)} aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" />
            <label htmlFor="footer-newsletter" className="sr-only">Seu e-mail</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Seu melhor e-mail"
                maxLength={255}
                className="min-h-12 flex-1 border-b border-border bg-transparent px-1 py-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
              />
              <Button disabled={submitting} className="inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 font-semibold text-primary-foreground disabled:opacity-60">
                {submitting ? "Enviando…" : "Quero receber"}<ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div aria-live="polite">
              {status && (
                <p className={`mt-4 p-4 text-sm font-semibold ${status.type === "success" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}>
                  {status.message}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Agência Innovation. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacidade" className="hover:text-primary">Privacidade</Link>
            <Link to="/termos" className="hover:text-primary">Termos de uso</Link>
            <Button variant="ghost" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
              Voltar ao topo <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
