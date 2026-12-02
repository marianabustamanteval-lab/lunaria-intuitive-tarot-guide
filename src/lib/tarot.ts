export type Arcana = "mayor" | "menor";
export type Suit = "bastos" | "copas" | "espadas" | "oros";

export interface TarotCard {
  id: string;
  name: string;
  arcana: Arcana;
  suit?: Suit | undefined;
  number: number;
  numeral: string;
  glyph: string;
  keywords: string;
  upright: string;
  reversed: string;
}

export interface DrawnCard extends TarotCard {
  isReversed: boolean;
  position?: string | undefined;
}

const MAJORS: Array<[string, string, string, string, string]> = [
  // name, glyph, keywords, upright, reversed
  [
    "El Loco",
    "◌",
    "inicio · libertad · salto de fe",
    "Un comienzo abierto, espontaneidad y confianza en el camino aunque no lo veas completo.",
    "Imprudencia, miedo a empezar o huir hacia adelante sin mirar dónde pisas.",
  ],
  [
    "El Mago",
    "∞",
    "voluntad · habilidad · manifestación",
    "Tienes las herramientas que necesitas; es momento de enfocar tu intención y actuar.",
    "Talento disperso, manipulación o dudar de tu propia capacidad.",
  ],
  [
    "La Sacerdotisa",
    "☽",
    "intuición · misterio · saber interior",
    "Escucha el silencio: hay un conocimiento interno que pide paciencia y atención.",
    "Desconexión de tu intuición, secretos o ignorar señales internas.",
  ],
  [
    "La Emperatriz",
    "♀",
    "abundancia · creatividad · cuidado",
    "Fertilidad creativa, placer, conexión con el cuerpo y con lo que nutres.",
    "Bloqueo creativo, descuidarte o depender demasiado del cuidado ajeno.",
  ],
  [
    "El Emperador",
    "♂",
    "estructura · autoridad · límites",
    "Orden, estabilidad y liderazgo; poner límites sanos y construir bases firmes.",
    "Rigidez, control excesivo o falta de disciplina.",
  ],
  [
    "El Hierofante",
    "⚷",
    "tradición · aprendizaje · guía",
    "Sabiduría heredada, maestros, rituales y valores compartidos.",
    "Cuestionar normas, rebeldía o encontrar tu propio camino espiritual.",
  ],
  [
    "Los Enamorados",
    "♡",
    "elección · unión · valores",
    "Una conexión significativa o una decisión que refleja lo que realmente valoras.",
    "Desalineación, indecisión o un vínculo en desequilibrio.",
  ],
  [
    "El Carro",
    "➶",
    "determinación · avance · control",
    "Avanzar con voluntad, integrar fuerzas opuestas y dirigir tu rumbo.",
    "Falta de dirección, impulsividad o sentirte frenada.",
  ],
  [
    "La Fuerza",
    "∞",
    "valentía · compasión · temple",
    "Fuerza interior suave: dominar el miedo con paciencia y amor propio.",
    "Inseguridad, autocrítica o reacciones impulsivas.",
  ],
  [
    "El Ermitaño",
    "☆",
    "introspección · soledad · luz interior",
    "Un tiempo de retiro para escucharte y encontrar tus propias respuestas.",
    "Aislamiento excesivo, soledad no elegida o evitar mirar hacia dentro.",
  ],
  [
    "La Rueda de la Fortuna",
    "⊕",
    "ciclos · cambio · destino",
    "Las cosas giran: un nuevo ciclo, oportunidades y movimiento.",
    "Resistencia al cambio, sensación de mala racha o repetir ciclos.",
  ],
  [
    "La Justicia",
    "⚖",
    "verdad · equilibrio · causa y efecto",
    "Claridad, honestidad y decisiones justas; asumir responsabilidad.",
    "Injusticia, autoengaño o evitar las consecuencias.",
  ],
  [
    "El Colgado",
    "⊥",
    "pausa · perspectiva · entrega",
    "Detenerte para ver desde otro ángulo; soltar el control.",
    "Estancamiento, sacrificios sin sentido o resistencia a la pausa.",
  ],
  [
    "La Muerte",
    "✝",
    "transformación · final · renacimiento",
    "Un cierre necesario que abre espacio a algo nuevo. Rara vez es literal.",
    "Miedo a soltar, aferrarte a lo que ya terminó.",
  ],
  [
    "La Templanza",
    "⧖",
    "equilibrio · paciencia · alquimia",
    "Integración, moderación y sanar con calma.",
    "Desequilibrio, excesos o impaciencia.",
  ],
  [
    "El Diablo",
    "⛧",
    "apego · sombra · deseo",
    "Mirar tus ataduras, patrones y deseos con honestidad.",
    "Liberación, romper cadenas o reconocer un patrón dañino.",
  ],
  [
    "La Torre",
    "⚡",
    "revelación · ruptura · despertar",
    "Una verdad que sacude estructuras falsas; caos que libera.",
    "Evitar un cambio inevitable o una crisis interior más silenciosa.",
  ],
  [
    "La Estrella",
    "✦",
    "esperanza · sanación · inspiración",
    "Renovación, fe en el futuro y conexión con tu propósito.",
    "Desánimo, desconexión de la esperanza o dudar de ti.",
  ],
  [
    "La Luna",
    "☾",
    "ilusión · sueños · subconsciente",
    "Caminar entre lo incierto: emociones profundas, sueños e intuición.",
    "Claridad que emerge, miedos que se disipan o confusión persistente.",
  ],
  [
    "El Sol",
    "☉",
    "alegría · éxito · vitalidad",
    "Claridad, celebración y energía radiante.",
    "Alegría apagada temporalmente, optimismo excesivo o falta de confianza.",
  ],
  [
    "El Juicio",
    "♫",
    "despertar · llamado · renovación",
    "Un llamado interior a renacer y evaluar tu camino con honestidad.",
    "Autojuicio severo, dudas o ignorar tu llamado.",
  ],
  [
    "El Mundo",
    "◯",
    "plenitud · cierre · integración",
    "Un ciclo que se completa; logro, totalidad y celebración.",
    "Algo pendiente por cerrar o falta de sentido de logro.",
  ],
];

const ROMAN = [
  "0",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX",
  "XXI",
];

const RANKS = [
  "As",
  "Dos",
  "Tres",
  "Cuatro",
  "Cinco",
  "Seis",
  "Siete",
  "Ocho",
  "Nueve",
  "Diez",
  "Sota",
  "Caballero",
  "Reina",
  "Rey",
];
const RANK_NUMERAL = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "S", "C", "R", "K"];

export const SUITS: Record<Suit, { name: string; element: string; theme: string; glyph: string }> =
  {
    bastos: { name: "Bastos", element: "Fuego", theme: "pasión, acción y creatividad", glyph: "🜂" },
    copas: { name: "Copas", element: "Agua", theme: "emociones, vínculos e intuición", glyph: "🜄" },
    espadas: { name: "Espadas", element: "Aire", theme: "mente, verdad y conflictos", glyph: "🜁" },
    oros: {
      name: "Oros",
      element: "Tierra",
      theme: "dinero, cuerpo, trabajo y lo material",
      glyph: "🜃",
    },
  };

// [keywords, upright, reversed]
const MINORS: Record<Suit, Array<[string, string, string]>> = {
  bastos: [
    [
      "chispa · inspiración",
      "Una nueva idea o impulso creativo lleno de potencial.",
      "Falta de motivación o una idea que aún no despega.",
    ],
    [
      "planificación · visión",
      "Planear el futuro y decidir hacia dónde expandirte.",
      "Miedo a lo desconocido o planes sin acción.",
    ],
    [
      "expansión · horizonte",
      "Tus esfuerzos empiezan a mostrar frutos; mira lejos.",
      "Retrasos o falta de previsión.",
    ],
    [
      "celebración · hogar",
      "Alegría, estabilidad y momentos para celebrar.",
      "Tensiones en casa o celebraciones pospuestas.",
    ],
    [
      "competencia · fricción",
      "Conflictos o rivalidades que piden canalizar la energía.",
      "Evitar conflictos o tensión interna.",
    ],
    [
      "victoria · reconocimiento",
      "Reconocimiento público y confianza en tu avance.",
      "Inseguridad o necesidad excesiva de aprobación.",
    ],
    [
      "defensa · convicción",
      "Mantenerte firme en lo que crees.",
      "Sentirte abrumada o ceder por cansancio.",
    ],
    [
      "rapidez · movimiento",
      "Noticias, avances veloces y acción directa.",
      "Prisas, retrasos o frustración.",
    ],
    [
      "resiliencia · límite",
      "Casi lo logras: persevera, protege tu energía.",
      "Agotamiento o actitud defensiva.",
    ],
    [
      "carga · responsabilidad",
      "Llevas demasiado; revisa qué puedes soltar.",
      "Liberarte de cargas o delegar.",
    ],
    [
      "entusiasmo · exploración",
      "Curiosidad y ganas de descubrir algo nuevo.",
      "Ideas sin dirección o impaciencia.",
    ],
    [
      "aventura · impulso",
      "Pasión en movimiento, valentía y cambio.",
      "Impulsividad o energía dispersa.",
    ],
    [
      "confianza · magnetismo",
      "Calidez, determinación y carisma.",
      "Celos, inseguridad o exigencia.",
    ],
    [
      "liderazgo · visión",
      "Inspirar a otros y liderar con visión.",
      "Autoritarismo o expectativas muy altas.",
    ],
  ],
  copas: [
    [
      "amor · apertura",
      "Un nuevo comienzo emocional, amor y compasión.",
      "Emociones bloqueadas o amor propio pendiente.",
    ],
    [
      "unión · reciprocidad",
      "Conexión mutua, alianza o atracción.",
      "Desequilibrio en una relación.",
    ],
    [
      "amistad · celebración",
      "Comunidad, amistad y alegría compartida.",
      "Excesos o distanciamiento social.",
    ],
    [
      "apatía · contemplación",
      "Desconexión: hay algo que no estás viendo.",
      "Despertar a nuevas oportunidades.",
    ],
    [
      "pérdida · duelo",
      "Tristeza por lo perdido; aún queda algo valioso.",
      "Aceptación y sanación.",
    ],
    ["nostalgia · inocencia", "Recuerdos, infancia y ternura.", "Quedarte atrapada en el pasado."],
    [
      "ilusión · opciones",
      "Muchas posibilidades: distingue fantasía de realidad.",
      "Claridad sobre lo que realmente quieres.",
    ],
    ["partida · búsqueda", "Dejar atrás lo que ya no te llena.", "Miedo a irte o vagar sin rumbo."],
    ["satisfacción · deseo", "Gratitud y deseos cumplidos.", "Insatisfacción o materialismo."],
    [
      "armonía · plenitud",
      "Felicidad emocional y familia del alma.",
      "Desconexión en vínculos cercanos.",
    ],
    [
      "sensibilidad · mensaje",
      "Un mensaje emocional o creativo inesperado.",
      "Inmadurez emocional o bloqueo creativo.",
    ],
    [
      "romance · idealismo",
      "Propuestas, encanto y seguir al corazón.",
      "Expectativas poco realistas o cambios de ánimo.",
    ],
    [
      "empatía · intuición",
      "Compasión profunda y sabiduría emocional.",
      "Absorber emociones ajenas o descuidarte.",
    ],
    [
      "equilibrio emocional",
      "Calma, diplomacia y madurez emocional.",
      "Reprimir emociones o manipulación.",
    ],
  ],
  espadas: [
    [
      "claridad · verdad",
      "Una idea clara, una verdad que corta la confusión.",
      "Confusión o ideas mal expresadas.",
    ],
    [
      "indecisión · tregua",
      "Una decisión difícil que evitas tomar.",
      "Información que aparece y desbloquea.",
    ],
    [
      "dolor · desamor",
      "Una herida emocional que necesita ser reconocida.",
      "Recuperación y perdón.",
    ],
    [
      "descanso · pausa",
      "Recuperar fuerzas, meditar y descansar.",
      "Agotamiento o volver demasiado pronto.",
    ],
    [
      "conflicto · ego",
      "Ganar a cualquier precio puede costar demasiado.",
      "Reconciliación o soltar el resentimiento.",
    ],
    [
      "transición · viaje",
      "Dejar atrás lo turbulento hacia aguas calmas.",
      "Resistencia a seguir adelante.",
    ],
    ["estrategia · sigilo", "Actuar con astucia; revisa la honestidad.", "Confesión o autoengaño."],
    [
      "restricción · creencias",
      "Te sientes atrapada por pensamientos limitantes.",
      "Liberación mental.",
    ],
    [
      "ansiedad · preocupación",
      "Miedos nocturnos y pensamientos en bucle.",
      "Esperanza; los miedos pierden fuerza.",
    ],
    [
      "final · fondo",
      "Un cierre doloroso que marca el fin del ciclo.",
      "Recuperación y nuevo amanecer.",
    ],
    [
      "curiosidad · vigilancia",
      "Ideas nuevas, preguntas y ganas de aprender.",
      "Chismes o palabras precipitadas.",
    ],
    [
      "ambición · prisa",
      "Acción mental rápida y directa.",
      "Precipitación o falta de planificación.",
    ],
    ["independencia · lucidez", "Pensamiento claro, límites y honestidad.", "Frialdad o amargura."],
    ["autoridad intelectual", "Decisiones racionales y verdad.", "Abuso de poder o manipulación."],
  ],
  oros: [
    [
      "oportunidad · prosperidad",
      "Una oportunidad material o un nuevo proyecto concreto.",
      "Oportunidad perdida o mala planificación.",
    ],
    [
      "equilibrio · adaptabilidad",
      "Malabarear prioridades con flexibilidad.",
      "Desorganización o exceso de compromisos.",
    ],
    ["colaboración · oficio", "Trabajo en equipo y aprendizaje práctico.", "Falta de cooperación."],
    [
      "seguridad · control",
      "Ahorro y estabilidad; cuidado con aferrarte.",
      "Soltar control o gastos impulsivos.",
    ],
    ["escasez · aislamiento", "Dificultad material o sentirte fuera.", "Recuperación y apoyo."],
    [
      "generosidad · dar y recibir",
      "Compartir recursos con equilibrio.",
      "Deudas o desequilibrio al dar.",
    ],
    [
      "paciencia · inversión",
      "Resultados a largo plazo; evalúa tu progreso.",
      "Impaciencia o esfuerzo sin frutos.",
    ],
    [
      "maestría · dedicación",
      "Perfeccionar tu oficio con constancia.",
      "Perfeccionismo o falta de enfoque.",
    ],
    [
      "autosuficiencia · lujo",
      "Disfrutar de lo que has construido.",
      "Dependencia o exceso de trabajo.",
    ],
    ["legado · riqueza", "Estabilidad duradera y familia.", "Conflictos familiares o financieros."],
    [
      "estudio · ambición",
      "Aprender algo nuevo y práctico.",
      "Falta de progreso o procrastinación.",
    ],
    ["constancia · rutina", "Trabajo metódico y fiable.", "Estancamiento o aburrimiento."],
    [
      "cuidado práctico",
      "Nutrir, proveer y crear un hogar abundante.",
      "Descuidar tu bienestar por otros.",
    ],
    [
      "éxito · abundancia",
      "Seguridad, liderazgo y prosperidad.",
      "Obsesión con el dinero o rigidez.",
    ],
  ],
};

function buildDeck(): TarotCard[] {
  const majors: TarotCard[] = MAJORS.map(([name, glyph, keywords, upright, reversed], i) => ({
    id: `mayor-${i}`,
    name,
    arcana: "mayor",
    number: i,
    numeral: ROMAN[i] ?? String(i),
    glyph,
    keywords,
    upright,
    reversed,
  }));
  const minors: TarotCard[] = (Object.keys(MINORS) as Suit[]).flatMap((suit) =>
    MINORS[suit].map(([keywords, upright, reversed], i) => ({
      id: `${suit}-${i + 1}`,
      name: `${RANKS[i]} de ${SUITS[suit].name}`,
      arcana: "menor" as const,
      suit,
      number: i + 1,
      numeral: RANK_NUMERAL[i] ?? String(i + 1),
      glyph: SUITS[suit].glyph,
      keywords,
      upright,
      reversed,
    })),
  );
  return [...majors, ...minors];
}

export const TAROT_DECK: TarotCard[] = buildDeck();

function randomInt(max: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return (buf[0] ?? 0) % max;
}

export function drawCards(count: number, positions?: string[]): DrawnCard[] {
  const n = Math.max(1, Math.min(10, Math.floor(count)));
  const deck = [...TAROT_DECK];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const tmp = deck[i];
    const other = deck[j];
    if (!tmp || !other) continue;
    deck[i] = other;
    deck[j] = tmp;
  }
  return deck.slice(0, n).map((card, i) => ({
    ...card,
    isReversed: randomInt(100) < 30,
    position: positions?.[i],
  }));
}

/** Deterministic card for a given seed string (e.g. date + user id). */
export function cardForSeed(seed: string): DrawnCard {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const idx = Math.abs(h) % TAROT_DECK.length;
  const card = TAROT_DECK[idx];
  if (!card) throw new Error("El mazo está vacío");
  return { ...card, isReversed: Math.abs(h >> 8) % 5 === 0 };
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  positions: string[];
}

export const SPREADS: Spread[] = [
  {
    id: "una",
    name: "Una carta",
    description: "Un mensaje directo para hoy.",
    positions: ["Mensaje"],
  },
  {
    id: "tres",
    name: "Tres cartas",
    description: "Pasado, presente y tendencia.",
    positions: ["Pasado", "Presente", "Tendencia"],
  },
  {
    id: "decision",
    name: "Decisión",
    description: "Dos caminos y lo que necesitas saber.",
    positions: ["Camino A", "Camino B", "Lo que necesitas saber"],
  },
  {
    id: "cruz",
    name: "Cruz simple",
    description: "Situación, obstáculo, raíz, consejo y resultado posible.",
    positions: ["Situación", "Obstáculo", "Raíz", "Consejo", "Resultado posible"],
  },
];

export const TOPICS = ["General", "Amor", "Trabajo", "Decisiones", "Autoconocimiento"] as const;
