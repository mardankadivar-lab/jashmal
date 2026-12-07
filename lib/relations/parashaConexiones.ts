// Las fuentes que Sefaria elige para una parashá: Talmud, Midrash,
// comentaristas, libros de las mitzvot, Jasidut, Cabalá, Musar y filosofía
// judía.
//
// Salen del topic de la parashá (`/api/v2/topics/parashat-…?with_refs=1`):
// unas diez curadas a mano (con `curatedPrimacy`) y decenas más ordenadas por
// relevancia (`pr`). Las usan dos sitios: la caja «Parashá de la semana»
// (chips que abren la fuente al lado) y el motor, que las recibe como material
// en el estudio profundo de cualquier versículo de la Torá.
//
// Lo que NO entra, y por qué:
// · Las hojas de usuarios (`is_sheet`): son de quien las escribió, no fuentes.
// · El texto de la Torá (la propia parashá y sus vecinas): ya está en pantalla.
// · Cualquier otro VERSÍCULO del Tanaj: no es una de nuestras estanterías de
//   conexión, y la haftará tiene su propia fila. Ojo: lo que queda fuera es el
//   versículo, no su comentario. Rashi o el Ramban sobre un versículo de otra
//   parashá, o de los Profetas, SÍ entran como comentaristas: lo que se
//   estudia es el comentario, no el versículo.
// · TODO LO MODERNO. Criterio, en este orden:
//     1. Si alguna categoría de Sefaria contiene «Modern» («Modern Commentary
//        on Tanakh», «Modern Commentary on Talmud», «Jewish Thought › Modern»,
//        «Musar › Modern»), fuera. Así caen los ensayos de Jonathan Sacks,
//        Steinsaltz y Kehati.
//        EXCEPCIÓN (decisión de la gerencia, 2026-12-07): el Rav Kook. Sefaria
//        cataloga sus obras como «Jewish Thought › Modern › Rav Kook», pero
//        con el mismo principio por el que la Cabalá del siglo XX es
//        tradición, sus obras (Orot, Orot HaKodesh, Orot HaTeshuvá…) entran,
//        como filosofía judía. Lo que NO entra de esa categoría son los
//        comentarios de otros SOBRE él («Footnotes on Orot», «Commentary on
//        … Arpilei Tohar»): su título lleva « on ».
//     2. Red de seguridad por fecha: si la obra es de 1945 en adelante
//        (`comp_date` del topic, o `compDate` del índice) y NO es Cabalá,
//        Jasidut, Musar ni del Rav Kook, fuera. La fecha caza lo
//        contemporáneo que Sefaria no haya rotulado como moderno.
//     3. La Cabalá, la Jasidut y el Musar NO pasan por la red de fecha. El
//        Baal HaSulam (Talmud Eser HaSefirot, Perush HaSulam: 1930-1953), la
//        Jasidut del siglo XX (Shem MiShmuel, Netivot Shalom) y el Musar del
//        siglo XX son nuestra tradición, no comentario moderno (lo que Sefaria
//        rotula «Musar › Modern» sigue cayendo por la regla 1).
//     4. Sin fecha no se adivina: una obra de filosofía judía o de Musar que
//        no trae `comp_date` en el topic se busca en el índice de Sefaria
//        (`compDate`); si tampoco está ahí, se queda fuera.
//   Lo que queda de 1900 a 1944 fuera de esas estanterías (Meshej Jojmá,
//   Torá Temimá) se queda: son ajaronim clásicos, no ensayo contemporáneo.
// · Las categorías que no son nuestras estanterías (Liturgia, Responsa,
//   Segundo Templo, Referencia) y la Halajá, con UNA excepción: los libros de
//   las mitzvot («Halakhah › Sifrei Mitzvot»: Séfer HaJinuj, 1255-1285; el
//   Séfer HaMitzvot del Rambam; el SMaG), que explican la mitzvá desde el
//   versículo y por eso son material de parashá. El Mishné Torá, el Shulján
//   Aruj y el resto de la Halajá siguen fuera.

import { libroDeTanaj } from "@/lib/sources/tanajRef";
import { refsSolapan } from "@/lib/sources/refRango";

const BASE = "https://www.sefaria.org/api";

/** Desde este año, lo que no es Cabalá ni Jasidut se considera contemporáneo. */
export const ANO_MODERNO = 1945;

export type GrupoConexion =
  | "mishna"
  | "talmud"
  | "midrash"
  | "comentaristas"
  | "mitzvot"
  | "jasidut"
  | "cabala"
  | "musar"
  | "filosofia";

/** Orden de presentación (el de las estanterías del sitio). */
export const ORDEN_GRUPOS: GrupoConexion[] = [
  "mishna",
  "talmud",
  "midrash",
  "comentaristas",
  "mitzvot",
  "jasidut",
  "cabala",
  "musar",
  "filosofia",
];

/** Estanterías que NO pasan por la red de fecha: su siglo XX es tradición. */
const SIN_RED_DE_FECHA = new Set<GrupoConexion>(["cabala", "jasidut", "musar"]);

/** Estanterías que, sin fecha conocida (ni del topic ni del índice), no entran. */
export const REQUIEREN_FECHA = new Set<GrupoConexion>(["filosofia", "musar"]);

/** ¿Es una obra DEL Rav Kook (y no un comentario de otro sobre ella)? */
function esDelRavKook(categories: string[], indice?: string | null): boolean {
  return categories.includes("Rav Kook") && !(indice && / on /.test(indice));
}

/**
 * La estantería de una obra por sus categorías de Sefaria, SIN mirar fechas, o
 * null si queda fuera (moderna, Tanaj, Halajá…). `indice` es el título del
 * índice de Sefaria («Orot», «Footnotes on Orot»). Pura y sin red.
 */
export function grupoBase(
  categories: string[] | null | undefined,
  indice?: string | null
): GrupoConexion | null {
  if (!categories || categories.length === 0) return null;
  if (!esDelRavKook(categories, indice) && categories.some((c) => /modern/i.test(c))) return null;
  switch (categories[0]) {
    case "Mishnah":
    case "Tosefta":
      return "mishna";
    case "Talmud":
      return "talmud";
    case "Midrash":
      return "midrash";
    case "Tanakh":
      // Solo el COMENTARIO al Tanaj (Rishonim, Ajaronim, Targum). El texto
      // bíblico mismo («Tanakh › Torah», «Tanakh › Prophets») no.
      return categories.length > 1 && /Commentary|Rishonim|Acharonim|Targum/.test(categories[1])
        ? "comentaristas"
        : null;
    case "Halakhah":
      // De la Halajá, solo los libros de las mitzvot.
      return categories[1] === "Sifrei Mitzvot" ? "mitzvot" : null;
    case "Chasidut":
      return "jasidut";
    case "Kabbalah":
      return "cabala";
    case "Musar":
      return "musar";
    case "Jewish Thought":
      return "filosofia";
    default:
      return null;
  }
}

/**
 * La estantería de una obra según sus categorías y su fecha de composición, o
 * null si queda fuera. Aplica el criterio de «moderno» de la cabecera. Pura y
 * sin red: la comprueba `npm run parasha:check`. Quien la llama busca antes la
 * fecha en el índice cuando hace falta (ver `fechaDeIndice`).
 */
export function grupoDe(
  categories: string[] | null | undefined,
  compDate?: number | null,
  indice?: string | null
): GrupoConexion | null {
  const g = grupoBase(categories, indice);
  if (!g) return null;
  const fecha = typeof compDate === "number" && Number.isFinite(compDate) ? compDate : null;
  if (fecha === null && REQUIEREN_FECHA.has(g)) return null;
  const exenta = SIN_RED_DE_FECHA.has(g) || esDelRavKook(categories ?? [], indice);
  if (!exenta && fecha !== null && fecha >= ANO_MODERNO) return null;
  return g;
}

/** Una conexión lista para la caja. Sin textos en inglés que mostrar: la
 * etiqueta se arma en el cliente con `etiquetaConexion`. */
export interface ConexionParasha {
  ref: string;
  heRef: string;
  grupo: GrupoConexion;
  /** Título de la obra o del autor en Sefaria («Rashi», «Bereshit Rabbah»). */
  obra: string;
  /** El mismo título en hebreo. */
  obraHe: string;
  /** Para un comentario: el versículo comentado («Genesis 43:30»). */
  sobre: string | null;
  /** Lugar dentro de la obra, sin palabras inglesas («89:8», «11b», «II 12:2»). */
  lugar: string;
}

/** Con el texto, para el motor. */
export interface FuenteParasha extends ConexionParasha {
  he: string;
  en: string;
}

interface RefDeTopic {
  ref: string;
  is_sheet?: boolean;
  order?: { curatedPrimacy?: { en?: number }; pr?: number; comp_date?: number };
}

interface TextoSefaria {
  ref?: string;
  heRef?: string;
  categories?: string[];
  indexTitle?: string;
  heIndexTitle?: string;
  collectiveTitle?: string | { en?: string };
  heCollectiveTitle?: string;
  he?: unknown;
  text?: unknown;
}

const LIBROS_TORA = new Set(["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"]);
const LIBRO_HEBREO: Record<string, string> = {
  Bereshit: "Genesis",
  Shemot: "Exodus",
  Vayikra: "Leviticus",
  Bamidbar: "Numbers",
  Devarim: "Deuteronomy",
};

function limpia(s: string): string {
  return s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&thinsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function aplana(x: unknown): string {
  if (Array.isArray(x)) return x.map(aplana).join(" ");
  return typeof x === "string" ? x : "";
}

/** El versículo que comenta un comentario, si se deja leer del ref. */
export function sobreDe(ref: string): string | null {
  const on = / on (.+?) (\d+):(\d+)/.exec(ref);
  if (on && libroDeTanaj(`${on[1]} ${on[2]}`)) return `${on[1]} ${on[2]}:${on[3]}`;
  const heb = /,\s*(Bereshit|Shemot|Vayikra|Bamidbar|Devarim|Genesis|Exodus|Leviticus|Numbers|Deuteronomy) (\d+):(\d+)/.exec(ref);
  if (heb) return `${LIBRO_HEBREO[heb[1]] ?? heb[1]} ${heb[2]}:${heb[3]}`;
  return null;
}

/**
 * El lugar dentro de la obra sin las palabras de estructura que Sefaria
 * escribe en inglés. Se queda con los números, los numerales romanos de
 * «Book II» / «Volume I» y los nombres de parashá (que son transliteración
 * hebrea, no inglés). Todo lo demás se cae: preferimos un lugar escueto a un
 * «Volume I, Genesis» delante de un lector que no lee inglés.
 */
export function lugarDe(ref: string, obraIndice: string, esTalmud: boolean, parashot: string[]): string {
  let cola = ref.startsWith(obraIndice) ? ref.slice(obraIndice.length) : ref;
  cola = cola.replace(/^[\s,]+/, "");
  if (esTalmud) {
    // «11b:1-3» → «11b»; «55a:17-55b:2» → «55a–55b».
    const dafim = [...new Set(cola.match(/\d+[ab]/g) ?? [])];
    if (dafim.length > 0) return dafim.join("–");
  }
  // «Lech-Lecha» en el calendario, «Lech Lecha» en el ref del Tanjumá.
  const llano = (x: string) => x.toLowerCase().replace(/['’\s-]/g, "");
  const nombres = new Set(parashot.map(llano));
  const piezas: string[] = [];
  for (const comp of cola.split(/,\s*/)) {
    const m = /^(.*?)\s*(\d[\w:.\-–]*)?$/.exec(comp.trim());
    if (!m) continue;
    const nombre = (m[1] ?? "").trim();
    const num = m[2] ?? "";
    const romano = /^(?:Book|Volume|Part|Section|Vol\.)\s+([IVXLC]+|\d+)$/i.exec(nombre);
    let pieza = "";
    if (!nombre) pieza = num;
    else if (romano) pieza = [romano[1], num].filter(Boolean).join(" ");
    else if (nombres.has(llano(nombre))) pieza = [nombre, num].filter(Boolean).join(" ");
    else if (LIBROS_TORA.has(nombre) || LIBRO_HEBREO[nombre]) pieza = num; // «Genesis» sobra
    else pieza = num; // nombre desconocido (posible inglés): solo el número
    if (pieza) piezas.push(pieza);
  }
  return piezas.join(", ");
}

/** Clave para no repetir una misma obra más de dos veces. */
function obraDe(t: TextoSefaria, ref: string): { obra: string; obraHe: string; indice: string } {
  const ct = typeof t.collectiveTitle === "string" ? t.collectiveTitle : t.collectiveTitle?.en;
  const indice = t.indexTitle ?? ref.replace(/[\s,]+\d.*$/, "");
  const obra = (ct || indice).replace(/ on .*$/, "");
  const obraHe = (t.heCollectiveTitle || t.heIndexTitle || "").replace(/ על .*$/, "");
  return { obra, obraHe, indice };
}

async function pideTexto(ref: string): Promise<TextoSefaria | null> {
  try {
    const res = await fetch(`${BASE}/texts/${encodeURIComponent(ref)}?context=0&pad=0`, {
      // Los textos no cambian: una semana de caché.
      next: { revalidate: 60 * 60 * 24 * 7 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return (await res.json()) as TextoSefaria;
  } catch {
    return null;
  }
}

/** El año de composición de una obra según su índice de Sefaria, o null. */
async function fechaDeIndice(indice: string): Promise<number | null> {
  try {
    const res = await fetch(`${BASE}/v2/raw/index/${encodeURIComponent(indice)}`, {
      // La fecha de una obra no cambia: un mes de caché.
      next: { revalidate: 60 * 60 * 24 * 30 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { compDate?: number[] | number };
    const f = Array.isArray(j.compDate) ? j.compDate[0] : j.compDate;
    return typeof f === "number" && Number.isFinite(f) ? f : null;
  } catch {
    return null;
  }
}

async function pideTopic(slug: string): Promise<RefDeTopic[]> {
  try {
    const res = await fetch(`${BASE}/v2/topics/${encodeURIComponent(slug)}?with_refs=1`, {
      next: { revalidate: 60 * 60 * 24 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const j = (await res.json()) as { parasha?: string; refs?: { about?: { refs?: RefDeTopic[] } } };
    // Un topic sin `parasha` no es el de una parashá (las combinadas responden
    // 200 y vienen vacías): no se usa.
    if (!j.parasha) return [];
    return j.refs?.about?.refs ?? [];
  } catch {
    return [];
  }
}

/** Corre `fn` sobre la lista con como mucho `n` a la vez (Sefaria corta con 429). */
async function enTandas<T, R>(lista: T[], n: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(lista.length);
  let i = 0;
  async function obrero() {
    while (i < lista.length) {
      const k = i++;
      out[k] = await fn(lista[k]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(n, lista.length) }, obrero));
  return out;
}

export interface OpcionesConexiones {
  /** Topics de Sefaria (uno, o dos para una parashá combinada). */
  slugs: string[];
  /** Haftarot que no deben repetirse como conexión (tienen su propia fila). */
  haftarot?: string[];
  /** Nombres de parashá (para reconocerlos dentro del ref). */
  parashot?: string[];
  max?: number;
  /** Cuántas candidatas se miran como mucho (cada una cuesta una petición). */
  candidatas?: number;
  porObra?: number;
  conTexto?: boolean;
  recorte?: number;
}

/**
 * Las conexiones de una parashá, filtradas y ordenadas: primero las curadas a
 * mano por Sefaria (`curatedPrimacy`, más alto = más importante), luego por
 * relevancia (`pr`). Nunca lanza: si Sefaria falla, devuelve lo que tenga
 * (o nada) y la caja y el estudio siguen igual.
 */
export async function conexionesDeParasha(op: OpcionesConexiones): Promise<FuenteParasha[]> {
  const max = op.max ?? 10;
  const porObra = op.porObra ?? 2;
  const recorte = op.recorte ?? 1200;

  const listas = await Promise.all(op.slugs.map(pideTopic));
  const vistas = new Set<string>();
  const refs: RefDeTopic[] = [];
  for (const l of listas) {
    for (const r of l) {
      if (!r?.ref || r.is_sheet || vistas.has(r.ref)) continue;
      vistas.add(r.ref);
      refs.push(r);
    }
  }

  const pre = refs.filter((r) => {
    // El Tanaj se queda fuera antes de gastar una petición: la Torá es la
    // propia parashá y el resto de versículos no es una estantería de conexión.
    if (libroDeTanaj(r.ref)) return false;
    if ((op.haftarot ?? []).some((h) => refsSolapan(h, r.ref))) return false;
    return true;
  });
  const prim = (r: RefDeTopic) => r.order?.curatedPrimacy?.en ?? 0;
  pre.sort((a, b) => prim(b) - prim(a) || (b.order?.pr ?? 0) - (a.order?.pr ?? 0));
  const mirar = pre.slice(0, op.candidatas ?? 24);

  const textos = await enTandas(mirar, 4, (r) => pideTexto(r.ref));

  const porObraCuenta = new Map<string, number>();
  const out: FuenteParasha[] = [];
  for (let i = 0; i < mirar.length && out.length < max; i++) {
    const r = mirar[i];
    const t = textos[i];
    if (!t) continue;
    const { obra, obraHe, indice } = obraDe(t, r.ref);
    const base = grupoBase(t.categories, indice);
    if (!base) continue;
    // La fecha del topic; si falta y la estantería la exige, la del índice.
    let fecha: number | null = r.order?.comp_date ?? null;
    if (fecha === null && REQUIEREN_FECHA.has(base)) fecha = await fechaDeIndice(indice);
    const grupo = grupoDe(t.categories, fecha, indice);
    if (!grupo) continue;
    const n = porObraCuenta.get(obra) ?? 0;
    if (n >= porObra) continue;
    porObraCuenta.set(obra, n + 1);
    const ref = t.ref ?? r.ref;
    const sobre = grupo === "comentaristas" ? sobreDe(ref) : null;
    out.push({
      ref,
      heRef: t.heRef ?? "",
      grupo,
      obra,
      obraHe,
      sobre,
      lugar: sobre ? "" : lugarDe(ref, indice, grupo === "talmud", op.parashot ?? []),
      he: op.conTexto ? limpia(aplana(t.he)).slice(0, recorte) : "",
      en: op.conTexto ? limpia(aplana(t.text)).slice(0, recorte) : "",
    });
  }
  return out;
}

/** El texto de un ref (hebreo + inglés de Sefaria), recortado. Para la haftará. */
export async function textoRecortado(
  ref: string,
  recorteHe: number,
  recorteEn: number
): Promise<{ ref: string; heRef: string; he: string; en: string } | null> {
  const t = await pideTexto(ref);
  if (!t) return null;
  const he = limpia(aplana(t.he));
  const en = limpia(aplana(t.text));
  if (!he && !en) return null;
  return {
    ref: t.ref ?? ref,
    heRef: t.heRef ?? "",
    he: he.length > recorteHe ? `${he.slice(0, recorteHe)}…` : he,
    en: en.length > recorteEn ? `${en.slice(0, recorteEn)}…` : en,
  };
}
