// Las haftarot ESPECIALES: las que se leen por el día y no por la parashá.
//
// Sefaria da la haftará de una FECHA, no la de una parashá. Si esa fecha es
// Shabat Rosh Jódesh, Janucá, una de las cuatro parashiot, Shabat Shuvá o uno
// de los tres Shabatot de aflicción (entre el 17 de Tamuz y el 9 de Av), lo
// que devuelve es la haftará del día, y la regular de la parashá no se lee esa
// semana. El generador de la tabla (scripts/gen-tabla-haftarot.mjs) recorre
// muchos años de sábados y usa esta lista para que una especial NUNCA gane
// como regular.
//
// Por qué una lista escrita y no solo la pista estadística («una haftará que
// aparece bajo varias parashot distintas es especial»): Janucá II —I Reyes
// 7:40-50— cae siempre en Miketz y en ninguna otra, así que por estadística
// parecería la de Miketz. Y al revés: la misma pista marca como especial la
// de Ki Tetzé (Isaías 54:1-10), que comparte con Noaj en la costumbre sefardí
// y es regular en las dos. La lista decide; la pista solo avisa.
//
// `propiaDe`: hay especiales que son, a la vez, la haftará REGULAR de otra
// parashá. I Reyes 7:40-50 es Janucá II en Miketz y es la regular de Pekudei
// en la costumbre sefardí (Abudarham, Séder haParashiot 24); la costumbre
// asquenazí moderna la pone en Vayakhel, cosa que ninguna fuente de Sefaria
// confirma (el Léket Yósher 152:3 la llama «la escrita para Pekudei»), así
// que la regular asquenazí de Vayakhel sigue dudosa. Vayakhel queda en
// `propiaDe` igual: nunca cae en Janucá, así que ahí no puede ser especial.
// Zacarías 2:14-4:7 es Janucá I y es la regular de Behaalotjá (Abudarham 37).
// Bajo esas parashot NO se tratan como especiales.
//
// Revisada por el editor-erudito el 2026-12-07 contra Meguilá 31a,
// Shulján Aruj OJ 425:1 y 428:8 con la Mishná Berurá, y el Abudarham.
//
// Los refs se escriben como los escribe Sefaria. Se comparan por CONTENCIÓN:
// un ref es de la especial si cae entero dentro de uno de sus refs, para que
// los añadidos («el primer y el último versículo de Majar Jódesh», «Isaías
// 66:1 y 66:23» en Rosh Jódesh) también se reconozcan. Contención y no simple
// solapamiento, a propósito: la regular asquenazí de Vayetzé (Oseas 12:13-14:10)
// CONTIENE la de Shabat Shuvá (Oseas 14:2-10) y no por eso es Shuvá.
//
// Esta lista CLASIFICA; no aporta ninguna haftará. Todas las haftarot de la
// tabla salen de Sefaria.

import { refDentroDe } from "@/lib/sources/refRango";

export type ClaveEspecial =
  | "rosh-jodesh"
  | "majar-jodesh"
  | "shekalim"
  | "zajor"
  | "para"
  | "hajodesh"
  | "hagadol"
  | "shuva"
  | "janucá-1"
  | "janucá-2"
  | "afliccion-1"
  | "afliccion-2"
  | "afliccion-3";

export interface HaftaraEspecial {
  clave: ClaveEspecial;
  /** Refs de Sefaria (todas las costumbres). Se comparan por solapamiento. */
  refs: string[];
  /** Parashot (nombre de Sefaria) donde este mismo texto es la REGULAR. */
  propiaDe: string[];
  /** Para quien lea el archivo; la interfaz usa los mensajes de next-intl. */
  nota: string;
}

export const HAFTAROT_ESPECIALES: HaftaraEspecial[] = [
  {
    clave: "rosh-jodesh",
    refs: ["Isaiah 66:1-24"],
    propiaDe: [],
    nota: "Shabat Rosh Jódesh (Hashamáyim kisí)",
  },
  {
    clave: "majar-jodesh",
    refs: ["I Samuel 20:18-42"],
    propiaDe: [],
    nota: "Shabat víspera de Rosh Jódesh (Majar Jódesh)",
  },
  {
    clave: "shekalim",
    refs: ["II Kings 12:1-17", "II Kings 11:17-12:17"],
    propiaDe: [],
    nota: "Shabat Shekalim",
  },
  {
    clave: "zajor",
    refs: ["I Samuel 15:2-34", "I Samuel 15:1-34"],
    propiaDe: [],
    nota: "Shabat Zajor",
  },
  {
    clave: "para",
    refs: ["Ezekiel 36:16-38", "Ezekiel 36:16-36"],
    propiaDe: [],
    nota: "Shabat Pará",
  },
  {
    clave: "hajodesh",
    refs: ["Ezekiel 45:16-46:18", "Ezekiel 45:18-46:15"],
    propiaDe: [],
    nota: "Shabat HaJódesh",
  },
  {
    clave: "hagadol",
    refs: ["Malachi 3:4-24"],
    propiaDe: [],
    nota: "Shabat HaGadol",
  },
  {
    clave: "shuva",
    refs: ["Hosea 14:2-10", "Joel 2:15-27", "Micah 7:18-20"],
    propiaDe: [],
    nota: "Shabat Shuvá",
  },
  {
    clave: "janucá-1",
    refs: ["Zechariah 2:14-4:7"],
    propiaDe: ["Beha'alotcha"],
    nota: "Primer Shabat de Janucá (y regular de Behaalotjá)",
  },
  {
    clave: "janucá-2",
    refs: ["I Kings 7:40-50"],
    propiaDe: ["Vayakhel", "Pekudei", "Vayakhel-Pekudei"],
    nota: "Segundo Shabat de Janucá (y regular sefardí de Pekudei; la asquenazí de Vayakhel, sin verificar)",
  },
  // Las tres haftarot de aflicción (תְּלָתָא דְּפֻרְעָנוּתָא) se leen por la
  // ÉPOCA —los tres Shabatot entre el 17 de Tamuz y el 9 de Av—, no por la
  // parashá. En la Diáspora Pinjás cae casi siempre después del 17 de Tamuz y
  // el calendario le da la primera (Jeremías 1): sin esta entrada, el
  // generador la elegía como «regular» de Pinjás. Son, a la vez, las de
  // siempre de Matot, Masei y Devarim (y la primera, la sefardí de Shemot),
  // por eso van en `propiaDe`. Los refs son los que da Sefaria.
  {
    clave: "afliccion-1",
    refs: ["Jeremiah 1:1-2:3"],
    propiaDe: ["Matot", "Shemot"],
    nota: "Primera de las tres de aflicción (y regular de Matot; sefardí de Shemot)",
  },
  {
    // «Shimú». Cierra con 3:4 en la costumbre asquenazí y con 4:1-2 en la
    // sefardí: así lo marca Sefaria, «Haftarah (A)» y «(S)», cuando Masei va
    // suelta (calendario de Israel, 2019-08-03 y 2022-07-30).
    clave: "afliccion-2",
    refs: ["Jeremiah 2:4-28", "Jeremiah 3:4", "Jeremiah 4:1-2"],
    propiaDe: ["Masei", "Matot-Masei"],
    nota: "Segunda de las tres de aflicción (y regular de Masei / Matot-Masei)",
  },
  {
    clave: "afliccion-3",
    refs: ["Isaiah 1:1-27"],
    propiaDe: ["Devarim"],
    nota: "Tercera de las tres de aflicción, Shabat Jazón (y regular de Devarim)",
  },
];

/**
 * La especial a la que pertenece un ref leído bajo una parashá, o null.
 * Compara por contención: «Isaiah 66:1» (un añadido de Rosh Jódesh) cuenta
 * como Rosh Jódesh igual que «Isaiah 66:1-24». Bajo una parashá de `propiaDe`
 * el texto no es especial: es su haftará de siempre.
 */
export function especialDe(ref: string, parasha?: string | null): HaftaraEspecial | null {
  for (const e of HAFTAROT_ESPECIALES) {
    if (parasha && e.propiaDe.includes(parasha)) continue;
    if (e.refs.some((r) => refDentroDe(ref, r))) return e;
  }
  return null;
}
