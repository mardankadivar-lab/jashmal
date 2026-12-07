import { NextResponse } from "next/server";
import {
  agrupaPorCostumbre,
  especialEnRefs,
  nombresDeParashot,
  regularesDe,
  topicSlugsDe,
  type HaftaraPorCostumbre,
} from "@/lib/sources/haftarot";
import { conexionesDeParasha, type ConexionParasha } from "@/lib/relations/parashaConexiones";

export const runtime = "nodejs";

const BASE = "https://www.sefaria.org/api";

// Las conexiones cuestan varias peticiones a Sefaria la primera vez (luego
// salen de caché). Si tardan más que esto, la caja sale sin ellas: la parashá,
// las aliyot y la haftará no esperan a nadie.
const PRESUPUESTO_CONEXIONES_MS = 7000;

// Extrae el título del libro de un ref ("Numbers 8:1-12:16" → "Numbers").
function bookOf(ref: string): string {
  const m = ref.match(/^(.*?)\s+\d/);
  return m ? m[1] : ref;
}

interface Aliyah {
  day: number;
  ref: string;
}

interface ItemCalendario {
  title?: { en?: string };
  displayValue?: { en?: string; he?: string };
  ref?: string;
}

/** Haftará de este Shabat, por costumbre, con la especial si lo es. */
interface HaftaraSemana extends HaftaraPorCostumbre {
  /** Clave de lib/sources/haftarotEspeciales.ts, "otra" si no es la regular
   * pero no está en la lista, o null si es la regular de la parashá. */
  especial: string | null;
}

async function calendario(costumbre: "ashkenazi" | "sephardi"): Promise<ItemCalendario[] | null> {
  try {
    // diaspora=1: calendario de la Diáspora (no Israel). Tras Shavuot/festivos,
    // Israel va una semana adelantada; nuestra audiencia sigue la Diáspora.
    // custom=…: la haftará puede diferir entre asquenazíes y sefardíes, y
    // nuestra audiencia (hispana y persa) tiene de las dos: no se elige una
    // costumbre en silencio.
    const res = await fetch(`${BASE}/calendars?diaspora=1&custom=${costumbre}`, {
      next: { revalidate: 60 * 60 * 6 },
    });
    if (!res.ok) return null;
    const cal = await res.json();
    return Array.isArray(cal.calendar_items) ? cal.calendar_items : null;
  } catch {
    return null;
  }
}

/** Los refs de la haftará en una respuesta del calendario, y si Sefaria la
 * rotuló como propia de una costumbre («Haftarah (A)» / «Haftarah (S)»). */
function haftaraDe(items: ItemCalendario[] | null): { refs: string[]; dePorCostumbre: boolean } | null {
  if (!items) return null;
  const hs = items.filter((i) => /^Haftarah/.test(i.title?.en ?? "") && i.ref);
  if (hs.length === 0) return null;
  return {
    refs: hs.map((h) => h.ref as string),
    dePorCostumbre: hs.some((h) => /\((A|S|EM)\)/.test(h.title?.en ?? "")),
  };
}

// GET /api/parasha → { parasha: { name, he, ref, aliyot:[{day,ref}],
//                                  haftarot:{ semana, regular }, conexiones } }
// Los cuatro primeros campos son el contrato de siempre; los dos últimos se
// añaden y el cliente viejo los ignora.
export async function GET() {
  try {
    const [itemsA, itemsS] = await Promise.all([calendario("ashkenazi"), calendario("sephardi")]);
    const items = itemsA ?? itemsS;
    if (!items) return NextResponse.json({ parasha: null });

    let name = "";
    let he = "";
    let ref = "";
    for (const it of items) {
      if (it.title?.en === "Parashat Hashavua") {
        name = it.displayValue?.en ?? "";
        he = it.displayValue?.he ?? "";
        ref = it.ref ?? "";
        break;
      }
    }
    if (!ref) return NextResponse.json({ parasha: null });

    // Aliyot (lecturas diarias 1-7) desde el índice del libro: alts.Parasha.
    const aliyot: Aliyah[] = [];
    try {
      const book = bookOf(ref);
      const idxRes = await fetch(`${BASE}/v2/index/${encodeURIComponent(book)}`, {
        next: { revalidate: 60 * 60 * 24 * 30 },
      });
      if (idxRes.ok) {
        const idx = await idxRes.json();
        const nodes: unknown[] = idx?.alts?.Parasha?.nodes ?? [];
        for (const raw of nodes) {
          const n = raw as { title?: string; refs?: string[] };
          // Coincidencia flexible del nombre de la parashá.
          const t = (n.title ?? "").replace(/['']/g, "");
          const target = name.replace(/['']/g, "");
          if (t && (t === target || t.startsWith(target) || target.startsWith(t))) {
            (n.refs ?? []).forEach((r, i) => aliyot.push({ day: i + 1, ref: r }));
            break;
          }
        }
      }
    } catch {
      /* sin aliyot: el botón de parashá completa sigue funcionando */
    }

    // ── Haftará de ESTE Shabat (lo que dice Sefaria para la fecha) ─────────
    const hA = haftaraDe(itemsA);
    const hS = haftaraDe(itemsS);
    let porCostumbre: HaftaraPorCostumbre[];
    if (hA && hS) porCostumbre = agrupaPorCostumbre(hA.refs, hS.refs);
    else {
      // Solo respondió una de las dos consultas. Si Sefaria no la rotuló como
      // de una costumbre, vale para las dos; si la rotuló, se dice de cuál.
      const una = hA ?? hS;
      porCostumbre = una
        ? [
            {
              costumbres: una.dePorCostumbre ? [hA ? "ashkenazi" : "sephardi"] : ["ashkenazi", "sephardi"],
              refs: una.refs,
            },
          ]
        : [];
    }

    // ── Haftará REGULAR de la parashá (tabla congelada, solo si es usable) ─
    const regular = regularesDe(name);
    // Limitación conocida, dejada así por decisión de la gerencia: en Shabat
    // Reé + Rosh Jódesh Elul Sefaria da Isaías 66 también a la costumbre
    // sefardí, y aquí se muestra tal cual (ver `especialEnRefs`).
    const semana: HaftaraSemana[] = porCostumbre.map((h) => {
      const esp = especialEnRefs(h.refs, name);
      if (esp) return { ...h, especial: esp.clave };
      // No está en la lista de especiales: ¿coincide con la regular de esa
      // costumbre? Si la regular no se conoce, no se afirma nada.
      const reg = regular.find((r) => h.costumbres.every((c) => r.costumbres.includes(c)));
      const distinta = reg && reg.refs.join("|") !== h.refs.join("|");
      return { ...h, especial: distinta ? "otra" : null };
    });

    // ── Conexiones (fuentes que Sefaria elige para la parashá) ─────────────
    let conexiones: ConexionParasha[] = [];
    try {
      const todas = await Promise.race([
        conexionesDeParasha({
          slugs: topicSlugsDe(name),
          haftarot: [...semana.flatMap((h) => h.refs), ...regular.flatMap((h) => h.refs)],
          parashot: nombresDeParashot(),
          max: 10,
        }),
        new Promise<null>((r) => setTimeout(() => r(null), PRESUPUESTO_CONEXIONES_MS)),
      ]);
      // Solo lo que la caja necesita: sin texto (ni hebreo ni inglés).
      conexiones = (todas ?? []).map(({ ref, heRef, grupo, obra, obraHe, sobre, lugar }) => ({
        ref,
        heRef,
        grupo,
        obra,
        obraHe,
        sobre,
        lugar,
      }));
    } catch {
      /* sin conexiones: la caja sale igual */
    }

    return NextResponse.json({
      parasha: { name, he, ref, aliyot, haftarot: { semana, regular }, conexiones },
    });
  } catch {
    return NextResponse.json({ parasha: null });
  }
}
