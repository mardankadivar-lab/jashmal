// Calendario judío de estudio: parashá de la semana + sus aliyot (lecturas
// diarias 1-7), su haftará y las fuentes que Sefaria conecta con ella. Se
// obtiene desde nuestro endpoint /api/parasha (cacheado).

import type { ConexionParasha } from "@/lib/relations/parashaConexiones";
import type { Costumbre } from "@/lib/sources/haftarot.generated";

export interface Aliyah {
  day: number;
  ref: string;
}

export interface HaftaraInfo {
  costumbres: Costumbre[];
  refs: string[];
}

export interface HaftaraSemanaInfo extends HaftaraInfo {
  /** Clave de la especial (ver lib/sources/haftarotEspeciales.ts), "otra" si
   * no es la regular pero no está en la lista, o null si es la regular. */
  especial: string | null;
}

export interface ParashaInfo {
  name: string; // ej. "Beha'alotcha"
  he: string; // ej. "בהעלותך"
  ref: string; // rango completo, ej. "Numbers 8:1-12:16"
  aliyot: Aliyah[]; // 7 lecturas diarias (puede venir vacío)
  /** Haftará de este Shabat y la regular de la parashá (si es usable). */
  haftarot?: { semana: HaftaraSemanaInfo[]; regular: HaftaraInfo[] };
  /** Fuentes clásicas que Sefaria conecta con la parashá (sin modernos). */
  conexiones?: ConexionParasha[];
}

export async function getParashaHashavua(): Promise<ParashaInfo | null> {
  try {
    const res = await fetch("/api/parasha");
    if (!res.ok) return null;
    const data = await res.json();
    return data.parasha ?? null;
  } catch {
    return null;
  }
}
