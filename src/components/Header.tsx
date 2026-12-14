import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Linkedin, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { publishedProjects, siteConfig, socials } from "@/data/siteData";
import { trackEvent } from "@/lib/tracking";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const firstMobileLink = useRef<HTMLAnchorElement>(null);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/solucoes", label: "Soluções" },
    ...(publishedProjects.length > 0 ? [{ to: "/projetos", label: "Projetos" }] : []),
    { to: "/sobre", label: "A Innovation" },
    { to: "/insights", label: "Insights" },
    { to: "/contato", label: "Contato" },
  ];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (isMenuOpen) firstMobileLink.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="editorial-container flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link to="/" className="flex min-h-11 items-center gap-3" aria-label="Innovation — página inicial">
          <img src={siteConfig.logo} alt="" className="h-9 w-9 object-contain lg:h-10 lg:w-10" />
          <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Innovation<span className="text-primary">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative flex min-h-11 items-center text-sm font-medium transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && <span className="absolute bottom-1 left-0 h-px w-full bg-primary" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/briefing"
          onClick={() => trackEvent("click_cta", { location: "header" })}
          className="hidden min-h-11 items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 xl:inline-flex"
        >
          Vamos conversar <ArrowUpRight className="h-4 w-4" />
        </Link>

        <Button variant="ghost"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center text-foreground xl:hidden"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {isMenuOpen && (
        <div id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Menu de navegação" onKeyDown={(event) => { if (event.key !== "Tab") return; const items = event.currentTarget.querySelectorAll<HTMLAnchorElement>("a"); const first = items[0]; const last = items[items.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); } }} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-background lg:top-24 xl:hidden">
          <Button variant="ghost" className="absolute right-5 top-4 h-11 w-11" onClick={() => setIsMenuOpen(false)} aria-label="Fechar navegação"><X className="h-5 w-5" /></Button><nav className="editorial-container flex min-h-full flex-col py-8" aria-label="Navegação móvel">
            <div className="flex-1">
              {navLinks.map((link, index) => (
                <NavLink
                  key={link.to}
                  ref={index === 0 ? firstMobileLink : undefined}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `group flex items-center justify-between border-b border-border py-5 font-display text-3xl font-medium sm:text-4xl ${
                      isActive ? "text-primary" : "text-foreground"
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs text-muted-foreground">0{index + 1}</span>
                </NavLink>
              ))}
            </div>

            <Link
              to="/briefing"
              onClick={() => trackEvent("click_cta", { location: "mobile_menu" })}
              className="mt-8 inline-flex min-h-14 items-center justify-between bg-primary px-6 font-semibold text-primary-foreground"
            >
              Vamos conversar <ArrowUpRight className="h-5 w-5" />
            </Link>

            <div className="mt-8 flex items-center justify-between">
              <span className="eyebrow text-muted-foreground">Beyond Marketing</span>
              <div className="flex gap-2">
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center border border-border">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center border border-border">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
