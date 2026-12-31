import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, ChevronRight, Dumbbell, HeartHandshake, Instagram, MapPin, Shield, Swords, Target, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EXTERNAL_LINKS, FAQ_ITEMS, JOURNEY_STEPS, TICKER_ITEMS } from "@/lib/gaditas-content";
import type { Modality, Unit } from "@/lib/experimental-booking";
import { BookingForm, type BookingPreselection } from "./booking-form";
import { CountUp, Reveal } from "./motion";
import { IMAGES } from "./images";
import { RadioPlayer } from "./radio-player";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const MODALITY_CARDS: Array<{
  name: Modality;
  number: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  subtitle: string;
  description: string;
  skills: string[];
}> = [
  {
    name: "Muay Thai",
    number: "01",
    image: IMAGES.treino06,
    width: 535,
    height: 394,
    alt: "Atletas da Equipe Gaditas reunidos no ringue",
    subtitle: "Arte das oito armas",
    description: "Técnica, condicionamento e disciplina em uma modalidade que trabalha diferentes recursos de golpeio.",
    skills: ["Técnica", "Golpeio", "Condicionamento"],
  },
  {
    name: "Luta Livre",
    number: "02",
    image: IMAGES.treino01,
    width: 539,
    height: 361,
    alt: "Turma da Equipe Gaditas no tatame",
    subtitle: "Grappling e chão",
    description: "Controle, posicionamento e trabalho de chão para desenvolver consciência corporal e estratégia.",
    skills: ["Grappling", "Controle", "Estratégia"],
  },
  {
    name: "MMA",
    number: "03",
    image: IMAGES.equipe07,
    width: 269,
    height: 235,
    alt: "Equipe Gaditas reunida em evento de luta",
    subtitle: "Artes marciais mistas",
    description: "Uma visão integrada das técnicas em pé e no chão, com orientação e evolução dentro do tatame.",
    skills: ["Integração", "Técnica", "Evolução"],
  },
];

const UNIT_CARDS: Array<{ name: Unit; number: string }> = [
  { name: "Campo Grande", number: "01" },
  { name: "Bangu", number: "02" },
  { name: "Seropédica", number: "03" },
];

const GALLERY = [
  { image: IMAGES.treino01, alt: "Turma da Equipe Gaditas reunida no tatame", width: 539, height: 361, className: "sm:col-span-2 sm:row-span-2" },
  { image: IMAGES.treino02, alt: "Atletas da Equipe Gaditas posando após treino", width: 540, height: 408, className: "" },
  { image: IMAGES.treino06, alt: "Atletas da Equipe Gaditas no ringue", width: 535, height: 394, className: "" },
  { image: IMAGES.equipe04, alt: "Atleta da Equipe Gaditas com cinturão", width: 271, height: 290, className: "" },
  { image: IMAGES.equipe07, alt: "Atleta da Equipe Gaditas com sua equipe", width: 269, height: 235, className: "" },
  { image: IMAGES.treino03, alt: "Grupo da Equipe Gaditas no tatame", width: 536, height: 274, className: "sm:col-span-2" },
] as const;

function SectionHeading({ eyebrow, title, description, dark = true }: { eyebrow: string; title: ReactNode; description?: string; dark?: boolean }) {
  return (
    <div className="max-w-4xl">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-5">{title}</h2>
      {description && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-muted-foreground" : "text-paper-muted"}`}>{description}</p>}
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      aria-label="Voltar ao topo da página"
      className="fixed right-3 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2 border border-border bg-background/95 px-4 py-3 text-sm font-black uppercase shadow-2xl backdrop-blur-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:right-6 md:bottom-6"
    >
      <ArrowUp className="size-5 text-primary" aria-hidden="true" /> Topo
    </button>
  );
}

export function HomePage() {
  const heroImageRef = useRef<HTMLImageElement>(null);
  const [preselection, setPreselection] = useState<BookingPreselection>({ id: 0 });

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const image = heroImageRef.current;
    if (!image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      const offset = Math.min(window.scrollY * 0.12, 90);
      image.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goToBooking = (selection?: { modality?: Modality; unit?: Unit }) => {
    if (selection) {
      setPreselection((current) => ({
        id: current.id + 1,
        ...(selection.modality ? { modality: selection.modality } : {}),
        ...(selection.unit ? { unit: selection.unit } : {}),
      }));
    }
    document.getElementById("aula-experimental")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo">
        <section id="inicio" className="hero-section relative isolate flex min-h-[calc(100svh-5rem)] scroll-mt-20 items-center overflow-hidden">
          <img
            ref={heroImageRef}
            src={IMAGES.treino05}
            alt="Equipe Gaditas reunida no espaço de treino"
            width="542"
            height="309"
            fetchPriority="high"
            className="hero-image absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="hero-shade absolute inset-0 -z-10" />
          <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div className="absolute top-0 bottom-0 left-0 -z-10 w-1 bg-primary sm:w-2" aria-hidden="true" />

          <div className="site-container w-full py-16 sm:py-20 lg:py-24">
            <div className="max-w-5xl">
              <div className="hero-enter flex flex-wrap items-center gap-3" style={{ "--enter-delay": "80ms" } as CSSProperties}>
                <span className="inline-flex items-center gap-2 bg-primary px-4 py-2 text-[0.7rem] font-black tracking-[0.16em] uppercase text-primary-foreground sm:text-xs">
                  <MapPin className="size-4" aria-hidden="true" /> Campo Grande · Bangu · Seropédica
                </span>
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-muted-foreground">Rio de Janeiro</span>
              </div>
              <h1 className="hero-enter mt-7 font-display text-[clamp(5rem,14vw,12rem)] leading-[0.72] font-black tracking-[-0.055em] uppercase" style={{ "--enter-delay": "160ms" } as CSSProperties}>
                Equipe<br /><span className="text-primary">Gaditas</span>
              </h1>
              <div className="hero-enter mt-8 flex items-center gap-4" style={{ "--enter-delay": "230ms" } as CSSProperties}>
                <span className="h-px w-12 bg-primary" aria-hidden="true" />
                <p className="font-display text-xl font-bold tracking-[0.28em] uppercase sm:text-2xl">Fight Team</p>
              </div>
              <p className="hero-enter mt-7 max-w-xl text-lg leading-relaxed font-medium text-foreground sm:text-xl" style={{ "--enter-delay": "300ms" } as CSSProperties}>
                Muay Thai, Luta Livre e MMA sob a liderança do Mestre Daniel. Mais que um treino: disciplina para transformar vidas.
              </p>
              <div className="hero-enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--enter-delay": "380ms" } as CSSProperties}>
                <button type="button" onClick={() => goToBooking()} className="button-primary">
                  Aula Experimental Grátis <ArrowDownRight className="size-5" aria-hidden="true" />
                </button>
                <a href={EXTERNAL_LINKS.enrollment} target="_blank" rel="noreferrer" className="button-secondary" aria-label="Matricule-se (nova aba)">
                  Matricule-se <ArrowUpRight className="size-5" aria-hidden="true" />
                </a>
                <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="button-secondary" aria-label="Seguir Equipe Gaditas no Instagram (nova aba)">
                  <Instagram className="size-5" aria-hidden="true" /> Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="absolute right-6 bottom-32 hidden items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-muted-foreground lg:flex lg:[writing-mode:vertical-rl]">
            Role para entrar no tatame <ArrowDown className="size-4" aria-hidden="true" />
          </div>
          <div className="absolute right-0 bottom-0 left-0 border-t border-border bg-background/90 backdrop-blur-sm">
            <div className="site-container grid grid-cols-3 gap-4 py-5 sm:py-6">
              <CountUp value={3} label="Modalidades" />
              <CountUp value={3} label="Unidades" />
              <CountUp value={1} label="Equipe" />
            </div>
          </div>
        </section>

        <div className="ticker overflow-hidden bg-primary py-4 text-primary-foreground" aria-label="Muay Thai, Luta Livre, MMA, Disciplina e Respeito">
          <div className="ticker-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? "true" : undefined}>
                {TICKER_ITEMS.map((item) => (
                  <div key={`${copy}-${item}`} className="flex items-center">
                    <span className="px-6 font-display text-2xl font-black tracking-wide uppercase sm:px-10 sm:text-3xl">{item}</span>
                    <Swords className="size-5" aria-hidden="true" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="modalidades" className="section-space scroll-mt-20 bg-background">
          <div className="site-container">
            <Reveal><SectionHeading eyebrow="01 / Caminho do Guerreiro" title={<>Escolha sua luta.<br /><span className="text-primary">Descubra sua força.</span></>} description="Três modalidades, um mesmo propósito: evoluir com técnica, respeito e disciplina." /></Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {MODALITY_CARDS.map((modality, index) => (
                <Reveal key={modality.name} delay={index * 100}>
                  <article className="modality-card group relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden border border-border bg-card p-7 sm:p-8">
                    <img src={modality.image} alt={modality.alt} width={modality.width} height={modality.height} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover grayscale-[0.25] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                    <div className="modality-shade absolute inset-0 -z-10" />
                    <span className="absolute top-6 left-7 font-display text-xl font-bold text-primary">{modality.number}</span>
                    <Swords className="absolute top-6 right-7 size-6 text-foreground" aria-hidden="true" />
                    <p className="text-xs font-bold tracking-[0.18em] uppercase text-primary">{modality.subtitle}</p>
                    <h3 className="mt-3 font-display text-5xl leading-none font-black uppercase">{modality.name}</h3>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">{modality.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Aspectos de ${modality.name}`}>
                      {modality.skills.map((skill) => <li key={skill} className="border border-border bg-background/60 px-3 py-1.5 text-xs font-bold uppercase">{skill}</li>)}
                    </ul>
                    <button type="button" onClick={() => goToBooking({ modality: modality.name })} className="mt-7 inline-flex min-h-12 items-center justify-between border-t border-border pt-5 text-left text-sm font-bold uppercase transition-colors hover:text-primary">
                      Quero experimentar <ArrowDownRight className="size-5 text-primary" aria-hidden="true" />
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="mestre-daniel" className="section-space scroll-mt-20 overflow-hidden bg-secondary">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="relative mx-auto w-full max-w-lg lg:mx-0">
              <div className="absolute -top-5 -left-5 h-32 w-32 border-t-2 border-l-2 border-primary" aria-hidden="true" />
              <div className="absolute -right-5 -bottom-5 h-40 w-40 border-r-2 border-b-2 border-primary" aria-hidden="true" />
              <div className="cut-corner relative overflow-hidden bg-background">
                <img src={IMAGES.mestreDaniel} alt="Mestre Daniel, líder da Equipe Gaditas" width="720" height="900" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
                <div className="absolute right-0 bottom-0 left-0 bg-background/90 p-5 backdrop-blur-sm">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary">Liderança Gaditas</p>
                  <p className="mt-1 font-display text-3xl font-black uppercase">Mestre Daniel</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading eyebrow="02 / Nossa história" title={<>Resgatar vidas.<br /><span className="text-primary">Formar atletas.</span></>} />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>A Equipe Gaditas é muito mais do que um centro de treino de artes marciais: é um espaço dedicado à transformação de vidas através da disciplina, do respeito e da excelência técnica no Muay Thai, Luta Livre e MMA.</p>
                <p>Fundada com o firme propósito de resgatar vidas e formar atletas de alto rendimento, sob a liderança do Mestre Daniel, com unidades em Campo Grande, Bangu e Seropédica.</p>
              </div>
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: HeartHandshake, title: "Respeito", text: "No tatame e fora dele." },
                  { icon: Target, title: "Propósito", text: "Vidas em transformação." },
                  { icon: Dumbbell, title: "Rendimento", text: "Atletas em evolução." },
                ].map((value) => (
                  <div key={value.title} className="border-t-2 border-primary pt-5">
                    <value.icon className="size-6 text-primary" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase">{value.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{value.text}</p>
                  </div>
                ))}
              </div>
              <a href={EXTERNAL_LINKS.history} target="_blank" rel="noreferrer" className="button-secondary mt-9" aria-label="Conheça a história completa (nova aba)">
                Conheça a história completa <ArrowUpRight className="size-5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="unidades" className="section-space scroll-mt-20 bg-paper text-paper-foreground">
          <div className="site-container">
            <Reveal><SectionHeading dark={false} eyebrow="03 / Onde treinar" title={<>Três unidades.<br /><span className="text-primary">Uma só equipe.</span></>} description="Encontre a Gaditas no Rio de Janeiro. Antes de ir, confirme com a equipe o endereço completo e os horários da unidade escolhida." /></Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {UNIT_CARDS.map((unit, index) => (
                <Reveal key={unit.name} delay={index * 100}>
                  <article className="unit-card cut-corner group flex min-h-80 flex-col border border-paper-line bg-paper-card p-7 text-paper-foreground transition-colors hover:border-primary sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-5xl font-black text-primary">{unit.number}</span>
                      <MapPin className="size-7 text-primary" aria-hidden="true" />
                    </div>
                    <div className="mt-auto pt-12">
                      <p className="text-xs font-bold tracking-[0.16em] uppercase text-paper-muted">Rio de Janeiro</p>
                      <h3 className="mt-2 font-display text-4xl leading-none font-black uppercase">{unit.name}</h3>
                      <button type="button" onClick={() => goToBooking({ unit: unit.name })} className="mt-6 inline-flex min-h-12 w-full items-center justify-between border-t border-paper-line pt-5 text-sm font-black uppercase transition-colors hover:text-primary">
                        Aula Experimental <ChevronRight className="size-5 text-primary" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-7 flex items-start gap-3 text-sm leading-relaxed text-paper-muted"><Shield className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /> Não publicamos endereço ou horário sem confirmação. Fale com a equipe antes de se deslocar.</p>
          </div>
        </section>

        <section id="aula-experimental" className="section-space scroll-mt-20 bg-background">
          <div className="site-container grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="04 / Primeiro passo" title={<>Seu tatame.<br /><span className="text-primary">Sua vez.</span></>} description="Monte seu pré-agendamento de aula experimental grátis em quatro passos. Depois, fale com a equipe para receber a confirmação." />
              <div className="mt-8 space-y-5">
                {["Conte quem você é", "Escolha modalidade e unidade", "Revise e salve neste navegador", "Chame a equipe no Instagram"].map((item, index) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center border border-border font-display text-lg font-bold text-primary">0{index + 1}</span>
                    <p className="text-base font-medium">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-l-2 border-primary pl-5 text-sm leading-relaxed text-muted-foreground">
                <strong className="block text-foreground">Sem envio automático.</strong> Seus dados não saem deste navegador pelo formulário. A confirmação acontece após seu contato com a equipe.
              </div>
            </Reveal>
            <Reveal delay={100}><BookingForm preselection={preselection} /></Reveal>
          </div>
        </section>

        <section id="instagram" className="section-space scroll-mt-20 bg-secondary">
          <div className="site-container">
            <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="05 / Dentro da equipe" title={<>Energia real.<br /><span className="text-primary">Rotina de tatame.</span></>} description="Imagens do acervo da Equipe Gaditas. Abra o Instagram para acompanhar as publicações oficiais." />
              <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="button-primary shrink-0 self-start lg:self-auto" aria-label="Seguir @gaditas_fight no Instagram (nova aba)">
                <Instagram className="size-5" aria-hidden="true" /> Seguir @gaditas_fight <ArrowUpRight className="size-5" aria-hidden="true" />
              </a>
            </Reveal>
            <div className="mt-12 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4">
              {GALLERY.map((photo, index) => (
                <Reveal key={photo.image} className={`${photo.className} h-full`} delay={(index % 4) * 70}>
                  <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="group relative block h-full overflow-hidden border border-border bg-card" aria-label={`${photo.alt} — abrir Instagram oficial (nova aba)`}>
                    <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-75" />
                    <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center bg-primary text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Instagram className="size-5" aria-hidden="true" /></span>
                  </a>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex justify-center"><a href={EXTERNAL_LINKS.gallery} target="_blank" rel="noreferrer" className="button-secondary" aria-label="Ver galeria completa (nova aba)">Ver galeria completa <ArrowUpRight className="size-5" aria-hidden="true" /></a></div>
          </div>
        </section>

        <section id="jornada" className="section-space scroll-mt-20 bg-background">
          <div className="site-container">
            <Reveal><SectionHeading eyebrow="06 / Jornada do aluno" title={<>Todo começo importa.<br /><span className="text-primary">Cada passo conta.</span></>} description="Uma visão da experiência de aprendizado — do primeiro contato à evolução com a equipe." /></Reveal>
            <div className="journey relative mt-14 grid gap-8 md:grid-cols-4 md:gap-5">
              {JOURNEY_STEPS.map((item, index) => (
                <Reveal key={item.number} delay={index * 100} className="relative">
                  <div className="relative z-10 flex size-14 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-2xl font-black text-primary">{item.number}</div>
                  <h3 className="mt-6 font-display text-3xl font-black uppercase">{item.title}</h3>
                  <p className="mt-3 max-w-xs text-base leading-relaxed text-muted-foreground">{item.description}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-12 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">Esta linha do tempo é uma representação genérica da aprendizagem. Critérios, graduações e progressão são definidos pela Equipe Gaditas.</p>
          </div>
        </section>

        <section className="bg-primary py-16 text-primary-foreground sm:py-20">
          <div className="site-container">
            <Reveal className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="flex items-start gap-5">
                <Users className="hidden size-12 shrink-0 sm:block" aria-hidden="true" />
                <div>
                  <p className="text-xs font-black tracking-[0.2em] uppercase">Superação tem história</p>
                  <h2 className="mt-3 max-w-4xl font-display text-4xl leading-none font-black uppercase sm:text-6xl">Cada aluno escreve a sua.</h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85">Acompanhe os registros reais da comunidade Gaditas na galeria e no Instagram oficial.</p>
                </div>
              </div>
              <a href={EXTERNAL_LINKS.gallery} target="_blank" rel="noreferrer" className="inline-flex min-h-13 items-center justify-center gap-3 border border-primary-foreground px-6 py-3 text-sm font-black uppercase transition-colors hover:bg-primary-foreground hover:text-primary" aria-label="Conhecer a equipe na galeria (nova aba)">Conhecer a equipe <ArrowRight className="size-5" aria-hidden="true" /></a>
            </Reveal>
          </div>
        </section>

        <section id="radio" className="section-space scroll-mt-20 bg-secondary">
          <div className="site-container"><Reveal><RadioPlayer /></Reveal></div>
        </section>

        <section id="faq" className="section-space scroll-mt-20 bg-background">
          <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal><SectionHeading eyebrow="07 / Dúvidas frequentes" title={<>Antes do<br /><span className="text-primary">primeiro golpe.</span></>} description="Informação clara para você dar o primeiro passo com confiança." /></Reveal>
            <Reveal delay={100}>
              <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-border">
                {FAQ_ITEMS.map((item, index) => (
                  <AccordionItem key={item.question} value={`item-${index}`} className="border-b border-border">
                    <AccordionTrigger className="py-6 text-left font-display text-2xl leading-tight font-bold uppercase hover:text-primary hover:no-underline sm:text-3xl [&>svg]:size-6 [&>svg]:text-primary">{item.question}</AccordionTrigger>
                    <AccordionContent className="pb-7 text-base leading-relaxed text-muted-foreground sm:text-lg">{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-border bg-secondary py-20 sm:py-28">
          <div className="absolute top-0 right-0 h-full w-2 bg-primary" aria-hidden="true" />
          <div className="site-container text-center">
            <Reveal>
              <Swords className="mx-auto size-10 text-primary" aria-hidden="true" />
              <h2 className="mx-auto mt-6 max-w-5xl font-display text-5xl leading-[0.9] font-black uppercase sm:text-7xl lg:text-8xl">Sua melhor versão<br /><span className="text-primary">começa agora.</span></h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Uma aula experimental. Três modalidades. Uma equipe pronta para receber você.</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => goToBooking()} className="button-primary">Aula Experimental Grátis <ArrowDownRight className="size-5" aria-hidden="true" /></button>
                <a href={EXTERNAL_LINKS.enrollment} target="_blank" rel="noreferrer" className="button-secondary" aria-label="Matricule-se (nova aba)">Matricule-se <ArrowUpRight className="size-5" aria-hidden="true" /></a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
      {/* safe-area: no iPhone com notch o botão sobe acima da barrinha inferior */}
      <div className="fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 z-40 md:hidden">
        <button type="button" onClick={() => goToBooking()} className="button-primary w-full shadow-2xl">Aula Experimental Grátis <ArrowDownRight className="size-5" aria-hidden="true" /></button>
      </div>
      <div className="h-[calc(5rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <BackToTop />
    </>
  );
}
