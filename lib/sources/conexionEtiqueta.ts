// La etiqueta de un chip de «Conexiones» en la caja de la parashá.
//
// REGLA DE MARCA: la audiencia no lee hebreo ni inglés. Español primero; el
// hebreo como apoyo. Los títulos que Sefaria pone a sus selecciones («Royal
// Dreams», «Echoes of a Curse») NO se muestran nunca: ni siquiera viajan desde
// el servidor. La etiqueta se arma con:
//   · el nombre de la obra en el idioma activo si lo tenemos en BOOK_NAMES;
//   · si no, su título de Sefaria cuando es transliteración hebrea («Makkot»,
//     «Mei HaShiloach») y su título HEBREO cuando el de Sefaria es inglés;
//   · en farsi, sin nombre persa autorizado, el hebreo (como ya hace la
//     estantería de obras: no se mete inglés en una interfaz persa);
//   · el lugar, que el servidor ya limpió de palabras inglesas; los nombres de
//     parashá que conserva («Miketz 3:4») salen con el nombre verificado del
//     registro de obras («Mikets 3:4»).

import type { ConexionParasha } from "@/lib/relations/parashaConexiones";
import { BOOK_NAMES, localizedRef, localizedSectionsIn } from "@/lib/sources/bookNames";

// Palabras que delatan un título inglés de Sefaria («Duties of the Heart»,
// «Essays in Ethics»). Si el título las lleva y no tenemos nombre propio, se
// cae al hebreo.
const PALABRA_INGLESA = /\b(of|the|on|and|in|for|to|Book|Essays?|Commentary|Letters?|Guide|Duties|Path|Ways?|Gates?)\b/;

export function etiquetaConexion(
  c: Pick<ConexionParasha, "obra" | "obraHe" | "sobre" | "lugar">,
  locale: string
): string {
  const n = BOOK_NAMES[c.obra];
  let obra: string;
  if (locale === "fa") {
    obra = n?.fa ?? (c.obraHe || c.obra);
  } else if (locale === "en") {
    obra = n?.en ?? c.obra;
  } else {
    obra = n?.es ?? (PALABRA_INGLESA.test(c.obra) && c.obraHe ? c.obraHe : c.obra);
  }
  if (c.sobre) return `${obra} · ${localizedRef(c.sobre, locale)}`;
  return c.lugar ? `${obra} ${localizedSectionsIn(c.lugar, locale)}` : obra;
}
