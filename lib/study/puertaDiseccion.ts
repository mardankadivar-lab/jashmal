// ─────────────────────────────────────────────────────────────────────────
//  LA PUERTA DE LA DISECCIÓN — quién recibe el bloque «Análisis del Midrash»
// ─────────────────────────────────────────────────────────────────────────
//
//  Este archivo existe para que la pregunta «¿lleva este estudio el bloque de
//  disección?» se responda UNA vez y en UN sitio. Antes se respondía dos veces
//  y de dos maneras distintas: el prompt lo pedía en un `else` (todo lo que no
//  fuera letras, midrash abierto o filosofía) y la medición lo esperaba en otro
//  `else` parecido pero no igual. De ahí salió la fuga: el bloque de seis
//  líneas se le pedía también al Talmud, al Zóhar, a la Jasidut, a la Mishná y
//  a los estudios de CONCEPTO, donde no hay ningún midrash abierto que disecar.
//
//  DICTAMEN DEL SOFER (2026-11-18). El criterio no es la categoría de Sefaria
//  ni si el texto cita midrashim: es si hay UN VERSÍCULO ABIERTO Y EN ESTUDIO.
//  La primera frase del método es su propia condición de entrada — «lee el
//  versículo SOLO, antes del midrash, y busca qué chirría». Donde no hay *el*
//  versículo, el paso de la grieta no tiene sobre qué ejecutarse, y el modelo
//  no deja el hueco vacío: FABRICA la grieta. Es decir, el mismo prompt que
//  protege al midrash en el Tanaj lo corrompe fuera del Tanaj, pidiéndole
//  justamente lo que la regla prohíbe en su propia lista: inventar un desajuste
//  donde no lo hay.
//
//  Por eso la única puerta es el Tanaj abierto como texto. Las razones de cada
//  exclusión, que no son de forma:
//   · Talmud — una suguiá cita diez versículos; el motor elegiría uno y le
//     buscaría la grieta: grieta elegida por el motor, no por el texto. Y la
//     agadá talmúdica no se articula sobre la grieta del versículo sino sobre la
//     costura de la suguiá. Merece un método PROPIO, que no existe todavía.
//   · Zóhar — el Zóhar YA ES el midrash del versículo. Pedirle disecar otro
//     midrash por dentro no enriquece: compite por el 12% del estudio, y
//     empuja a atribuirle a Bereshit Rabá una lectura que es del Zóhar.
//   · Jasidut — el aparato pregunta «¿qué grieta resuelve este midrash?»; un
//     maamar pide «¿qué necesita el rebe de este midrash?». El rebe a menudo lo
//     lee a contrapelo de su pshat (Mei HaShiloaj), así que disecarlo «bien»
//     produciría una lectura que contradice al autor que el lector vino a leer.
//   · Concepto — no hay texto abierto: ni versículo, ni grieta, ni ancla. Es el
//     único sitio donde el bloque es INDETECTABLEMENTE fabricable, porque la
//     comprobación de la palabra hebrea pasaría con cualquier palabra traída de
//     cualquier parte: no hay pasaje contra el que cotejarla.
//   · Mishná y Halajá — corpus halájico, no comentario de versículo.
//
//  NO se usa `disciplineFromRef(ref) === "tanakh"` como compuerta: ese mapa es
//  para las galaxias del cerebro y mete `Liturgy` dentro de `tanakh`, así que
//  una referencia del sidur abriría el bloque sobre una plegaria. El
//  instrumento correcto es `esRefDeTanaj`, que son literalmente los 39 libros.
//
//  Y un comentarista del Tanaj abierto por su propia puerta («Rashi on Genesis
//  1:1», un Targum) da `esRefDeTanaj === false` y por tanto NO entra. Es
//  deliberado, no un descuido: el objeto del estudio es la lectura de Rashi,
//  la misma lógica que la Jasidut.
// ─────────────────────────────────────────────────────────────────────────

import { esRefDeTanaj } from "@/lib/sources/tanajRef";
import { esRefDeMidrash } from "@/lib/sources/midrashRef";
import { esRefDeFilosofia } from "@/lib/sources/filosofiaRef";

/** Los modos de estudio del motor, tal como los recibe `buildSystemPrompt`. */
export type ModoEstudio = "text" | "concept" | "letter";

/**
 * ¿Se le pide a ESTE estudio el bloque de disección de seis líneas?
 *
 * Única puerta: un texto del Tanaj abierto como texto. Las dos negaciones
 * finales son redundantes hoy (ninguna obra de Midrash ni de Filosofía está
 * entre los 39 libros) y se escriben igual, porque son la intención y no deben
 * depender de que dos catálogos ajenos sigan sin solaparse.
 */
export function pideBloqueDiseccion(
  mode: ModoEstudio,
  ref: string | undefined | null
): boolean {
  if (mode !== "text") return false;
  if (!esRefDeTanaj(ref)) return false;
  if (esRefDeMidrash(ref)) return false;
  if (esRefDeFilosofia(ref)) return false;
  return true;
}

// ── LA PRUEBA DEL INCUMPLIMIENTO ──────────────────────────────────────────
//
// Una prohibición sin prueba es una sugerencia. Pero la cabecera sola no basta:
// a un modelo al que se le prohíbe «el bloque» le queda la salida de publicar
// las seis líneas SIN su cabecera, arrancando directo en «**La grieta.**». Así
// que la prueba es más ancha que la cabecera, y a la vez tiene un escalón de
// duda, porque «la grieta» y «lo que queda abierto» son español corriente y
// pueden aparecer en prosa legítima. En esta casa marcar como falso lo correcto
// cuesta más que dejar pasar un caso dudoso, así que:
//
//   · cabecera presente, o 3+ etiquetas  → INCUMPLIMIENTO (certeza)
//   · exactamente 2 etiquetas, sin cabecera → SOSPECHA (se registra, no cuenta)
//   · 0 o 1 etiqueta → LIMPIO
//
// El rótulo viejo «Midrash al desnudo» se mantiene en la alternancia a
// propósito: el modelo todavía puede producirlo, y si aparece es un doble
// incumplimiento — bloque prohibido Y rótulo coloquial, que está vetado en los
// estudios del sitio.

const CABECERA = /an[áa]lisis del midrash|midrash al desnudo/i;

/** Las seis etiquetas publicadas del bloque, cada una con su variante. */
const ETIQUETAS: { id: string; re: RegExp }[] = [
  { id: "grieta", re: /la grieta/i },
  { id: "cita", re: /lo que dice el midrash/i },
  { id: "emparejamiento", re: /la par[áa]bola y su aplicaci[óo]n|la escena y su giro/i },
  { id: "desajuste", re: /d[óo]nde no encaja/i },
  { id: "contrafactual", re: /qu[ée] se pierde sin/i },
  { id: "abierto", re: /lo que queda abierto/i },
];

/**
 * LA SALIDA LEGAL. Si el motor cree de buena fe que ahí sí corresponde disecar,
 * lo declara en una línea con fórmula fija en vez de colarlo. No es infracción:
 * es el dato que pedimos. Si esta nota aparece una y otra vez en folios de
 * Talmud, el propio motor nos está señalando dónde falta un método.
 */
const SALIDA_LEGAL = /nota de m[ée]todo: este midrash admite disecci[óo]n/i;

export type VeredictoDiseccion = "limpio" | "sospecha" | "incumplimiento";

export interface ReporteDiseccion {
  /** `limpio` | `sospecha` | `incumplimiento`, según la escala de arriba. */
  veredicto: VeredictoDiseccion;
  /** ¿Apareció el rótulo publicado del bloque? */
  cabecera: boolean;
  /** ¿Se usó el rótulo coloquial viejo, que además está vetado? */
  rotuloViejo: boolean;
  /** Las etiquetas de línea halladas, por su id. */
  etiquetas: string[];
  /** ¿Declaró la salida legal en vez de desplegar el bloque? */
  salidaLegal: boolean;
}

/**
 * Busca el bloque de disección en un estudio donde está PROHIBIDO. Síncrona,
 * sin red y sin tablas: no puede fallar ni hacer esperar a nadie.
 *
 * No juzga la calidad del bloque — para eso está `checkMidrashBlock`, que mide
 * el cumplimiento en la única puerta que sí lo pide. Aquí solo se pregunta si
 * el bloque está donde no debe.
 */
export function revisaDiseccionProhibida(estudio: string): ReporteDiseccion {
  const cabecera = CABECERA.test(estudio);
  const rotuloViejo = /midrash al desnudo/i.test(estudio);
  const etiquetas = ETIQUETAS.filter((e) => e.re.test(estudio)).map((e) => e.id);
  const salidaLegal = SALIDA_LEGAL.test(estudio);

  let veredicto: VeredictoDiseccion = "limpio";
  if (cabecera || etiquetas.length >= 3) veredicto = "incumplimiento";
  else if (etiquetas.length === 2) veredicto = "sospecha";

  return { veredicto, cabecera, rotuloViejo, etiquetas, salidaLegal };
}
