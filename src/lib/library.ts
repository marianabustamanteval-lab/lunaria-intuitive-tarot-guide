import type { ModeId } from "./modes";

export type LibraryCategory =
  | "manifestacion"
  | "tarot"
  | "astrologia"
  | "numerologia"
  | "suenos"
  | "espiritualidad"
  | "intuicion";

export const CATEGORIES: Array<{ id: LibraryCategory; name: string; glyph: string }> = [
  { id: "manifestacion", name: "Manifestación", glyph: "✧" },
  { id: "tarot", name: "Tarot", glyph: "✦" },
  { id: "astrologia", name: "Astrología", glyph: "☉" },
  { id: "numerologia", name: "Numerología", glyph: "∞" },
  { id: "suenos", name: "Sueños", glyph: "☾" },
  { id: "espiritualidad", name: "Espiritualidad", glyph: "◈" },
  { id: "intuicion", name: "Intuición", glyph: "◐" },
];

export interface Article {
  slug: string;
  category: LibraryCategory;
  title: string;
  summary: string;
  minutes: number;
  body: string;
}

const NOTE_MANIFEST =
  "> Nota de LUNARIA: la manifestación es una práctica de enfoque, intención y acción. No garantiza resultados ni reemplaza el esfuerzo, el contexto o la ayuda profesional. Su valor está en lo que te ayuda a clarificar y a hacer.";

export const ARTICLES: Article[] = [
  {
    slug: "metodo-369",
    category: "manifestacion",
    title: "El método 369",
    summary: "Escribir tu intención 3, 6 y 9 veces al día para mantener el enfoque.",
    minutes: 4,
    body: `## Qué es
El método 369 se popularizó en redes inspirándose en la fascinación de Nikola Tesla por los números 3, 6 y 9. No hay evidencia de que Tesla lo practicara: es una técnica moderna de **repetición y enfoque**.

## Cómo practicarlo
1. Elige **una sola intención** concreta y escríbela en presente y en positivo. *"Estoy disfrutando de un trabajo que me inspira."*
2. **Por la mañana**, escríbela 3 veces (la semilla).
3. **A media tarde**, 6 veces (el cultivo).
4. **Por la noche**, 9 veces (la entrega).
5. Repite durante 21 o 33 días, o hasta que sientas que la intención se ha integrado.

## Claves
- Escribe despacio y **siente** cada frase, no la copies en automático.
- Acompaña la práctica con **una acción real** por semana.
- Si aparece resistencia ("esto no es posible"), anótala: es información valiosa.

## Ejercicio
Escribe tu intención y, debajo, responde: *¿qué haría hoy la versión de mí que ya vive esto?*

${NOTE_MANIFEST}`,
  },
  {
    slug: "metodo-55x5",
    category: "manifestacion",
    title: "El método 55×5",
    summary: "Una afirmación escrita 55 veces durante 5 días seguidos.",
    minutes: 3,
    body: `## Qué es
Una práctica intensiva de cinco días: escribes la misma afirmación **55 veces al día** durante **5 días consecutivos**.

## Cómo practicarlo
1. Redacta una afirmación breve, en presente, con emoción: *"Me siento tranquila y segura en mi nuevo hogar."*
2. Elige un momento del día sin prisas.
3. Escríbela 55 veces, respirando entre frases.
4. Al quinto día, suelta: deja de obsesionarte con el resultado.

## Claves
- Si fallas un día, empieza de nuevo sin culpa.
- Observa cómo cambia tu emoción a lo largo de los días.
- La repetición ayuda a fijar el foco; la **acción** abre caminos.

${NOTE_MANIFEST}`,
  },
  {
    slug: "scripting",
    category: "manifestacion",
    title: "Scripting: escribir tu realidad",
    summary: "Narrar en pasado o presente cómo se siente tu deseo ya cumplido.",
    minutes: 4,
    body: `## Qué es
El *scripting* consiste en escribir, como si fuera un diario, un día de tu vida en el que tu deseo **ya es real**.

## Cómo practicarlo
1. Ponle fecha futura a la página.
2. Escribe en primera persona y en presente o pasado: *"Hoy desperté con luz entrando por la ventana de mi nuevo estudio..."*
3. Incluye **detalles sensoriales** y emociones.
4. Termina con gratitud.

## Variaciones
- **Carta del futuro**: tu yo de dentro de un año te escribe.
- **Conversación imaginaria**: escribe lo que te diría una amiga al felicitarte.

## Para profundizar
Después de escribir, subraya las acciones que aparecen en tu historia. Son pistas de pasos reales que puedes dar.

${NOTE_MANIFEST}`,
  },
  {
    slug: "visualizacion-creativa",
    category: "manifestacion",
    title: "Visualización creativa",
    summary: "Imaginar con todos los sentidos para entrenar el foco y la motivación.",
    minutes: 4,
    body: `## Qué es
Imaginar de forma vívida una escena deseada. La psicología del deporte usa visualizaciones para ensayar habilidades; aquí la usamos para **clarificar** y **motivarte**.

## Práctica guiada (5 minutos)
1. Siéntate cómoda y respira profundo tres veces.
2. Imagina una escena breve que confirme tu deseo cumplido.
3. Añade sonido, olor, temperatura, quién está contigo.
4. Siente la emoción en el pecho y quédate ahí unos segundos.
5. Visualiza también **un obstáculo** y cómo lo superas: esto hace la práctica más realista y útil.

${NOTE_MANIFEST}`,
  },
  {
    slug: "afirmaciones",
    category: "manifestacion",
    title: "Afirmaciones que sí resuenan",
    summary: "Cómo crear afirmaciones creíbles que no choquen con tu mente.",
    minutes: 3,
    body: `## La clave: credibilidad
Una afirmación que tu mente rechaza ("soy millonaria") puede generar más resistencia. Prueba **afirmaciones puente**:

- *"Estoy aprendiendo a..."*
- *"Me abro a la posibilidad de..."*
- *"Cada día me acerco un poco más a..."*

## Cómo crearlas
1. En presente y en positivo.
2. Cortas y con emoción.
3. Que puedas decirlas mirándote al espejo sin reírte.

## Rutina sugerida
Elige 3 afirmaciones, repítelas al despertar y antes de dormir, y regístralas en tu diario de LUNARIA.`,
  },
  {
    slug: "vision-board",
    category: "manifestacion",
    title: "Vision board",
    summary: "Un tablero visual de lo que quieres sentir y crear.",
    minutes: 3,
    body: `## Qué es
Un collage de imágenes, palabras y colores que representan tus metas y, sobre todo, **cómo quieres sentirte**.

## Cómo hacerlo
1. Define 3–5 áreas (amor, trabajo, cuerpo, creatividad, hogar).
2. Para cada área, elige imágenes que despierten emoción.
3. Añade palabras clave y una afirmación central.
4. Colócalo donde lo veas a diario.

## Consejo
Revisa tu tablero cada luna nueva: ¿sigue representándote? Cambiarlo también es crecer.`,
  },
  {
    slug: "metodo-almohada",
    category: "manifestacion",
    title: "El método de la almohada",
    summary: "Una intención escrita bajo la almohada antes de dormir.",
    minutes: 2,
    body: `## Cómo practicarlo
1. Antes de dormir, escribe tu intención en un papel, en presente.
2. Léela despacio tres veces y respira.
3. Dóblalo y colócalo bajo tu almohada.
4. Al despertar, anota cualquier sueño, emoción o idea.

## Por qué gusta
Los minutos antes de dormir son un momento de calma y receptividad. Es una forma simbólica de cerrar el día con intención.

${NOTE_MANIFEST}`,
  },
  {
    slug: "ley-atraccion-asuncion",
    category: "manifestacion",
    title: "Ley de atracción y ley de asunción",
    summary: "Dos filosofías populares, sus ideas y sus límites.",
    minutes: 5,
    body: `## Ley de atracción
Propone que los pensamientos y emociones "atraen" experiencias similares. Es una **creencia espiritual**, no una ley científica.

Lo útil: enfocarte en lo que quieres, cultivar gratitud y optimismo realista.
Lo que conviene evitar: culparte por lo que te pasa o creer que pensar es suficiente.

## Ley de asunción
Popularizada por Neville Goddard: vivir "como si" tu deseo ya fuera real, asumiendo el estado interno de quien ya lo tiene.

Lo útil: actuar desde la confianza, cambiar tu diálogo interno.
Lo que conviene evitar: ignorar señales reales o forzar situaciones con otras personas.

## Una mirada de LUNARIA
Ambas pueden ser herramientas de **enfoque y autoconfianza**. Combínalas siempre con acción, límites y autocompasión.

${NOTE_MANIFEST}`,
  },
  {
    slug: "gratitud-objetivos",
    category: "manifestacion",
    title: "Gratitud y objetivos con intención",
    summary: "Metas claras + gratitud diaria: la base de cualquier práctica.",
    minutes: 3,
    body: `## Gratitud
Anotar tres cosas por las que das gracias cada noche se asocia en investigaciones con mayor bienestar. Es la práctica más sencilla y poderosa.

## Objetivos con intención
1. **Qué**: tu meta concreta.
2. **Por qué**: la emoción que buscas.
3. **Cómo**: tres pasos pequeños.
4. **Cuándo**: una fecha flexible.

Usa la sección *Intenciones* de LUNARIA para seguir tu progreso.`,
  },
  {
    slug: "arcanos-mayores",
    category: "tarot",
    title: "Los 22 arcanos mayores",
    summary: "El viaje del Loco: grandes lecciones y arquetipos.",
    minutes: 6,
    body: `## El viaje del Loco
Los arcanos mayores narran un viaje simbólico de crecimiento: desde **El Loco (0)**, que salta a lo desconocido, hasta **El Mundo (XXI)**, la integración.

## Tres etapas
- **I–VII · El mundo exterior**: El Mago, La Sacerdotisa, La Emperatriz, El Emperador, El Hierofante, Los Enamorados, El Carro.
- **VIII–XIV · El mundo interior**: La Fuerza, El Ermitaño, La Rueda, La Justicia, El Colgado, La Muerte, La Templanza.
- **XV–XXI · El mundo espiritual**: El Diablo, La Torre, La Estrella, La Luna, El Sol, El Juicio, El Mundo.

## En una lectura
Cuando aparecen muchos arcanos mayores, se interpreta que el tema tiene un peso importante en tu proceso vital.

Puedes explorar cada carta en la sección **Tarot → Los 78 arcanos**.`,
  },
  {
    slug: "arcanos-menores",
    category: "tarot",
    title: "Los 56 arcanos menores",
    summary: "Cuatro palos, cuatro elementos y la vida cotidiana.",
    minutes: 5,
    body: `## Los palos
- **Bastos · Fuego**: pasión, creatividad, acción.
- **Copas · Agua**: emociones, amor, intuición.
- **Espadas · Aire**: mente, verdad, conflictos.
- **Oros · Tierra**: dinero, cuerpo, trabajo.

## Los números
As (inicio), Dos (elección), Tres (expansión), Cuatro (estabilidad), Cinco (conflicto), Seis (armonía), Siete (prueba), Ocho (movimiento), Nueve (culminación), Diez (cierre).

## Las figuras
Sota (aprendiz), Caballero (acción), Reina (madurez interior), Rey (dominio exterior).`,
  },
  {
    slug: "tiradas-tarot",
    category: "tarot",
    title: "Tiradas: de una a diez cartas",
    summary: "Cómo elegir una tirada y formular buenas preguntas.",
    minutes: 4,
    body: `## Formula bien tu pregunta
Prefiere preguntas abiertas: *"¿Qué necesito saber sobre...?"* en lugar de *"¿Va a volver?"*. El tarot funciona mejor como **espejo de reflexión** que como predicción.

## Tiradas
- **Una carta**: mensaje del día.
- **Tres cartas**: pasado · presente · tendencia; o situación · obstáculo · consejo.
- **Decisión**: camino A · camino B · lo que necesitas saber.
- **Cruz simple (5)**: situación, obstáculo, raíz, consejo, resultado posible.
- **Cruz celta (10)**: la tirada clásica para un análisis profundo.

## Cartas invertidas
Pueden indicar energía bloqueada, interiorizada o en exceso. No son "malas".`,
  },
  {
    slug: "historia-tarot",
    category: "tarot",
    title: "Historia y simbolismo del tarot",
    summary: "De juego de cartas renacentista a herramienta simbólica.",
    minutes: 4,
    body: `## Orígenes
El tarot surgió en la Italia del siglo XV como juego de cartas (*tarocchi*). Su uso esotérico se desarrolló en Francia en el siglo XVIII y se consolidó con el mazo **Rider-Waite-Smith** (1909), ilustrado por Pamela Colman Smith.

## Oráculos
A diferencia del tarot (78 cartas con estructura fija), los **oráculos** tienen número y temas libres: ángeles, animales, diosas, afirmaciones. Son más intuitivos y directos.

## Una mirada honesta
El tarot no predice el futuro con certeza. Es un lenguaje simbólico que puede ayudarte a reflexionar, ver otras perspectivas y escucharte.`,
  },
  {
    slug: "carta-astral",
    category: "astrologia",
    title: "Tu carta astral: Sol, Luna y Ascendente",
    summary: "El trío básico para empezar a leer tu mapa natal.",
    minutes: 5,
    body: `## Qué es
Una carta astral es un mapa del cielo en el momento y lugar exactos de tu nacimiento. Para calcularla con precisión necesitas **fecha, hora y lugar**.

## El trío esencial
- **Sol**: tu identidad central y propósito.
- **Luna**: tus emociones y necesidades íntimas.
- **Ascendente**: cómo te muestras y cómo inicias. Depende de la hora exacta.

## Planetas, signos y casas
- Los **planetas** son *qué* energía.
- Los **signos** son *cómo* se expresa.
- Las **casas** son *dónde* (área de vida).

## Las 12 casas
I identidad · II recursos · III comunicación · IV hogar · V creatividad y romance · VI rutina y salud · VII pareja · VIII transformación · IX filosofía y viajes · X carrera · XI comunidad · XII inconsciente.

> La astrología es un sistema simbólico, no una ciencia predictiva. Úsala como herramienta de reflexión.`,
  },
  {
    slug: "elementos-modalidades",
    category: "astrologia",
    title: "Elementos y modalidades",
    summary: "Fuego, Tierra, Aire y Agua; cardinal, fijo y mutable.",
    minutes: 3,
    body: `## Elementos
- **Fuego** (Aries, Leo, Sagitario): pasión y acción.
- **Tierra** (Tauro, Virgo, Capricornio): estabilidad y practicidad.
- **Aire** (Géminis, Libra, Acuario): ideas y conexión.
- **Agua** (Cáncer, Escorpio, Piscis): emoción e intuición.

## Modalidades
- **Cardinales**: inician.
- **Fijos**: sostienen.
- **Mutables**: adaptan.`,
  },
  {
    slug: "transitos-ciclos-lunares",
    category: "astrologia",
    title: "Tránsitos y ciclos lunares",
    summary: "Cómo los movimientos del cielo se usan como calendario simbólico.",
    minutes: 4,
    body: `## Tránsitos
Un tránsito es la posición actual de un planeta en relación con tu carta natal. Se interpretan como **temas** que se activan, no como destinos fijos.

## Mercurio retrógrado
Un periodo (3–4 veces al año) asociado simbólicamente a revisar, repensar y reconectar. Ideal para cerrar pendientes.

## El ciclo lunar
Cada 29,5 días la Luna completa su ciclo. Muchas personas lo usan como calendario de intención: **sembrar** en luna nueva, **actuar** en creciente, **celebrar** en llena y **soltar** en menguante. Consulta el **Calendario lunar** de LUNARIA.`,
  },
  {
    slug: "numero-de-vida",
    category: "numerologia",
    title: "Tu número de camino de vida",
    summary: "Cómo calcularlo y qué simboliza cada número.",
    minutes: 4,
    body: `## Cómo se calcula
Reduce por separado día, mes y año de nacimiento, súmalos y vuelve a reducir hasta un dígito (salvo 11, 22 y 33).

**Ejemplo**: 15/07/1990 → 1+5=6 · 7 · 1+9+9+0=19→1+9=10→1 · 6+7+1 = **14 → 5**.

## Significados breves
1 liderazgo · 2 cooperación · 3 expresión · 4 estructura · 5 libertad · 6 cuidado · 7 introspección · 8 poder personal · 9 compasión.

Usa la **Calculadora de numerología** de LUNARIA para ver el tuyo.`,
  },
  {
    slug: "numeros-maestros",
    category: "numerologia",
    title: "Números maestros: 11, 22 y 33",
    summary: "Vibraciones intensas que no se reducen.",
    minutes: 3,
    body: `- **11 · La iluminadora**: intuición elevada, inspiración, sensibilidad.
- **22 · La arquitecta**: capacidad de materializar grandes visiones.
- **33 · La maestra del amor**: servicio compasivo y enseñanza.

Se consideran "intensos": traen dones y también presión interna. Su sombra se trabaja con autocuidado.`,
  },
  {
    slug: "numeros-repetidos",
    category: "numerologia",
    title: "Números repetidos: 111, 222, 333...",
    summary: "Interpretaciones simbólicas de las secuencias que ves.",
    minutes: 3,
    body: `Ver números repetidos es muy común (nuestro cerebro detecta patrones). Muchas tradiciones les dan un sentido simbólico:

- **111**: nuevos comienzos, atención a tus pensamientos.
- **222**: equilibrio y confianza en el proceso.
- **333**: creatividad y apoyo.
- **444**: protección y bases sólidas.
- **555**: cambio en camino.
- **777**: sabiduría interior.
- **888**: abundancia y cosecha.
- **999**: cierre de ciclo.

> Útil como recordatorio para hacer una pausa y preguntarte: *¿en qué estaba pensando justo ahora?*`,
  },
  {
    slug: "interpretar-suenos",
    category: "suenos",
    title: "Cómo interpretar tus sueños",
    summary: "Un método personal en lugar de un diccionario rígido.",
    minutes: 5,
    body: `## Tus símbolos son tuyos
Un mismo símbolo significa cosas distintas para cada persona. Antes de buscar un significado "universal", pregúntate qué significa **para ti**.

## Método de 4 pasos
1. **Registra** el sueño al despertar, con detalles.
2. **Emoción**: ¿cómo te sentías en el sueño?
3. **Asociaciones**: ¿qué te recuerda cada elemento?
4. **Puente**: ¿dónde aparece esa emoción en tu vida actual?

## Sueños comunes (lecturas simbólicas frecuentes)
- **Caer**: pérdida de control, inseguridad.
- **Dientes que se caen**: preocupación por la imagen o cambios.
- **Agua**: emociones; su estado refleja tu clima emocional.
- **Ser perseguida**: algo que evitas enfrentar.
- **Casas**: tu mundo interior; cada habitación, una parte de ti.

> Los sueños no predicen el futuro. Si tienes pesadillas frecuentes o te afectan el descanso, consulta a una profesional de la salud.`,
  },
  {
    slug: "suenos-recurrentes",
    category: "suenos",
    title: "Sueños recurrentes y con personas",
    summary: "Qué puede significar soñar lo mismo o con alguien una y otra vez.",
    minutes: 4,
    body: `## Sueños recurrentes
Suelen aparecer en épocas de estrés o cuando hay un tema emocional sin resolver. Cuando cambia algo en tu vida, el sueño también suele cambiar.

## Soñar con alguien repetidamente
Normalmente habla más de **ti** que de esa persona: puede representar una cualidad que admiras, algo pendiente o simplemente lo presente que está en tus pensamientos. **No significa** que esa persona esté pensando en ti.

## Ejercicio
Escribe tres adjetivos de esa persona. ¿Qué parte de ti se identifica con ellos?`,
  },
  {
    slug: "fases-lunares-rituales",
    category: "espiritualidad",
    title: "Fases lunares y rituales simbólicos",
    summary: "Pequeños rituales para acompañar cada fase.",
    minutes: 4,
    body: `## Rituales sencillos
- **Luna nueva**: escribe intenciones; enciende una vela.
- **Creciente**: da un paso concreto.
- **Luna llena**: gratitud y soltar; carga tus cristales a la luz de la luna (práctica tradicional).
- **Menguante**: limpieza, descanso, cerrar ciclos.

Un ritual es un acto simbólico que te ayuda a **marcar un momento con intención**. Su poder está en el significado que tú le das.`,
  },
  {
    slug: "cristales",
    category: "espiritualidad",
    title: "Cristales y sus significados tradicionales",
    summary: "Amatista, cuarzo rosa, selenita y más.",
    minutes: 4,
    body: `Los significados de los cristales son **tradicionales y simbólicos**; no hay evidencia científica de efectos físicos. Muchas personas los usan como anclas de intención.

- **Amatista**: calma, intuición, descanso.
- **Cuarzo rosa**: amor propio, ternura.
- **Cuarzo cristal**: claridad, amplificar intención.
- **Selenita**: paz mental, limpieza energética.
- **Labradorita**: transformación, magia interior.
- **Obsidiana**: trabajo con la sombra, protección.
- **Citrino**: alegría, abundancia.
- **Piedra luna**: ciclos e intuición.

## Cómo usarlos
Elige uno, sostenlo, formula una intención y llévalo contigo como recordatorio.`,
  },
  {
    slug: "hierbas",
    category: "espiritualidad",
    title: "Hierbas y sus usos culturales",
    summary: "Lavanda, romero, salvia y otras plantas en distintas tradiciones.",
    minutes: 3,
    body: `- **Lavanda**: asociada a la calma y el descanso.
- **Romero**: tradicionalmente vinculado a la memoria y la protección.
- **Salvia**: usada en rituales de limpieza en varias culturas (respeta su origen ceremonial).
- **Manzanilla**: suavidad, serenidad.
- **Laurel**: victoria y deseos escritos en sus hojas.
- **Canela**: abundancia y calidez.

> Si vas a ingerir alguna planta, consulta antes a una profesional de la salud.`,
  },
  {
    slug: "meditacion",
    category: "espiritualidad",
    title: "Meditación para empezar",
    summary: "Tres prácticas de 5 minutos.",
    minutes: 3,
    body: `1. **Respiración 4-7-8**: inhala 4, sostén 7, exhala 8. Repite 4 veces.
2. **Escaneo corporal**: recorre tu cuerpo de pies a cabeza notando sensaciones.
3. **Luz lunar**: visualiza una luz plateada que entra por tu coronilla y llena tu cuerpo.

Constancia antes que duración: cinco minutos diarios valen más que una hora al mes.`,
  },
  {
    slug: "arquetipos-mitologia",
    category: "espiritualidad",
    title: "Mitología y arquetipos",
    summary: "Diosas, heroínas y figuras que viven en nosotras.",
    minutes: 4,
    body: `Carl Jung describió los **arquetipos** como patrones universales que aparecen en mitos, sueños y relatos.

- **La Doncella** (Perséfone): inicios, curiosidad.
- **La Madre** (Deméter): cuidado y abundancia.
- **La Sabia** (Hécate): intuición, umbrales, magia.
- **La Guerrera** (Atenea/Artemisa): estrategia, independencia.
- **La Amante** (Afrodita): placer, belleza, conexión.

## Ejercicio
¿Qué arquetipo domina tu vida hoy? ¿Cuál necesitas despertar?`,
  },
  {
    slug: "trabajo-con-la-sombra",
    category: "espiritualidad",
    title: "Trabajo con la sombra",
    summary: "Mirar con amor lo que escondemos de nosotras mismas.",
    minutes: 5,
    body: `## Qué es la sombra
Para Jung, la sombra son las partes de nosotras que rechazamos o no reconocemos. Integrarla nos hace más completas.

## Preguntas para empezar
- ¿Qué me irrita mucho de otras personas?
- ¿Qué emociones me cuesta permitirme?
- ¿Qué me enseñaron que "no estaba bien" ser?
- ¿Cuándo actúo desde el miedo a no ser querida?

## Cuidado
Este trabajo puede remover emociones intensas. Ve a tu ritmo y, si aparece algo doloroso o traumático, busca acompañamiento terapéutico profesional.`,
  },
  {
    slug: "intuicion-miedo-ansiedad-deseo",
    category: "intuicion",
    title: "Intuición, miedo, ansiedad o deseo",
    summary: "Cómo distinguir tu voz interior de otras voces.",
    minutes: 5,
    body: `## Intuición
Tranquila, breve, neutra. No grita ni insiste con urgencia. Suele sentirse en el cuerpo como certeza calmada.

## Miedo
Urgente, catastrófico, repetitivo. Habla de *qué pasaría si...* y contrae el cuerpo.

## Ansiedad
Ruido mental en bucle, a menudo sin un mensaje claro. Se acompaña de tensión, respiración corta o insomnio.

## Deseo
Entusiasmo, ilusión, a veces prisa. Dice *"quiero que sea así"*. No es malo, pero puede disfrazarse de intuición.

## Prueba rápida
Pregúntate: *si esto saliera mal, ¿seguiría sintiendo que es correcto?* Respira, espera un día, y observa qué voz permanece.

> Si la ansiedad es frecuente o intensa, hablar con una profesional de salud mental puede ayudarte mucho.`,
  },
  {
    slug: "desarrollar-intuicion",
    category: "intuicion",
    title: "Desarrollar tu intuición",
    summary: "Ejercicios diarios para escucharte mejor.",
    minutes: 4,
    body: `1. **Pausa de 3 respiraciones** antes de decidir algo pequeño.
2. **Diario de corazonadas**: anota tus primeras impresiones y revisa después cuáles fueron acertadas.
3. **Escaneo corporal**: ¿qué parte de tu cuerpo se expande o se contrae ante cada opción?
4. **Silencio**: 10 minutos al día sin pantallas.
5. **Carta del día**: sácala, mira la imagen y escribe qué te dice antes de leer su significado.`,
  },
  {
    slug: "autoestima-limites",
    category: "intuicion",
    title: "Autoestima y límites",
    summary: "Decir no con amor y confiar en ti misma.",
    minutes: 4,
    body: `## Autoestima
No es sentirte genial todo el tiempo, sino tratarte con respeto incluso cuando fallas.

## Límites
Un límite expresa lo que tú harás, no controla lo que hará la otra persona: *"Si me hablas así, me iré de la conversación."*

## Ejercicio
Escribe tres situaciones donde dijiste sí queriendo decir no. Para cada una, redacta cómo te gustaría responder la próxima vez.`,
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}


/** Which LUNARIA mode is the best guide for each library category. */
export function modeForCategory(category: LibraryCategory): ModeId {
  if (category === "manifestacion") return "manifestadora";
  if (category === "tarot") return "tarotista";
  if (category === "intuicion") return "guia";
  return "maestra";
}

export function categoryName(category: LibraryCategory): string {
  return CATEGORIES.find((c) => c.id === category)?.name ?? category;
}
