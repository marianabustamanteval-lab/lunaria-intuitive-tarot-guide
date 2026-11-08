export const SYNODIC_MONTH = 29.530588853;
// Reference new moon: 2000-01-06 18:14 UTC
const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export type PhaseId =
  | "nueva"
  | "creciente"
  | "cuarto-creciente"
  | "gibosa-creciente"
  | "llena"
  | "gibosa-menguante"
  | "cuarto-menguante"
  | "menguante";

export interface MoonPhaseInfo {
  id: PhaseId;
  name: string;
  /** 0..1 fraction of the cycle (0 = new, 0.5 = full) */
  fraction: number;
  /** days since the last new moon */
  age: number;
  /** 0..1 illuminated fraction */
  illumination: number;
  emoji: string;
}

export const PHASES: Record<PhaseId, { name: string; emoji: string; energy: string; ritual: string }> = {
  nueva: {
    name: "Luna nueva",
    emoji: "🌑",
    energy: "Siembra, silencio e intención. Un momento simbólico para empezar.",
    ritual: "Escribe tres intenciones en presente y guárdalas en un lugar especial.",
  },
  creciente: {
    name: "Luna creciente",
    emoji: "🌒",
    energy: "Impulso inicial: da el primer paso concreto hacia lo que sembraste.",
    ritual: "Elige una acción pequeña y realízala hoy mismo.",
  },
  "cuarto-creciente": {
    name: "Cuarto creciente",
    emoji: "🌓",
    energy: "Decisión y compromiso; aparecen retos que fortalecen tu propósito.",
    ritual: "Revisa tus intenciones y ajusta lo que no está alineado.",
  },
  "gibosa-creciente": {
    name: "Gibosa creciente",
    emoji: "🌔",
    energy: "Refinar, perfeccionar y confiar en el proceso.",
    ritual: "Visualiza durante cinco minutos cómo se siente tu meta cumplida.",
  },
  llena: {
    name: "Luna llena",
    emoji: "🌕",
    energy: "Culminación, emoción intensa y claridad. Celebra y suelta.",
    ritual: "Escribe lo que agradeces y lo que estás lista para dejar ir.",
  },
  "gibosa-menguante": {
    name: "Gibosa menguante",
    emoji: "🌖",
    energy: "Gratitud, compartir lo aprendido e integrar.",
    ritual: "Escribe una carta de gratitud (aunque no la envíes).",
  },
  "cuarto-menguante": {
    name: "Cuarto menguante",
    emoji: "🌗",
    energy: "Soltar, perdonar y limpiar espacios.",
    ritual: "Ordena un rincón de tu casa y nombra algo que liberas.",
  },
  menguante: {
    name: "Luna menguante",
    emoji: "🌘",
    energy: "Descanso, introspección y preparación para un nuevo ciclo.",
    ritual: "Duerme temprano y anota tus sueños al despertar.",
  },
};

function phaseIdFromAge(age: number): PhaseId {
  if (age < 1.84566) return "nueva";
  if (age < 5.53699) return "creciente";
  if (age < 9.22831) return "cuarto-creciente";
  if (age < 12.91963) return "gibosa-creciente";
  if (age < 16.61096) return "llena";
  if (age < 20.30228) return "gibosa-menguante";
  if (age < 23.99361) return "cuarto-menguante";
  if (age < 27.68493) return "menguante";
  return "nueva";
}

export function getMoonPhase(date: Date): MoonPhaseInfo {
  const days = (date.getTime() - REFERENCE_NEW_MOON) / 86400000;
  const age = ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const fraction = age / SYNODIC_MONTH;
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
  const id = phaseIdFromAge(age);
  return { id, name: PHASES[id].name, fraction, age, illumination, emoji: PHASES[id].emoji };
}

/** Next date (>= from) when the cycle fraction reaches `target` (0 new, 0.5 full). */
export function nextPhaseDate(from: Date, target: 0 | 0.5): Date {
  const { fraction } = getMoonPhase(from);
  let delta = target - fraction;
  if (delta <= 0) delta += 1;
  return new Date(from.getTime() + delta * SYNODIC_MONTH * 86400000);
}
