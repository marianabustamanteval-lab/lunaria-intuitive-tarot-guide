export type ModeId = "amiga" | "tarotista" | "manifestadora" | "guia" | "maestra";

export interface LunariaMode {
  id: ModeId;
  name: string;
  short: string;
  description: string;
  glyph: string;
  greeting: string;
  suggestions: string[];
}

export const MODES: LunariaMode[] = [
  {
    id: "amiga",
    name: "La amiga",
    short: "Amiga",
    description: "Escucha, conversa y te acompaña con cariño y honestidad.",
    glyph: "☾",
    greeting: "Estoy aquí. Cuéntame qué hay en tu corazón hoy.",
    suggestions: [
      "Necesito un consejo sobre una situación sentimental",
      "Hoy me siento un poco perdida, ¿hablamos?",
      "¿Cómo puedo aprender a confiar en mí misma?",
    ],
  },
  {
    id: "tarotista",
    name: "La tarotista",
    short: "Tarotista",
    description: "Lecturas simbólicas interactivas y el lenguaje de los 78 arcanos.",
    glyph: "✦",
    greeting: "Baraja tu pregunta en silencio. Cuando quieras, sacamos cartas.",
    suggestions: [
      "Hazme una tirada de tres cartas sobre mi trabajo",
      "¿Qué significa La Torre al revés?",
      "Sácame una carta para la energía de hoy",
    ],
  },
  {
    id: "manifestadora",
    name: "La manifestadora",
    short: "Manifestadora",
    description: "Métodos de manifestación, intención clara y pasos concretos.",
    glyph: "✧",
    greeting: "Hablemos de lo que quieres crear, y de cómo darle forma con intención.",
    suggestions: [
      "¿Cómo puedo empezar a manifestar?",
      "Explícame el método 369 paso a paso",
      "¿Qué método de manifestación me recomiendas?",
    ],
  },
  {
    id: "guia",
    name: "La guía interior",
    short: "Guía interior",
    description: "Intuición, emociones, patrones y autoconocimiento profundo.",
    glyph: "◐",
    greeting: "Respira. Vamos a escuchar lo que tu voz interior intenta decirte.",
    suggestions: [
      "¿Cómo distingo mi intuición del miedo?",
      "¿Cómo puedo desarrollar mi intuición?",
      "Hazme preguntas profundas para conocerme mejor",
    ],
  },
  {
    id: "maestra",
    name: "La maestra mística",
    short: "Maestra mística",
    description: "Astrología, numerología, sueños, cristales y simbolismo.",
    glyph: "✶",
    greeting: "Hay todo un universo de símbolos por descubrir. ¿Por dónde empezamos?",
    suggestions: [
      "¿Qué significa ver el 444 a menudo?",
      "¿Qué significa soñar con alguien repetidamente?",
      "Explícame qué es el ascendente",
    ],
  },
];

export function getMode(id: string | null | undefined): LunariaMode {
  const mode = MODES.find((m) => m.id === id) ?? MODES[0];
  if (!mode) throw new Error("No hay modos disponibles");
  return mode;
}

export function isModeId(id: unknown): id is ModeId {
  return typeof id === "string" && MODES.some((m) => m.id === id);
}
