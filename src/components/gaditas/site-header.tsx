import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Menu, Type, X } from "lucide-react";
import { EXTERNAL_LINKS } from "@/lib/gaditas-content";
import { IMAGES } from "./images";

const NAV_ITEMS = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Mestre Daniel", href: "#mestre-daniel" },
  { label: "Unidades", href: "#unidades" },
  { label: "Jornada", href: "#jornada" },
  { label: "FAQ", href: "#faq" },
];

const TEXT_SIZE_KEY = "gaditas-texto-maior";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Navegador pode bloquear o armazenamento local (modo privado/cookies):
    // sem a preferência salva, o site abre no tamanho normal, sem quebrar.
    let saved = false;
    try {
      saved = window.localStorage.getItem(TEXT_SIZE_KEY) === "1";
    } catch {
      saved = false;
    }
    setLargeText(saved);
    document.documentElement.style.fontSize = saved ? "112.5%" : "";
  }, []);

  const toggleLargeText = () => {
    const next = !largeText;
    setLargeText(next);
    document.documentElement.style.fontSize = next ? "112.5%" : "";
    try {
      window.localStorage.setItem(TEXT_SIZE_KEY, next ? "1" : "0");
    } catch {
      // Sem armazenamento, o texto maior vale só nesta visita.
    }
  };

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        // Devolve o foco ao botão do menu: quem usa teclado não fica perdido.
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="site-container flex h-20 items-center justify-between gap-5">
        <a href="#inicio" className="group flex shrink-0 items-center gap-3" aria-label="Equipe Gaditas — voltar ao início">
          <img src={IMAGES.logo} alt="" width="44" height="45" className="h-11 w-11 rounded-full" />
          <span className="font-display text-xl leading-none font-black tracking-tight uppercase sm:text-2xl">
            Equipe <span className="text-primary">Gaditas</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            className="button-secondary min-h-11 px-4 py-2 text-xs"
            aria-label={largeText ? "Voltar ao tamanho normal do texto" : "Aumentar o tamanho do texto"}
          >
            <Type className="size-4" aria-hidden="true" /> Texto maior
          </button>
          <a
            href={EXTERNAL_LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            className="icon-button"
            aria-label="Abrir Instagram oficial da Equipe Gaditas (nova aba)"
          >
            <Instagram className="size-5" aria-hidden="true" />
          </a>
          <a href={EXTERNAL_LINKS.panel} target="_blank" rel="noreferrer" className="button-secondary min-h-11 px-5 py-2 text-xs" aria-label="Painel Gaditas (nova aba)">
            Painel Gaditas <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        {/* Menu até xl: os links do topo só aparecem em xl (hidden xl:flex).
            Com md:hidden, tablet e notebook pequeno (768–1280px) ficavam
            sem links e sem botão de menu. */}
        <button
          ref={menuButtonRef}
          type="button"
          className="icon-button xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-background xl:hidden">
          <nav className="site-container flex flex-col py-4" aria-label="Navegação do menu">
            <a href="#aula-experimental" onClick={() => setOpen(false)} className="button-primary mb-2 w-full text-base">
              Aula experimental grátis <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-border py-4 font-display text-2xl font-bold uppercase">
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={toggleLargeText}
              aria-pressed={largeText}
              className="button-secondary mt-5 w-full"
              aria-label={largeText ? "Voltar ao tamanho normal do texto" : "Aumentar o tamanho do texto"}
            >
              <Type className="size-5" aria-hidden="true" /> Texto maior {largeText ? "(ligado)" : ""}
            </button>
            <a href={EXTERNAL_LINKS.panel} target="_blank" rel="noreferrer" className="button-primary mt-3 w-full" aria-label="Painel Gaditas (nova aba)">
              Painel Gaditas <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
            <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="button-secondary mt-3 w-full" aria-label="Seguir @gaditas_fight no Instagram (nova aba)">
              <Instagram className="size-5" aria-hidden="true" /> @gaditas_fight
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
