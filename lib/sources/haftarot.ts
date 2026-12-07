// Consultas sobre la tabla congelada de parashot y haftarot (sin red).
//
// La tabla la escribe scripts/gen-tabla-haftarot.mjs desde el calendario de
// Sefaria; aquí solo se lee. Tres preguntas:
//   · ¿a qué parashá pertenece este versículo de la Torá?
//   · ¿cuál es la haftará regular de esa parashá, y se puede usar ya?
//   · ¿este pasaje de los Profetas es la haftará regular de alguna parashá,
//     o la de algún Shabat especial?
//
// «Se puede usar» = la tabla no la marcó dudosa en esa costumbre, o el
// editor-erudito la confirmó en lib/sources/haftarotVerificadas.ts. Una
// regular dudosa sin confirmar no llega ni al motor ni a la caja.

import {
  PARASHOT,
  COMBINADAS,
  type Costumbre,
  type ParashaCongelada,
  type CombinadaCongelada,
} from "@/lib/sources/haftarot.generated";
import { HAFTAROT_DISCUTIDAS, HAFTAROT_VERIFICADAS } from "@/lib/sources/haftarotVerificadas";
import {
  especialDe,
  HAFTAROT_ESPECIALES,
  type ClaveEspecial,
  type HaftaraEspecial,
} from "@/lib/sources/haftarotEspeciales";
import { parseRango, contiene, solapan, type Rango } from "@/lib/sources/refRango";
import { libroDeTanaj } from "@/lib/sources/tanajRef";

export type { Costumbre };
export const COSTUMBRES: Costumbre[] = ["ashkenazi", "sephardi"];

export type Ficha = ParashaCongelada | CombinadaCongelada;

const TORA = new Set(["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"]);

/** Sin mayúsculas, apóstrofos, espacios ni guiones: "Lech-Lecha" = "Lech Lecha". */
export const normaliza = (s: string) =>
  s.toLowerCase().replace(/['’ʼ`]/g, "").replace(/[\s-]/g, "");

const esCombinada = (f: Ficha): f is CombinadaCongelada => "partes" in f;

/** La ficha de una parashá (suelta o combinada) por su nombre de Sefaria. */
export function fichaDeParasha(nombre: string | null | undefined): Ficha | null {
  if (!nombre) return null;
  const n = normaliza(nombre);
  return (
    PARASHOT.find((p) => normaliza(p.nombre) === n || normaliza(p.nombreIndice) === n) ??
    COMBINADAS.find((c) => normaliza(c.nombre) === n) ??
    null
  );
}

/** Los topics de Sefaria de una parashá (dos si es combinada), ya verificados. */
export function topicSlugsDe(nombre: string): string[] {
  const f = fichaDeParasha(nombre);
  if (!f) return [];
  const slugs = esCombinada(f) ? f.topicSlugs : [f.topicSlug];
  return slugs.filter((s): s is string => !!s);
}

/** Todos los nombres de parashá (para reconocerlos dentro de un ref). */
export function nombresDeParashot(): string[] {
  return [...new Set(PARASHOT.flatMap((p) => [p.nombre, p.nombreIndice]))];
}

/** La regular de una costumbre, si se puede usar (limpia o verificada). */
export function regularUsable(f: Ficha, c: Costumbre): string[] | null {
  const v = HAFTAROT_VERIFICADAS.find(
    (x) => x.costumbre === c && normaliza(x.parasha) === normaliza(f.nombre)
  );
  if (v) return v.haftara;
  if (f.dudosa[c].length > 0) return null;
  // Discutida por decisión de la gerencia: dudosa aunque la tabla no lo diga
  // (por ejemplo, si se regeneró sin pasar por el generador actual).
  if (esDiscutida(f.nombre, c)) return null;
  return f.haftara[c];
}

/** ¿La gerencia marcó como discutida la haftará de esta parashá y costumbre? */
export function esDiscutida(nombre: string, c: Costumbre): boolean {
  return HAFTAROT_DISCUTIDAS.some((d) => d.costumbre === c && normaliza(d.parasha) === normaliza(nombre));
}

export interface HaftaraPorCostumbre {
  costumbres: Costumbre[];
  refs: string[];
}

const iguales = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** Agrupa por costumbre: si las dos coinciden, una sola entrada. */
export function agrupaPorCostumbre(
  a: string[] | null | undefined,
  s: string[] | null | undefined
): HaftaraPorCostumbre[] {
  if (a && s && iguales(a, s)) return [{ costumbres: ["ashkenazi", "sephardi"], refs: a }];
  const out: HaftaraPorCostumbre[] = [];
  if (a && a.length) out.push({ costumbres: ["ashkenazi"], refs: a });
  if (s && s.length) out.push({ costumbres: ["sephardi"], refs: s });
  return out;
}

/** La haftará regular usable de una parashá, agrupada por costumbre. */
export function regularesDe(nombre: string): HaftaraPorCostumbre[] {
  const f = fichaDeParasha(nombre);
  if (!f) return [];
  return agrupaPorCostumbre(regularUsable(f, "ashkenazi"), regularUsable(f, "sephardi"));
}

const RANGOS = PARASHOT.map((p) => ({ p, r: parseRango(p.wholeRef) }));

/**
 * La parashá a la que pertenece un ref de la Torá, por su PRIMER versículo.
 * Un capítulo que cruza dos parashot («Genesis 6») se asigna a la primera.
 * null si el ref no es de la Torá.
 */
export function parashaDeRef(ref: string | null | undefined): ParashaCongelada | null {
  const libro = libroDeTanaj(ref);
  if (!libro || !TORA.has(libro) || !ref) return null;
  const r = parseRango(ref);
  if (!r) return null;
  for (const { p, r: rp } of RANGOS) {
    if (rp && contiene(rp, r.libro, r.desde)) return p;
  }
  return null;
}

/**
 * ¿El pasaje estudiado cae en esta haftará? Por su PRIMER versículo cuando
 * el ref lo trae («Hosea 14:2», «Isaiah 1:1-9»); por SOLAPAMIENTO cuando es
 * un capítulo entero sin versículo («Malachi 3», «Isaiah 54»), porque ahí el
 * lector abrió todo el capítulo y la haftará puede empezar a mitad de él
 * (Shabat HaGadol empieza en Malaquías 3:4).
 */
function caeEnHaftara(estudio: Rango, capituloEntero: boolean, haftara: string): boolean {
  const rh = parseRango(haftara);
  if (!rh) return false;
  return capituloEntero ? solapan(estudio, rh) : contiene(rh, estudio.libro, estudio.desde);
}

/** El ref de los Profetas que se estudia, ya parseado, o null si no lo es. */
function pasajeDeProfetas(ref: string | null | undefined): { r: Rango; capituloEntero: boolean } | null {
  const libro = libroDeTanaj(ref);
  if (!libro || TORA.has(libro) || !ref) return null;
  const r = parseRango(ref);
  if (!r) return null;
  return { r, capituloEntero: !/:\d/.test(ref) };
}

/**
 * Las parashot cuya haftará regular (usable) contiene este pasaje de los
 * Profetas (ver `caeEnHaftara`). Una combinada solo aparece si su haftará no
 * es ya la de una de sus partes (para no decir «Masei» y «Matot-Masei» de lo
 * mismo).
 */
export function parashotDeHaftara(
  ref: string | null | undefined
): { nombre: string; costumbres: Costumbre[] }[] {
  const pasaje = pasajeDeProfetas(ref);
  if (!pasaje) return [];
  const cae = (refs: string[] | null) =>
    !!refs?.some((h) => caeEnHaftara(pasaje.r, pasaje.capituloEntero, h));
  const out: { nombre: string; costumbres: Costumbre[] }[] = [];
  for (const f of [...PARASHOT, ...COMBINADAS] as Ficha[]) {
    const cs = COSTUMBRES.filter((c) => {
      const refs = regularUsable(f, c);
      if (!cae(refs)) return false;
      if (esCombinada(f)) {
        const deUnaParte = f.partes.some((n) => {
          const parte = fichaDeParasha(n);
          const rp = parte ? regularUsable(parte, c) : null;
          return !!rp && !!refs && iguales(rp, refs);
        });
        if (deUnaParte) return false;
      }
      return true;
    });
    if (cs.length > 0) out.push({ nombre: f.nombre, costumbres: cs });
  }
  return out;
}

// En qué costumbre dio Sefaria cada ref de haftará, según la tabla congelada
// (regulares y `otras`, también las especiales). Sirve para decir en qué
// costumbre se lee una especial sin escribirlo a mano: la lista de especiales
// no lo guarda, y Shekalim, Zajor, Pará y HaJódesh difieren por costumbre.
const COSTUMBRES_DE_REF = (() => {
  const m = new Map<string, Set<Costumbre>>();
  const anota = (ref: string, c: Costumbre) => {
    const s = m.get(ref) ?? new Set<Costumbre>();
    s.add(c);
    m.set(ref, s);
  };
  for (const f of [...PARASHOT, ...COMBINADAS] as Ficha[]) {
    for (const c of COSTUMBRES) {
      for (const r of f.haftara[c] ?? []) anota(r, c);
      for (const o of f.otras[c]) for (const r of o.haftara.split(" + ")) anota(r, c);
    }
  }
  return m;
})();

/**
 * Los Shabatot ESPECIALES (lib/sources/haftarotEspeciales.ts) cuya haftará
 * contiene este pasaje de los Profetas, con la costumbre en que Sefaria la dio
 * (null si la tabla no la vio nunca). Aquí no cuenta `propiaDe`: la pregunta
 * es en qué Shabatot se lee el texto, y Zacarías 2:14 se lee en Behaalotjá Y
 * en Shabat Janucá. La parashá de la que es regular la da `parashotDeHaftara`.
 */
export function especialesDeHaftara(
  ref: string | null | undefined
): { clave: ClaveEspecial; costumbres: Costumbre[] | null }[] {
  const pasaje = pasajeDeProfetas(ref);
  if (!pasaje) return [];
  const out: { clave: ClaveEspecial; costumbres: Costumbre[] | null }[] = [];
  for (const e of HAFTAROT_ESPECIALES) {
    const refs = e.refs.filter((h) => caeEnHaftara(pasaje.r, pasaje.capituloEntero, h));
    if (refs.length === 0) continue;
    const cs = new Set<Costumbre>();
    for (const r of refs) for (const c of COSTUMBRES_DE_REF.get(r) ?? []) cs.add(c);
    out.push({ clave: e.clave, costumbres: cs.size > 0 ? COSTUMBRES.filter((c) => cs.has(c)) : null });
  }
  return out;
}

/**
 * La especial de una lista de refs leída bajo una parashá, o null.
 *
 * LIMITACIÓN CONOCIDA (decisión de la gerencia, 2026-12-07: se deja así): en
 * Shabat Reé que cae en Rosh Jódesh Elul, el calendario de Sefaria da Isaías
 * 66 (Rosh Jódesh) a las DOS costumbres, y la caja lo muestra así para la
 * sefardí también, aunque esa costumbre no lee lo mismo ese Shabat. No se
 * corrige a mano: la caja enseña lo que Sefaria da para la fecha.
 */
export function especialEnRefs(refs: string[], parasha: string): HaftaraEspecial | null {
  const f = fichaDeParasha(parasha);
  // propiaDe se escribe con el nombre del calendario; se prueba también el del
  // índice por si difieren en un apóstrofo.
  const nombres = [parasha, f?.nombre, f && "nombreIndice" in f ? f.nombreIndice : undefined].filter(
    (x): x is string => !!x
  );
  for (const ref of refs) {
    const e = especialDe(ref, nombres[0]);
    if (e && nombres.every((n) => especialDe(ref, n))) return e;
  }
  return null;
}
