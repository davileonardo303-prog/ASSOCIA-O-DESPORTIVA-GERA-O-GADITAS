export const MODALITIES = ["Muay Thai", "Luta Livre", "MMA"] as const;
export const UNITS = ["Campo Grande", "Bangu", "Seropédica"] as const;

export type Modality = (typeof MODALITIES)[number];
export type Unit = (typeof UNITS)[number];

export type BookingDraft = {
  name: string;
  modality: Modality | "";
  unit: Unit | "";
};

export type SavedBooking = {
  name: string;
  modality: Modality;
  unit: Unit;
  savedAt: string;
};

export const EMPTY_BOOKING: BookingDraft = { name: "", modality: "", unit: "" };
export const BOOKING_STORAGE_KEY = "gaditas:aula-experimental:v1";

export function isValidName(name: string) {
  return name.trim().length >= 2;
}

export function isModality(value: unknown): value is Modality {
  return typeof value === "string" && MODALITIES.includes(value as Modality);
}

export function isUnit(value: unknown): value is Unit {
  return typeof value === "string" && UNITS.includes(value as Unit);
}

export function isCompleteBooking(draft: BookingDraft): draft is SavedBooking {
  return isValidName(draft.name) && isModality(draft.modality) && isUnit(draft.unit);
}

export function saveBooking(draft: BookingDraft, storage: Storage = window.localStorage): SavedBooking {
  if (!isCompleteBooking(draft)) {
    throw new Error("Preencha nome, modalidade e unidade antes de salvar.");
  }

  const booking: SavedBooking = {
    name: draft.name.trim(),
    modality: draft.modality,
    unit: draft.unit,
    savedAt: new Date().toISOString(),
  };
  storage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(booking));
  return booking;
}

export function loadBooking(storage: Storage = window.localStorage): SavedBooking | null {
  try {
    // getItem também pode lançar quando o navegador bloqueia o armazenamento:
    // nesse caso, trata como "nenhum pré-agendamento salvo", sem quebrar a página.
    const raw = storage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) return null;

    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const candidate = value as Record<string, unknown>;
    const name = candidate["name"];
    const savedAt = candidate["savedAt"];
    if (
      typeof name !== "string" ||
      !isValidName(name) ||
      !isModality(candidate["modality"]) ||
      !isUnit(candidate["unit"]) ||
      typeof savedAt !== "string"
    ) {
      return null;
    }
    return {
      name: name.trim(),
      modality: candidate["modality"],
      unit: candidate["unit"],
      savedAt,
    };
  } catch {
    return null;
  }
}

export function clearBooking(storage: Storage = window.localStorage) {
  try {
    storage.removeItem(BOOKING_STORAGE_KEY);
  } catch {
    // Armazenamento bloqueado: nada salvo para apagar; o formulário recomeça igual.
  }
}
