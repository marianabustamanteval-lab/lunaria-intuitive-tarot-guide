const MASTER = new Set([11, 22, 33]);

export function reduceNumber(n: number, keepMaster = true): number {
  let v = Math.abs(n);
  while (v > 9 && !(keepMaster && MASTER.has(v))) {
    v = String(v)
      .split("")
      .reduce((a, d) => a + Number(d), 0);
  }
  return v;
}

/** Life path: reduce day, month and year separately, then sum and reduce (keeps master numbers). */
export function lifePathNumber(isoDate: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return null;
  const [, y, mo, d] = m;
  const total = reduceNumber(Number(d)) + reduceNumber(Number(mo)) + reduceNumber(Number(y));
  return reduceNumber(total);
}

const LETTER_VALUES: Record<string, number> = {};
"abcdefghijklmnopqrstuvwxyz".split("").forEach((c, i) => {
  LETTER_VALUES[c] = (i % 9) + 1;
});
LETTER_VALUES["ñ"] = 5; // ñ treated as n (5)

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

function normalizeName(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/ñ/g, "ñ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split("")
    .filter((c) => c in LETTER_VALUES);
}

function sumLetters(letters: string[]): number {
  return letters.reduce((a, c) => a + (LETTER_VALUES[c] ?? 0), 0);
}

/** Expression / destiny number (Pythagorean, all letters). */
export function expressionNumber(name: string): number | null {
  const letters = normalizeName(name);
  if (!letters.length) return null;
  return reduceNumber(sumLetters(letters));
}

/** Soul urge (vowels). */
export function soulUrgeNumber(name: string): number | null {
  const letters = normalizeName(name).filter((c) => VOWELS.has(c));
  if (!letters.length) return null;
  return reduceNumber(sumLetters(letters));
}

/** Personality (consonants). */
export function personalityNumber(name: string): number | null {
  const letters = normalizeName(name).filter((c) => !VOWELS.has(c));
  if (!letters.length) return null;
  return reduceNumber(sumLetters(letters));
}

/** Personal year: birth day + birth month + current year, reduced to 1-9. */
export function personalYearNumber(isoDate: string, year: number): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return null;
  const total = reduceNumber(Number(m[3])) + reduceNumber(Number(m[2])) + reduceNumber(year);
  return reduceNumber(total, false);
}

export const NUMBER_MEANINGS: Record<number, { title: string; essence: string; light: string; shadow: string }> = {
  1: { title: "La iniciadora", essence: "Independencia, liderazgo y comienzos.", light: "Valentía, originalidad, iniciativa.", shadow: "Terquedad, impaciencia, soledad autoimpuesta." },
  2: { title: "La conciliadora", essence: "Cooperación, sensibilidad y vínculos.", light: "Empatía, diplomacia, intuición.", shadow: "Dependencia, indecisión, hipersensibilidad." },
  3: { title: "La creadora", essence: "Expresión, alegría y comunicación.", light: "Creatividad, carisma, optimismo.", shadow: "Dispersión, superficialidad, autoexigencia." },
  4: { title: "La constructora", essence: "Estructura, disciplina y estabilidad.", light: "Constancia, confianza, orden.", shadow: "Rigidez, control, miedo al cambio." },
  5: { title: "La exploradora", essence: "Libertad, cambio y experiencia.", light: "Adaptabilidad, curiosidad, magnetismo.", shadow: "Inquietud, excesos, inconstancia." },
  6: { title: "La cuidadora", essence: "Amor, responsabilidad y armonía.", light: "Compasión, belleza, protección.", shadow: "Sobreprotección, sacrificio excesivo, perfeccionismo." },
  7: { title: "La buscadora", essence: "Introspección, sabiduría y espiritualidad.", light: "Profundidad, análisis, intuición.", shadow: "Aislamiento, desconfianza, frialdad." },
  8: { title: "La realizadora", essence: "Poder personal, logro y abundancia.", light: "Ambición, gestión, resiliencia.", shadow: "Materialismo, control, dureza." },
  9: { title: "La sabia humanitaria", essence: "Compasión universal y cierre de ciclos.", light: "Generosidad, idealismo, sabiduría.", shadow: "Resentimiento, dificultad para soltar, desgaste." },
  11: { title: "Maestro 11 · La iluminadora", essence: "Intuición elevada e inspiración.", light: "Sensibilidad espiritual, visión, inspiración.", shadow: "Ansiedad, nerviosismo, dudas sobre sí misma." },
  22: { title: "Maestro 22 · La arquitecta", essence: "Materializar grandes visiones.", light: "Visión práctica, liderazgo, construcción.", shadow: "Presión interna, miedo a fallar." },
  33: { title: "Maestro 33 · La maestra del amor", essence: "Servicio compasivo y enseñanza.", light: "Amor incondicional, guía, sanación.", shadow: "Cargar con todo, martirio." },
};

export const PERSONAL_YEAR: Record<number, string> = {
  1: "Año de siembra: nuevos comienzos, intención y valentía.",
  2: "Año de paciencia: vínculos, cooperación y escucha.",
  3: "Año de expresión: creatividad, vida social y alegría.",
  4: "Año de bases: trabajo, orden y constancia.",
  5: "Año de cambio: movimiento, libertad y sorpresas.",
  6: "Año del hogar: amor, responsabilidades y cuidado.",
  7: "Año de introspección: estudio, espiritualidad y pausa.",
  8: "Año de cosecha: logros, dinero y poder personal.",
  9: "Año de cierre: soltar, perdonar y preparar lo nuevo.",
};

export const ANGEL_NUMBERS: Record<string, string> = {
  "000": "Potencial puro y un nuevo ciclo. Un recordatorio de conexión con el todo.",
  "111": "Atención a tus pensamientos: se asocia con nuevos comienzos e intención.",
  "222": "Equilibrio y confianza en el proceso; cooperación y paciencia.",
  "333": "Expresión creativa y apoyo; se asocia con guías y crecimiento.",
  "444": "Protección y estabilidad; vas construyendo bases sólidas.",
  "555": "Cambio en camino; invita a soltar y adaptarte con valentía.",
  "666": "Reequilibrar lo material y lo espiritual; volver a tu centro.",
  "777": "Sabiduría interior, aprendizaje y alineación espiritual.",
  "888": "Abundancia y cosecha; flujo de energía y recompensas del esfuerzo.",
  "999": "Cierre de un ciclo; momento de soltar para abrir espacio.",
  "1111": "Portal simbólico de intención: observa qué deseas en ese momento.",
  "1212": "Confianza en tu camino y en el crecimiento que viene.",
};
