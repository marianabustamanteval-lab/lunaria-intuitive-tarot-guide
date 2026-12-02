export const DAILY_QUESTIONS = [
  "¿Qué parte de ti está pidiendo más ternura hoy?",
  "Si confiaras plenamente en ti, ¿qué harías distinto esta semana?",
  "¿Qué historia sobre ti misma estás lista para reescribir?",
  "¿Qué te hace sentir en casa dentro de tu propio cuerpo?",
  "¿Qué deseo has silenciado por miedo a no merecerlo?",
  "¿A quién necesitas perdonar, incluida tú?",
  "¿Qué señal te ha estado mostrando la vida últimamente?",
  "¿Qué estás sosteniendo que ya no te pertenece?",
  "¿Cómo sería tu día ideal, contado en presente?",
  "¿Qué emoción evitaste sentir esta semana?",
  "¿Qué aprendiste de tu última decepción?",
  "¿Qué límite necesitas poner con amor?",
  "¿En qué momento de hoy te sentiste más tú?",
  "¿Qué te diría tu yo de dentro de cinco años?",
  "¿Qué pequeña magia puedes regalarte hoy?",
  "¿Qué patrón se repite en tus relaciones y qué te enseña?",
  "¿Qué intención quieres sembrar con la próxima luna nueva?",
  "¿Qué agradeces que hace un año solo era un deseo?",
  "¿Dónde sientes el miedo en tu cuerpo, y qué necesita?",
  "¿Qué te inspira tanto que pierdes la noción del tiempo?",
  "¿Qué conversación pendiente te daría paz?",
];

export const CRYSTALS = [
  {
    name: "Amatista",
    meaning: "Tradicionalmente asociada a la calma, la intuición y el descanso.",
  },
  { name: "Cuarzo rosa", meaning: "Simboliza el amor propio, la ternura y la reconciliación." },
  { name: "Cuarzo cristal", meaning: "Considerado amplificador de intención y claridad." },
  { name: "Selenita", meaning: "Asociada a la luz lunar, la limpieza y la paz mental." },
  {
    name: "Labradorita",
    meaning: "Simboliza la magia interior, la protección y la transformación.",
  },
  { name: "Piedra luna", meaning: "Vinculada a los ciclos, lo femenino y la intuición." },
  { name: "Obsidiana", meaning: "Asociada al trabajo con la sombra y la protección." },
  { name: "Citrino", meaning: "Simboliza la abundancia, la alegría y la confianza." },
  { name: "Lapislázuli", meaning: "Tradicionalmente vinculado a la verdad y la expresión." },
  { name: "Turmalina negra", meaning: "Asociada a la protección y el enraizamiento." },
];

export const AFFIRMATIONS = [
  "Merezco ocupar espacio y brillar a mi manera.",
  "Confío en el ritmo de mi vida.",
  "Mi intuición es una brújula que aprendo a escuchar.",
  "Suelto lo que no puedo controlar y me enfoco en lo que sí.",
  "Soy suficiente tal como soy hoy.",
  "Elijo pensamientos que me acercan a la vida que deseo.",
  "Mis límites son una forma de amor propio.",
  "Estoy abierta a recibir lo bueno.",
  "Cada día me conozco un poco más y me gusta lo que descubro.",
  "Mi calma es mi poder.",
];

export function daySeed(date = new Date()): number {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(d.getTime() / 86400000);
}

export function pickDaily<T>(list: T[], date = new Date(), offset = 0): T {
  const seed = daySeed(date) + offset;
  const item = list[((seed % list.length) + list.length) % list.length];
  if (item === undefined) throw new Error("No hay contenido diario");
  return item;
}

export function greetingFor(date = new Date()): string {
  const h = date.getHours();
  if (h < 6) return "Hola, alma nocturna";
  if (h < 12) return "Buenos días";
  if (h < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function localISODate(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
