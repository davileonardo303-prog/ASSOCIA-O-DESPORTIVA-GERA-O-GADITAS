import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Instagram, MapPin, RotateCcw, Save, ShieldCheck, UserRound } from "lucide-react";
import {
  EMPTY_BOOKING,
  MODALITIES,
  UNITS,
  clearBooking,
  isValidName,
  loadBooking,
  saveBooking,
  type BookingDraft,
  type Modality,
  type SavedBooking,
  type Unit,
} from "@/lib/experimental-booking";
import { EXTERNAL_LINKS } from "@/lib/gaditas-content";
import { cn } from "@/lib/utils";

const STEPS = ["Seu nome", "Modalidade", "Unidade", "Confirmação"];

export type BookingPreselection = {
  id: number;
  modality?: Modality;
  unit?: Unit;
};

export function BookingForm({ preselection }: { preselection: BookingPreselection }) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<BookingDraft>(EMPTY_BOOKING);
  const [saved, setSaved] = useState<SavedBooking | null>(null);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"" | "copied" | "failed">("");
  const formRef = useRef<HTMLFormElement>(null);
  const savedHeadingRef = useRef<HTMLHeadingElement>(null);
  const focusStepTitleRef = useRef(false);
  const justSavedRef = useRef(false);

  // Ao avançar/voltar de passo, o foco vai para o título do novo passo:
  // quem usa teclado ou leitor de tela não fica perdido no botão "Continuar".
  useEffect(() => {
    if (!focusStepTitleRef.current) return;
    focusStepTitleRef.current = false;
    formRef.current?.querySelector<HTMLElement>("[data-step-title]")?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    const existing = loadBooking();
    if (existing) setSaved(existing);
  }, []);

  // Ao salvar, o formulário sai da tela e o foco se perdia no topo da página.
  // O foco vai para o título da confirmação — só logo após salvar, nunca ao
  // abrir a página com um pré-agendamento já guardado neste navegador.
  useEffect(() => {
    if (!saved || !justSavedRef.current) return;
    justSavedRef.current = false;
    savedHeadingRef.current?.focus({ preventScroll: true });
  }, [saved]);

  useEffect(() => {
    if (preselection.id === 0) return;
    setDraft((current) => ({
      ...current,
      modality: preselection.modality ?? current.modality,
      unit: preselection.unit ?? current.unit,
    }));
    setSaved(null);
    setError("");
    setCopyStatus("");
    setStep(1);
  }, [preselection]);

  const goNext = () => {
    if (step === 1 && !isValidName(draft.name)) {
      setError("Digite seu nome com pelo menos 2 caracteres.");
      return;
    }
    if (step === 2 && !draft.modality) {
      setError("Escolha uma modalidade para continuar.");
      return;
    }
    if (step === 3 && !draft.unit) {
      setError("Escolha uma unidade para continuar.");
      return;
    }
    setError("");
    focusStepTitleRef.current = true;
    setStep((current) => Math.min(current + 1, 4));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 4) {
      goNext();
      return;
    }
    try {
      const booking = saveBooking(draft);
      justSavedRef.current = true;
      setCopyStatus("");
      setSaved(booking);
      setError("");
    } catch {
      setError("Não foi possível salvar neste navegador. Revise os dados ou libere o armazenamento local e tente novamente.");
    }
  };

  const startAgain = () => {
    clearBooking();
    setSaved(null);
    setDraft(EMPTY_BOOKING);
    setStep(1);
    setError("");
    setCopyStatus("");
  };

  // Resumo pronto para colar na conversa com a equipe: a pessoa não precisa
  // digitar nome, modalidade e unidade de novo no Instagram.
  const copySummary = async () => {
    if (!saved) return;
    const summary = `Olá, Equipe Gaditas! Meu nome é ${saved.name}. Quero uma aula experimental grátis de ${saved.modality} na unidade ${saved.unit}. Podem me confirmar os próximos passos?`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
    } catch {
      // Sem permissão de área de transferência: caminho antigo, ainda no
      // mesmo clique da pessoa. Se também falhar, avisamos para digitar.
      try {
        const textarea = document.createElement("textarea");
        textarea.value = summary;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopyStatus(ok ? "copied" : "failed");
      } catch {
        setCopyStatus("failed");
      }
    }
  };

  if (saved) {
    return (
      <div className="cut-corner border border-border bg-card p-6 sm:p-10" aria-live="polite">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </div>
        <p className="mt-7 text-xs font-bold tracking-[0.18em] uppercase text-primary">Pré-agendamento salvo</p>
        <h3 ref={savedHeadingRef} tabIndex={-1} className="mt-3 font-display text-4xl leading-none font-black uppercase outline-none sm:text-5xl">Agora, fale com a equipe.</h3>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {saved.name.trim().split(" ")[0]}, estes dados estão salvos <strong className="text-foreground">somente neste navegador</strong>. Nada foi enviado automaticamente.
        </p>
        <dl className="mt-7 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          <div className="bg-background p-5"><dt className="summary-label">Modalidade</dt><dd className="summary-value">{saved.modality}</dd></div>
          <div className="bg-background p-5"><dt className="summary-label">Unidade</dt><dd className="summary-value">{saved.unit}</dd></div>
        </dl>
        <div className="mt-7 border-l-2 border-primary bg-background p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Chame <strong className="text-foreground">@gaditas_fight</strong> no Instagram e informe nome, modalidade e unidade. A equipe receberá seu pedido por lá e confirmará a aula experimental depois.
          </p>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={copySummary} className="button-primary">
            {copyStatus === "copied" ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
            {copyStatus === "copied" ? "Resumo copiado" : "Copiar resumo"}
          </button>
          <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="button-secondary" aria-label="Falar com a equipe no Instagram (nova aba)">
            <Instagram className="size-5" aria-hidden="true" /> Falar com a equipe <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
          <button type="button" onClick={startAgain} className="button-secondary">
            <RotateCcw className="size-5" aria-hidden="true" /> Novo pré-agendamento
          </button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
          {copyStatus === "copied"
            ? "Resumo copiado. É só colar na conversa com a equipe no Instagram."
            : copyStatus === "failed"
              ? "Não foi possível copiar neste navegador. Informe nome, modalidade e unidade na conversa com a equipe."
              : "Toque em Copiar resumo e cole na conversa com a equipe — sem digitar tudo de novo."}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="cut-corner border border-border bg-card p-6 sm:p-10" noValidate>
      <p className="mb-4 text-base font-bold" aria-live="polite">
        Passo {step} de 4 — <span className="text-primary">{STEPS[step - 1]}</span>
      </p>
      <ol className="grid grid-cols-4 gap-2" aria-label="Progresso do pré-agendamento">
        {STEPS.map((label, index) => {
          const itemStep = index + 1;
          const active = itemStep === step;
          const complete = itemStep < step;
          return (
            <li key={label} className="min-w-0" aria-current={active ? "step" : undefined}>
              <div className={cn("h-1 bg-muted", (active || complete) && "bg-primary")} />
              <p className={cn("mt-3 truncate text-[0.65rem] font-bold tracking-wide uppercase text-muted-foreground sm:text-xs", active && "text-foreground")}>
                <span className="mr-1">{complete ? "✓" : `0${itemStep}`}</span><span className="hidden sm:inline">{label}</span>
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-9 min-h-72">
        {step === 1 && (
          <fieldset>
            <legend className="form-legend" data-step-title tabIndex={-1}><UserRound className="size-6 text-primary" aria-hidden="true" /> Como podemos chamar você?</legend>
            <p className="form-help">Comece pelo seu nome. Você revisará tudo antes de salvar.</p>
            <label htmlFor="booking-name" className="mt-8 block text-sm font-bold">Nome</label>
            <input
              id="booking-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              value={draft.name}
              onChange={(event) => { setDraft((current) => ({ ...current, name: event.target.value })); setError(""); }}
              placeholder="Digite seu nome"
              className="form-input mt-3"
              aria-describedby={error ? "booking-error" : "booking-name-help"}
              aria-invalid={error ? true : undefined}
            />
            <p id="booking-name-help" className="mt-3 text-sm text-muted-foreground">Não pedimos telefone nem WhatsApp neste formulário.</p>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="form-legend" data-step-title tabIndex={-1}>Qual caminho você quer experimentar?</legend>
            <p className="form-help">Escolha uma das três modalidades da Equipe Gaditas.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {MODALITIES.map((modality, index) => (
                <button
                  key={modality}
                  type="button"
                  aria-pressed={draft.modality === modality}
                  onClick={() => { setDraft((current) => ({ ...current, modality })); setError(""); }}
                  className={cn("choice-card", draft.modality === modality && "choice-card-selected")}
                >
                  <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                  <span className="mt-5 block font-display text-2xl font-black uppercase">{modality}</span>
                  {draft.modality === modality && <Check className="absolute top-4 right-4 size-5 text-primary" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="form-legend" data-step-title tabIndex={-1}><MapPin className="size-6 text-primary" aria-hidden="true" /> Onde você quer treinar?</legend>
            <p className="form-help">Selecione a unidade de sua preferência no Rio de Janeiro.</p>
            <div className="mt-7 grid gap-3">
              {UNITS.map((unit) => (
                <button
                  key={unit}
                  type="button"
                  aria-pressed={draft.unit === unit}
                  onClick={() => { setDraft((current) => ({ ...current, unit })); setError(""); }}
                  className={cn("choice-card flex min-h-20 items-center justify-between gap-4 text-left", draft.unit === unit && "choice-card-selected")}
                >
                  <span className="font-display text-2xl font-black uppercase">{unit}</span>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border">
                    {draft.unit === unit && <Check className="size-4 text-primary" aria-hidden="true" />}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <div>
            <h3 className="form-legend" data-step-title tabIndex={-1}>Revise seu pré-agendamento</h3>
            <p className="form-help">Confira os dados antes de salvá-los neste navegador.</p>
            <dl className="mt-7 divide-y divide-border border-y border-border">
              <div className="grid grid-cols-[100px_1fr] gap-4 py-4"><dt className="summary-label">Nome</dt><dd className="font-semibold break-words">{draft.name.trim()}</dd></div>
              <div className="grid grid-cols-[100px_1fr] gap-4 py-4"><dt className="summary-label">Modalidade</dt><dd className="font-semibold">{draft.modality}</dd></div>
              <div className="grid grid-cols-[100px_1fr] gap-4 py-4"><dt className="summary-label">Unidade</dt><dd className="font-semibold">{draft.unit}</dd></div>
            </dl>
            <div className="mt-6 flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <p>Ao salvar, nada será enviado automaticamente. Na próxima tela, você poderá falar com a equipe pelo Instagram para receber a confirmação.</p>
            </div>
          </div>
        )}
      </div>

      {error && <p id="booking-error" role="alert" className="mt-5 border-l-2 border-primary pl-4 text-sm font-semibold text-foreground">{error}</p>}

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" className={cn("button-secondary", step === 1 && "invisible pointer-events-none")} onClick={() => { focusStepTitleRef.current = true; setStep((current) => Math.max(current - 1, 1)); setError(""); }} tabIndex={step === 1 ? -1 : undefined}>
          <ArrowLeft className="size-5" aria-hidden="true" /> Voltar
        </button>
        {step < 4 ? (
          <button type="submit" className="button-primary">
            Continuar <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        ) : (
          <button type="submit" className="button-primary">
            <Save className="size-5" aria-hidden="true" /> Salvar neste navegador
          </button>
        )}
      </div>
    </form>
  );
}
