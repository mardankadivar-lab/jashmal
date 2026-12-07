// El bloque <parasha> del estudio profundo.
//
// Cuando el lector estudia a fondo un texto de la Torá, el motor recibe,
// además de las fuentes enlazadas al versículo (<fuentes>), lo que la
// tradición lee y estudia con SU PARASHÁ: la haftará regular y las fuentes
// clásicas que Sefaria elige para esa parashá. Vale para cualquier parashá,
// no solo la de esta semana: el versículo se ubica con la tabla congelada.
//
// Y al revés, si lo que se estudia es un pasaje de los Profetas que es la
// haftará regular de una parashá, o la de un Shabat especial (Shuvá, Janucá,
// Jazón, Rosh Jódesh, HaGadol…), se le dice al motor de cuál y en qué
// costumbre. Solo el hecho: el motivo de la elección no se le da, porque no
// lo tenemos en ninguna fuente.
//
// Todo es un extra: si Sefaria falla o tarda, el estudio sale igual, sin el
// bloque. Las regulares marcadas como dudosas y no confirmadas por el
// editor-erudito NO se pasan (ver lib/sources/haftarot.ts).

import {
  especialesDeHaftara,
  fichaDeParasha,
  nombresDeParashot,
  parashaDeRef,
  parashotDeHaftara,
  regularesDe,
  topicSlugsDe,
  type Costumbre,
  type HaftaraPorCostumbre,
} from "@/lib/sources/haftarot";
import {
  conexionesDeParasha,
  textoRecortado,
  ORDEN_GRUPOS,
  type FuenteParasha,
  type GrupoConexion,
} from "@/lib/relations/parashaConexiones";
import { refDentroDe } from "@/lib/sources/refRango";
import type { ClaveEspecial } from "@/lib/sources/haftarotEspeciales";

/** Cómo se le nombra al motor cada Shabat especial. Solo el día, nunca el
 * porqué. (Record: si se añade una especial a la lista, hay que nombrarla.) */
const SHABAT_ESPECIAL: Record<ClaveEspecial, string> = {
  "rosh-jodesh": "Shabat Rosh Jódesh",
  "majar-jodesh": "el Shabat víspera de Rosh Jódesh (Majar Jódesh)",
  shekalim: "Shabat Shekalim",
  zajor: "Shabat Zajor",
  para: "Shabat Pará",
  hajodesh: "Shabat HaJódesh",
  hagadol: "Shabat HaGadol",
  shuva: "Shabat Shuvá",
  "janucá-1": "Shabat Janucá (el primero, si caen dos)",
  "janucá-2": "el segundo Shabat de Janucá",
  "afliccion-1": "el primero de los tres Shabatot de aflicción, entre el 17 de Tamuz y el 9 de Av",
  "afliccion-2": "el segundo de los tres Shabatot de aflicción, entre el 17 de Tamuz y el 9 de Av",
  "afliccion-3": "Shabat Jazón, el tercero de los tres Shabatot de aflicción",
};

export interface BloqueParasha {
  tipo: "parasha" | "haftara";
  /** Lo que va dentro de <parasha>…</parasha>. */
  texto: string;
  parasha: string;
  fuentes: number;
  conHaftara: boolean;
}

const COSTUMBRE_ES: Record<Costumbre, string> = { ashkenazi: "asquenazí", sephardi: "sefardí" };
const costumbresEs = (cs: Costumbre[]) =>
  cs.length === 2 ? "asquenazí y sefardí" : cs.map((c) => COSTUMBRE_ES[c]).join(", ");

const ROTULO: Record<GrupoConexion, string> = {
  mishna: "MISHNÁ",
  talmud: "TALMUD",
  midrash: "MIDRASH",
  comentaristas: "COMENTARISTAS",
  mitzvot: "LIBROS DE LAS MITZVOT",
  jasidut: "JASIDUT",
  cabala: "CABALÁ",
  musar: "MUSAR",
  filosofia: "FILOSOFÍA JUDÍA",
};

/** Cuántas fuentes de la parashá se pasan como mucho, y cuánto texto. */
const MAX_FUENTES = 6;
const RECORTE_FUENTE = 1200;
const RECORTE_HAFTARA_HE = 3000;
const RECORTE_HAFTARA_EN = 2500;

/** ¿Ya vino esta ref (o una que la contiene) por <fuentes>? */
function repetida(ref: string, yaTraidas: string[]): boolean {
  return yaTraidas.some(
    (y) => y === ref || y.startsWith(`${ref}:`) || ref.startsWith(`${y}:`) || refDentroDe(ref, y)
  );
}

/**
 * Qué refs de la haftará se traen con texto. Si las dos costumbres leen
 * tramos distintos y uno contiene al otro (Ki Tisá: 18:1-39 y 18:20-39), basta
 * el que contiene; si no, se traen los dos.
 */
function refsConTexto(regulares: HaftaraPorCostumbre[]): string[] {
  if (regulares.length <= 1) return regulares[0]?.refs ?? [];
  const [a, b] = regulares;
  const contiene = (x: string[], y: string[]) => y.every((r) => x.some((q) => refDentroDe(r, q)));
  if (contiene(a.refs, b.refs)) return a.refs;
  if (contiene(b.refs, a.refs)) return b.refs;
  return [...a.refs, ...b.refs];
}

function formateaFuentes(fuentes: FuenteParasha[]): string {
  const partes: string[] = [];
  for (const g of ORDEN_GRUPOS) {
    const lista = fuentes.filter((f) => f.grupo === g);
    if (lista.length === 0) continue;
    partes.push(`### ${ROTULO[g]}`);
    for (const f of lista) {
      const en = f.en ? `\n  EN: ${f.en}` : "";
      partes.push(`- ${f.ref}${f.heRef ? ` (${f.heRef})` : ""}:\n  HE: ${f.he}${en}`);
    }
  }
  return partes.join("\n");
}

/** Lo traído de Sefaria para un estudio, antes de deduplicar contra <fuentes>. */
export type DatosParasha =
  | {
      tipo: "parasha";
      nombre: string;
      he: string;
      wholeRef: string;
      regulares: HaftaraPorCostumbre[];
      textos: { ref: string; heRef: string; he: string; en: string }[];
      fuentes: FuenteParasha[];
    }
  | { tipo: "haftara"; texto: string; parasha: string };

/**
 * Trae lo que se lee y se estudia con la parashá de `ref`, o null si `ref` no
 * es de la Torá ni la haftará regular de ninguna parashá ni la de ningún
 * Shabat especial. Nunca lanza.
 */
export async function datosParasha(ref: string): Promise<DatosParasha | null> {
  const p = parashaDeRef(ref);
  if (p) {
    const regulares = regularesDe(p.nombre);
    const [textos, fuentes] = await Promise.all([
      Promise.all(
        refsConTexto(regulares).map((r, _i, todos) =>
          textoRecortado(
            r,
            Math.floor(RECORTE_HAFTARA_HE / todos.length),
            Math.floor(RECORTE_HAFTARA_EN / todos.length)
          ).catch(() => null)
        )
      ),
      conexionesDeParasha({
        slugs: topicSlugsDe(p.nombre),
        haftarot: regulares.flatMap((h) => h.refs),
        parashot: nombresDeParashot(),
        max: MAX_FUENTES + 4, // margen para lo que se descarte por repetido
        candidatas: 18,
        conTexto: true,
        recorte: RECORTE_FUENTE,
      }).catch(() => [] as FuenteParasha[]),
    ]);
    return {
      tipo: "parasha",
      nombre: p.nombre,
      he: p.he,
      wholeRef: p.wholeRef,
      regulares,
      textos: textos.filter((x): x is NonNullable<typeof x> => x !== null),
      fuentes,
    };
  }

  const deHaftara = parashotDeHaftara(ref);
  const especiales = especialesDeHaftara(ref);
  if (deHaftara.length > 0 || especiales.length > 0) {
    const lineas = deHaftara.map((d) => {
      const f = fichaDeParasha(d.nombre);
      const donde =
        f && "wholeRef" in f
          ? f.wholeRef
          : f && "partes" in f
            ? f.partes.map((n) => (fichaDeParasha(n) as { wholeRef?: string } | null)?.wholeRef ?? n).join(" y ")
            : "";
      return `ESTE PASAJE SE LEE COMO HAFTARÁ REGULAR de la parashá ${d.nombre}${donde ? ` (${donde})` : ""}, costumbre ${costumbresEs(d.costumbres)}.`;
    });
    for (const e of especiales) {
      const costumbre = e.costumbres ? `, costumbre ${costumbresEs(e.costumbres)}` : "";
      lineas.push(`ESTE PASAJE SE LEE COMO HAFTARÁ DE UN SHABAT ESPECIAL: ${SHABAT_ESPECIAL[e.clave]}${costumbre}.`);
    }
    return {
      tipo: "haftara",
      texto: lineas.join("\n"),
      parasha: [...deHaftara.map((d) => d.nombre), ...especiales.map((e) => e.clave)].join(", "),
    };
  }
  return null;
}

/**
 * El bloque <parasha> listo para el prompt, sin las fuentes que ya llegan por
 * <fuentes> (`yaTraidas`). null si no queda nada que añadir.
 */
export function bloqueParasha(d: DatosParasha | null, yaTraidas: string[]): BloqueParasha | null {
  if (!d) return null;
  if (d.tipo === "haftara") {
    return { tipo: "haftara", texto: d.texto, parasha: d.parasha, fuentes: 0, conHaftara: true };
  }
  const propias = d.fuentes.filter((f) => !repetida(f.ref, yaTraidas)).slice(0, MAX_FUENTES);
  if (d.regulares.length === 0 && propias.length === 0) return null;

  const lineas: string[] = [`PARASHÁ: ${d.nombre} (${d.he}) — ${d.wholeRef}`];
  if (d.regulares.length > 0) {
    lineas.push("");
    for (const h of d.regulares) {
      lineas.push(`HAFTARÁ REGULAR (${costumbresEs(h.costumbres)}): ${h.refs.join(" + ")}`);
    }
    for (const t of d.textos) {
      lineas.push(`- ${t.ref}${t.heRef ? ` (${t.heRef})` : ""}:\n  HE: ${t.he}${t.en ? `\n  EN: ${t.en}` : ""}`);
    }
  }
  if (propias.length > 0) {
    lineas.push("", "FUENTES QUE SE ESTUDIAN CON ESTA PARASHÁ:", formateaFuentes(propias));
  }
  return {
    tipo: "parasha",
    texto: lineas.join("\n"),
    parasha: d.nombre,
    fuentes: propias.length,
    conHaftara: d.regulares.length > 0,
  };
}
