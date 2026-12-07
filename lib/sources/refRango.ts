// Rangos de versículos a partir de un ref de Sefaria del Tanaj.
//
// Lo usan tres sitios y por eso vive aparte y sin dependencias: el generador
// de la tabla de haftarot (scripts/gen-tabla-haftarot.mjs), el guardián
// `npm run parasha:check` y el motor, que tiene que saber a qué parashá
// pertenece el versículo que el lector abrió. Un ref de Talmud, de Midrash o
// de cualquier obra con secciones con nombre NO se parsea: devuelve null, que
// es la respuesta honesta («esto no es un rango de versículos»).
//
// Formas que entiende, todas tal como las escribe Sefaria:
//   "Genesis 41"              → 41:1 hasta el final del capítulo 41
//   "Genesis 41:5"            → 41:5 hasta 41:5
//   "Genesis 41:5-10"         → 41:5 hasta 41:10
//   "Genesis 41:1-44:17"      → 41:1 hasta 44:17
//   "Genesis 41-44"           → 41:1 hasta el final del capítulo 44

export interface Punto {
  cap: number;
  vers: number;
}

export interface Rango {
  libro: string;
  desde: Punto;
  hasta: Punto;
}

/** Un versículo más alto que cualquiera real: «hasta el final del capítulo». */
const FIN_DE_CAPITULO = 9999;

const RE_RANGO = /^(.+?) (\d+)(?::(\d+))?(?:-(\d+)(?::(\d+))?)?$/;

export function parseRango(ref: string): Rango | null {
  const m = RE_RANGO.exec(ref.trim());
  if (!m) return null;
  const libro = m[1];
  const c1 = Number(m[2]);
  const v1 = m[3] !== undefined ? Number(m[3]) : null;
  const a = m[4] !== undefined ? Number(m[4]) : null;
  const b = m[5] !== undefined ? Number(m[5]) : null;

  const desde: Punto = { cap: c1, vers: v1 ?? 1 };
  let hasta: Punto;
  if (a === null) hasta = { cap: c1, vers: v1 ?? FIN_DE_CAPITULO };
  else if (b !== null) hasta = { cap: a, vers: b };
  else if (v1 !== null) hasta = { cap: c1, vers: a }; // "c:v-w"
  else hasta = { cap: a, vers: FIN_DE_CAPITULO }; // "c-d"

  // Un ref mal formado («Genesis 41:1-14:5», que aparece cuando se le pega un
  // versículo a un ref que ya era un tramo) deja el final antes del principio.
  // No se adivina qué quiso decir: el rango se queda en su punto de partida.
  if (clave(hasta) < clave(desde)) hasta = desde;
  return { libro, desde, hasta };
}

export function clave(p: Punto): number {
  return p.cap * 10000 + p.vers;
}

/** ¿El punto cae dentro del rango? (mismo libro) */
export function contiene(r: Rango, libro: string, p: Punto): boolean {
  return r.libro === libro && clave(p) >= clave(r.desde) && clave(p) <= clave(r.hasta);
}

/** ¿Los dos rangos comparten al menos un versículo? */
export function solapan(a: Rango, b: Rango): boolean {
  return (
    a.libro === b.libro &&
    clave(a.desde) <= clave(b.hasta) &&
    clave(b.desde) <= clave(a.hasta)
  );
}

/** Atajo: ¿se solapan dos refs? false si alguno no es un rango de versículos. */
export function refsSolapan(a: string, b: string): boolean {
  const ra = parseRango(a);
  const rb = parseRango(b);
  return !!ra && !!rb && solapan(ra, rb);
}

/** ¿El rango `dentro` cae entero dentro de `fuera`? */
export function dentroDe(dentro: Rango, fuera: Rango): boolean {
  return (
    dentro.libro === fuera.libro &&
    clave(dentro.desde) >= clave(fuera.desde) &&
    clave(dentro.hasta) <= clave(fuera.hasta)
  );
}

/** Atajo con refs. false si alguno no es un rango de versículos. */
export function refDentroDe(dentro: string, fuera: string): boolean {
  const a = parseRango(dentro);
  const b = parseRango(fuera);
  return !!a && !!b && dentroDe(a, b);
}
