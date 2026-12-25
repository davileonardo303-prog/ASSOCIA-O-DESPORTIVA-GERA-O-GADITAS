import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Pause, Play, Radio } from "lucide-react";
import { EXTERNAL_LINKS } from "@/lib/gaditas-content";
import { cn } from "@/lib/utils";

export function RadioPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="radio-panel cut-corner relative overflow-hidden border border-border bg-background p-6 sm:p-10">
      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3 text-primary">
            <Radio className="size-6" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Som do treino</span>
          </div>
          <h2 className="mt-5 font-display text-5xl leading-none font-black uppercase sm:text-7xl">Rádio<br />Gaditas</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Energia para acompanhar a rotina da equipe. O áudio e a programação continuam no portal atual.
          </p>
          <a href={EXTERNAL_LINKS.radio} target="_blank" rel="noreferrer" className="button-primary mt-7" aria-label="Ouvir a Rádio Gaditas no portal atual (nova aba)">
            Ouvir no portal atual <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        <div className="border border-border bg-card p-5 sm:p-8">
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              aria-label={playing ? "Pausar animação do player" : "Iniciar animação do player"}
              aria-pressed={playing}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause className="size-7 fill-current" aria-hidden="true" /> : <Play className="ml-1 size-7 fill-current" aria-hidden="true" />}
            </button>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold uppercase">Player de treino</p>
              <p className="mt-1 text-sm text-muted-foreground">Demonstração visual · sem áudio nesta página</p>
            </div>
          </div>
          <div className={cn("equalizer mt-8 flex h-28 items-center justify-between gap-1", playing && "is-playing")} aria-hidden="true">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} style={{ "--bar-index": index % 8 } as CSSProperties} />
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground" aria-live="polite">
            {playing ? "Animação ativa. Para ouvir, abra a Rádio Gaditas no portal atual." : "Use o botão para animar o player ou abra a rádio no portal atual."}
          </p>
        </div>
      </div>
    </div>
  );
}
