import { ArrowUp, ArrowUpRight, Instagram } from "lucide-react";
import { EXTERNAL_LINKS } from "@/lib/gaditas-content";
import { IMAGES } from "./images";

const PORTAL_LINKS = [
  { label: "Matricule-se", href: EXTERNAL_LINKS.enrollment },
  { label: "Painel Gaditas", href: EXTERNAL_LINKS.panel },
];

const CONTENT_LINKS = [
  { label: "Sobre / História", href: EXTERNAL_LINKS.history },
  { label: "Associação", href: EXTERNAL_LINKS.association },
  { label: "Galeria", href: EXTERNAL_LINKS.gallery },
  { label: "Loja", href: EXTERNAL_LINKS.store },
  { label: "Rádio Gaditas", href: EXTERNAL_LINKS.radio },
  { label: "Portal atual", href: EXTERNAL_LINKS.currentSite },
];

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    // min-h-11 = 44px de altura mínima: área de toque segura no celular.
    // Antes era py-2 com texto pequeno (~36px) e era fácil tocar no link errado.
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (nova aba)`} className="group flex min-h-11 items-center justify-between gap-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
      {label}
      <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="site-container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <a href="#inicio" className="inline-flex items-center gap-4" aria-label="Equipe Gaditas — início">
            <img src={IMAGES.logo} alt="Logo oficial Equipe Gaditas Fight Team" width="68" height="70" loading="lazy" className="h-16 w-16 rounded-full" />
            <span className="font-display text-3xl font-black uppercase">Equipe<br /><span className="text-primary">Gaditas</span></span>
          </a>
          <p className="mt-6 max-w-xs text-base leading-relaxed text-muted-foreground">
            Muay Thai, Luta Livre e MMA no Rio de Janeiro. Uma filosofia de vida a um clique.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Campo Grande · Bangu · Seropédica</p>
        </div>
        <div>
          <h2 className="footer-heading">Sistema Gaditas</h2>
          <div className="mt-4">{PORTAL_LINKS.map((link) => <FooterLink key={link.label} {...link} />)}</div>
        </div>
        <div>
          <h2 className="footer-heading">Conteúdo e mais</h2>
          <div className="mt-4">{CONTENT_LINKS.map((link) => <FooterLink key={link.label} {...link} />)}</div>
        </div>
        <div>
          <h2 className="footer-heading">Siga a equipe</h2>
          <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="button-primary mt-5 w-full" aria-label="Seguir @gaditas_fight no Instagram (nova aba)">
            <Instagram className="size-5" aria-hidden="true" /> @gaditas_fight
          </a>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Consulte a equipe para confirmar aula experimental, endereço completo e horários.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Painel e financeiro são acessados pela Painel Gaditas. O painel docente usa o Login Docente.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="site-container flex flex-col gap-4 py-6 text-xs tracking-wide text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Equipe Gaditas Fight Team · Tradição e disciplina.</p>
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 font-bold uppercase text-foreground">
            Voltar ao topo <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
