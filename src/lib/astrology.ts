export type Element = "Fuego" | "Tierra" | "Aire" | "Agua";

export interface ZodiacSign {
  id: string;
  name: string;
  symbol: string;
  dates: string;
  start: [number, number]; // month, day
  element: Element;
  modality: "Cardinal" | "Fijo" | "Mutable";
  ruler: string;
  keywords: string;
  light: string;
  shadow: string;
}

export const SIGNS: ZodiacSign[] = [
  { id: "aries", name: "Aries", symbol: "♈", dates: "21 mar – 19 abr", start: [3, 21], element: "Fuego", modality: "Cardinal", ruler: "Marte", keywords: "iniciativa · coraje · impulso", light: "Valiente, directa, pionera y llena de energía.", shadow: "Impaciente, impulsiva, a veces poco diplomática." },
  { id: "tauro", name: "Tauro", symbol: "♉", dates: "20 abr – 20 may", start: [4, 20], element: "Tierra", modality: "Fijo", ruler: "Venus", keywords: "estabilidad · placer · constancia", light: "Leal, sensual, paciente y práctica.", shadow: "Terca, posesiva, resistente al cambio." },
  { id: "geminis", name: "Géminis", symbol: "♊", dates: "21 may – 20 jun", start: [5, 21], element: "Aire", modality: "Mutable", ruler: "Mercurio", keywords: "curiosidad · palabra · versatilidad", light: "Ingeniosa, comunicativa, adaptable.", shadow: "Dispersa, inquieta, indecisa." },
  { id: "cancer", name: "Cáncer", symbol: "♋", dates: "21 jun – 22 jul", start: [6, 21], element: "Agua", modality: "Cardinal", ruler: "Luna", keywords: "hogar · emoción · cuidado", light: "Protectora, intuitiva, profundamente afectiva.", shadow: "Susceptible, cambiante, a la defensiva." },
  { id: "leo", name: "Leo", symbol: "♌", dates: "23 jul – 22 ago", start: [7, 23], element: "Fuego", modality: "Fijo", ruler: "Sol", keywords: "brillo · corazón · creatividad", light: "Generosa, cálida, creativa y leal.", shadow: "Orgullosa, necesitada de reconocimiento." },
  { id: "virgo", name: "Virgo", symbol: "♍", dates: "23 ago – 22 sep", start: [8, 23], element: "Tierra", modality: "Mutable", ruler: "Mercurio", keywords: "servicio · detalle · salud", light: "Analítica, servicial, organizada.", shadow: "Autocrítica, perfeccionista, preocupada." },
  { id: "libra", name: "Libra", symbol: "♎", dates: "23 sep – 22 oct", start: [9, 23], element: "Aire", modality: "Cardinal", ruler: "Venus", keywords: "armonía · belleza · vínculos", light: "Diplomática, justa, encantadora.", shadow: "Indecisa, complaciente, evita conflictos." },
  { id: "escorpio", name: "Escorpio", symbol: "♏", dates: "23 oct – 21 nov", start: [10, 23], element: "Agua", modality: "Fijo", ruler: "Plutón / Marte", keywords: "intensidad · transformación · misterio", light: "Profunda, magnética, resiliente.", shadow: "Celosa, controladora, desconfiada." },
  { id: "sagitario", name: "Sagitario", symbol: "♐", dates: "22 nov – 21 dic", start: [11, 22], element: "Fuego", modality: "Mutable", ruler: "Júpiter", keywords: "aventura · fe · expansión", light: "Optimista, libre, filosófica.", shadow: "Imprudente, impaciente, poco comprometida." },
  { id: "capricornio", name: "Capricornio", symbol: "♑", dates: "22 dic – 19 ene", start: [12, 22], element: "Tierra", modality: "Cardinal", ruler: "Saturno", keywords: "ambición · estructura · madurez", light: "Disciplinada, responsable, perseverante.", shadow: "Rígida, fría, exigente consigo misma." },
  { id: "acuario", name: "Acuario", symbol: "♒", dates: "20 ene – 18 feb", start: [1, 20], element: "Aire", modality: "Fijo", ruler: "Urano / Saturno", keywords: "originalidad · libertad · comunidad", light: "Visionaria, independiente, humanitaria.", shadow: "Distante, terca, impredecible." },
  { id: "piscis", name: "Piscis", symbol: "♓", dates: "19 feb – 20 mar", start: [2, 19], element: "Agua", modality: "Mutable", ruler: "Neptuno / Júpiter", keywords: "sensibilidad · sueño · compasión", light: "Empática, imaginativa, espiritual.", shadow: "Evasiva, confundida, absorbe emociones ajenas." },
];

export function sunSignFor(isoDate: string): ZodiacSign | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return null;
  const month = Number(m[2]);
  const day = Number(m[3]);
  const value = month * 100 + day;
  // Walk signs sorted by start date; capricorn wraps the year end.
  const sorted = [...SIGNS].sort((a, b) => a.start[0] * 100 + a.start[1] - (b.start[0] * 100 + b.start[1]));
  let result: ZodiacSign | null = sorted[sorted.length - 1] ?? null; // capricornio for early January
  for (const s of sorted) {
    if (value >= s.start[0] * 100 + s.start[1]) result = s;
  }
  return result;
}

export const ELEMENTS: Record<Element, { glyph: string; essence: string }> = {
  Fuego: { glyph: "🜂", essence: "Acción, pasión, entusiasmo y voluntad." },
  Tierra: { glyph: "🜃", essence: "Estabilidad, cuerpo, practicidad y paciencia." },
  Aire: { glyph: "🜁", essence: "Mente, comunicación, ideas y conexión." },
  Agua: { glyph: "🜄", essence: "Emoción, intuición, empatía y profundidad." },
};

export function elementCompatibility(a: ZodiacSign, b: ZodiacSign): { score: number; text: string } {
  if (a.element === b.element)
    return { score: 85, text: `Comparten el elemento ${a.element}: se entienden de forma natural, aunque pueden potenciar los mismos excesos.` };
  const pair = [a.element, b.element].sort().join("-");
  const map: Record<string, { score: number; text: string }> = {
    "Aire-Fuego": { score: 80, text: "El aire aviva el fuego: inspiración mutua, energía y conversación chispeante." },
    "Agua-Tierra": { score: 80, text: "El agua nutre la tierra: seguridad emocional, ternura y construcción a largo plazo." },
    "Fuego-Tierra": { score: 55, text: "El fuego quiere ir rápido y la tierra paso a paso: se complementan si respetan sus ritmos." },
    "Agua-Fuego": { score: 50, text: "Pasión intensa que puede generar vapor: requiere cuidado emocional y paciencia." },
    "Aire-Tierra": { score: 50, text: "Ideas y realismo: pueden construir juntos si valoran sus diferencias." },
    "Agua-Aire": { score: 55, text: "Mente y emoción: aprenden mucho uno del otro si se comunican con ternura." },
  };
  return map[pair] ?? { score: 60, text: "Una combinación con matices propios." };
}

export const PLANETS: Array<{ name: string; glyph: string; meaning: string }> = [
  { name: "Sol", glyph: "☉", meaning: "Identidad, propósito y vitalidad." },
  { name: "Luna", glyph: "☽", meaning: "Emociones, necesidades y mundo interior." },
  { name: "Mercurio", glyph: "☿", meaning: "Mente, comunicación y aprendizaje." },
  { name: "Venus", glyph: "♀", meaning: "Amor, placer, belleza y valores." },
  { name: "Marte", glyph: "♂", meaning: "Acción, deseo y energía." },
  { name: "Júpiter", glyph: "♃", meaning: "Expansión, fe y abundancia." },
  { name: "Saturno", glyph: "♄", meaning: "Estructura, límites y madurez." },
  { name: "Urano", glyph: "♅", meaning: "Cambio, libertad y originalidad." },
  { name: "Neptuno", glyph: "♆", meaning: "Sueños, espiritualidad e intuición." },
  { name: "Plutón", glyph: "♇", meaning: "Transformación, poder y renacimiento." },
];
