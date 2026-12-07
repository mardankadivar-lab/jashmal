#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GENERADOR DE LA TABLA DE HAFTAROT REGULARES
 * ─────────────────────────────────────────────────────────────────────────
 *  Sefaria da la haftará de una FECHA, no la de una parashá. Si el sábado es
 *  Rosh Jódesh, Janucá, una de las cuatro parashiot o Shabat Shuvá, lo que da
 *  es la del día. El motor, en cambio, necesita la REGULAR de cada parashá —
 *  la que va con ella cuando el calendario no interviene— para cualquier
 *  versículo de la Torá que el lector abra, no solo los de esta semana.
 *
 *  Este script la saca de la única fuente que no adivina: recorre el
 *  calendario de Sefaria sábado a sábado (Diáspora, costumbre asquenazí y
 *  sefardí), aparta las especiales con la lista explícita de
 *  lib/sources/haftarotEspeciales.ts y se queda, para cada parashá, con lo que
 *  Sefaria leyó las demás semanas. Nada sale de memoria: si una parashá no
 *  tiene una lectura regular clara, queda MARCADA como dudosa para que el
 *  editor-erudito la verifique, con todo lo que se vio y cuántas veces.
 *
 *  Escribe además, para el motor y para la caja de la parashá:
 *  · el rango de versículos de cada parashá (alts.Parasha de Sefaria), para
 *    saber a qué parashá pertenece un versículo sin ir a la red;
 *  · el slug del topic de Sefaria de cada parashá, VERIFICADO: el topic tiene
 *    que traer el campo `parasha` igual a la parashá (un 200 no basta: los
 *    topics de las combinadas responden 200 y vienen vacíos).
 *
 *  Por qué tan despacio: Sefaria corta con 429 en cuanto se le piden unas
 *  decenas de cosas seguidas. Dos peticiones a la vez, pausa entre cada una y
 *  reintento con espera creciente. Lo descargado se guarda en una caché FUERA
 *  del repo (node_modules/.cache) y se reanuda si se corta: lo que se commitea
 *  es solo la tabla destilada.
 *
 *  OJO con el rango: el calendario de Sefaria solo tiene datos desde finales
 *  de 2016 hasta 2031. Antes devuelve siempre el mismo registro y después nada;
 *  los duplicados seguidos se descartan, así que pedir de más no ensucia.
 *
 *  Uso:
 *    node scripts/gen-tabla-haftarot.mjs                 # descarga (o reanuda) y escribe
 *    node scripts/gen-tabla-haftarot.mjs --offline       # solo con la caché
 *    node scripts/gen-tabla-haftarot.mjs --desde 2016-01-02 --hasta 2031-12-27
 *    node scripts/gen-tabla-haftarot.mjs --crudo <archivo.json>
 * ─────────────────────────────────────────────────────────────────────────
 */
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = pathToFileURL(join(RAIZ, "/")).href;
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) return next(new URL(`${spec.slice(2)}.ts`, ROOT).href, ctx);
    return next(spec, ctx);
  },
});

const { especialDe, HAFTAROT_ESPECIALES } = await import("@/lib/sources/haftarotEspeciales");
const { HAFTAROT_DISCUTIDAS } = await import("@/lib/sources/haftarotVerificadas");

// ── Argumentos ────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const arg = (k, def) => {
  const i = args.indexOf(k);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const OFFLINE = args.includes("--offline");
const DESDE = arg("--desde", "2016-01-02");
const HASTA = arg("--hasta", "2031-12-27");
const CRUDO = arg("--crudo", join(RAIZ, "node_modules/.cache/jashmal/haftarot-crudo.json"));
const SALIDA = join(RAIZ, "lib/sources/haftarot.generated.ts");

const BASE = "https://www.sefaria.org/api";
const LIBROS_TORA = ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"];
const COSTUMBRES = ["ashkenazi", "sephardi"];
const CONCURRENCIA = 2;
const PAUSA_MS = 450;

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Caché cruda (reanudable) ──────────────────────────────────────────────
let crudo = { version: 1, porciones: null, indices: {}, calendario: {} };
if (existsSync(CRUDO)) {
  crudo = { ...crudo, ...JSON.parse(readFileSync(CRUDO, "utf8")) };
  console.log(`Caché cruda: ${CRUDO} (${Object.keys(crudo.calendario).length} fechas guardadas)`);
} else if (OFFLINE) {
  console.error(`--offline sin caché: no existe ${CRUDO}`);
  process.exit(1);
}
function guardaCrudo() {
  mkdirSync(dirname(CRUDO), { recursive: true });
  writeFileSync(CRUDO, JSON.stringify(crudo));
}

async function pideJSON(url) {
  for (let intento = 1; intento <= 7; intento++) {
    try {
      const r = await fetch(url);
      const texto = await r.text();
      if (r.ok) {
        try {
          return JSON.parse(texto);
        } catch {
          /* HTML de error con 200: se reintenta */
        }
      }
      if (r.status === 404) return null;
    } catch {
      /* red: se reintenta */
    }
    const espera = 4000 * intento;
    process.stdout.write(`  · Sefaria no responde bien, espero ${espera / 1000}s (${url.slice(BASE.length)})\n`);
    await dormir(espera);
  }
  throw new Error(`Sefaria no respondió tras 7 intentos: ${url}`);
}

// ── Normalización de nombres ──────────────────────────────────────────────
// El calendario dice "Lech-Lecha", el índice "Lech Lecha", el topic
// "Lech-Lecha"; "Ha'Azinu" / "Haazinu". Se compara sin mayúsculas, sin
// apóstrofos y sin espacios ni guiones.
const norm = (s) => s.toLowerCase().replace(/['’ʼ`]/g, "").replace(/[\s\-]/g, "");

// ── 1. Topics de las 54 parashot ──────────────────────────────────────────
async function cargaPorciones() {
  if (crudo.porciones) return;
  console.log("Topics de las parashot (torah-portions)…");
  const t = await pideJSON(`${BASE}/topics/torah-portions?with_links=1`);
  const slugs = (t?.links?.["displays-above"]?.links ?? []).map((l) => l.topic);
  const porciones = [];
  for (const slug of slugs) {
    const j = await pideJSON(`${BASE}/v2/topics/${slug}`);
    porciones.push({ slug, parasha: j?.parasha ?? null, he: j?.primaryTitle?.he ?? null });
    await dormir(PAUSA_MS);
  }
  crudo.porciones = porciones;
  guardaCrudo();
}

// ── 2. Rangos de cada parashá (alts.Parasha del índice del libro) ─────────
async function cargaIndices() {
  for (const libro of LIBROS_TORA) {
    if (crudo.indices[libro]) continue;
    const idx = await pideJSON(`${BASE}/v2/index/${encodeURIComponent(libro)}`);
    crudo.indices[libro] = (idx?.alts?.Parasha?.nodes ?? []).map((n) => ({
      titulo: n.title ?? n.sharedTitle,
      he: n.heTitle ?? "",
      wholeRef: n.wholeRef,
    }));
    guardaCrudo();
    await dormir(PAUSA_MS);
  }
}

// ── 3. El calendario, sábado a sábado ─────────────────────────────────────
function sabados(desde, hasta) {
  const out = [];
  const d = new Date(`${desde}T12:00:00Z`);
  while (d.getUTCDay() !== 6) d.setUTCDate(d.getUTCDate() + 1);
  const fin = new Date(`${hasta}T12:00:00Z`);
  for (; d <= fin; d.setUTCDate(d.getUTCDate() + 7)) out.push(d.toISOString().slice(0, 10));
  return out;
}

async function cargaCalendario() {
  const pendientes = [];
  for (const fecha of sabados(DESDE, HASTA)) {
    for (const c of COSTUMBRES) {
      if (!crudo.calendario[`${fecha}|${c}`]) pendientes.push([fecha, c]);
    }
  }
  if (pendientes.length === 0) return;
  console.log(`Calendario: ${pendientes.length} consultas pendientes (${CONCURRENCIA} a la vez)…`);
  let hechas = 0;
  async function obrero() {
    while (pendientes.length > 0) {
      const [fecha, c] = pendientes.shift();
      const [y, m, d] = fecha.split("-").map(Number);
      const j = await pideJSON(
        `${BASE}/calendars?diaspora=1&custom=${c}&year=${y}&month=${m}&day=${d}`
      );
      const items = j?.calendar_items ?? [];
      const p = items.find((i) => i?.title?.en === "Parashat Hashavua");
      crudo.calendario[`${fecha}|${c}`] = p
        ? {
            parasha: p.displayValue?.en ?? "",
            he: p.displayValue?.he ?? "",
            ref: p.ref ?? "",
            haftarot: items
              .filter((i) => /^Haftarah/.test(i?.title?.en ?? ""))
              .map((i) => ({ titulo: i.title.en, ref: i.ref })),
          }
        : { vacio: true };
      hechas++;
      if (hechas % 50 === 0) {
        guardaCrudo();
        console.log(`  ${hechas} hechas, quedan ${pendientes.length}`);
      }
      await dormir(PAUSA_MS);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCIA }, obrero));
  guardaCrudo();
}

if (!OFFLINE) {
  await cargaPorciones();
  await cargaIndices();
  await cargaCalendario();
}

// ══ ANÁLISIS (sin red a partir de aquí) ════════════════════════════════════
const problemas = [];

// Las 54 parashot sueltas, en orden de lectura, con su rango.
const PARASHOT = [];
for (const libro of LIBROS_TORA) {
  for (const n of crudo.indices[libro] ?? []) {
    PARASHOT.push({ nombreIndice: n.titulo, he: n.he, libro, wholeRef: n.wholeRef });
  }
}
if (PARASHOT.length !== 54) problemas.push(`El índice da ${PARASHOT.length} parashot, no 54.`);
const porClave = new Map(PARASHOT.map((p) => [norm(p.nombreIndice), p]));

// Slugs de topic verificados por su campo `parasha`.
for (const t of crudo.porciones ?? []) {
  if (!t.parasha) {
    problemas.push(`Topic ${t.slug}: sin campo "parasha" (no se usa).`);
    continue;
  }
  const p = porClave.get(norm(t.parasha));
  if (!p) {
    problemas.push(`Topic ${t.slug} dice parasha="${t.parasha}" y no casa con ninguna parashá del índice.`);
    continue;
  }
  if (p.topicSlug) problemas.push(`Dos topics para ${p.nombreIndice}: ${p.topicSlug} y ${t.slug}.`);
  p.topicSlug = t.slug;
  p.nombreTopic = t.parasha;
}

/** Nombre del calendario → { suelta } | { partes:[a,b] } | null */
function resuelve(nombre) {
  const p = porClave.get(norm(nombre));
  if (p) return { suelta: p };
  // Combinada: se prueba cada guion como frontera ("Lech-Lecha" ya casó arriba).
  for (let i = nombre.indexOf("-"); i >= 0; i = nombre.indexOf("-", i + 1)) {
    const a = porClave.get(norm(nombre.slice(0, i)));
    const b = porClave.get(norm(nombre.slice(i + 1)));
    if (a && b) return { partes: [a, b] };
  }
  return null;
}

// Observaciones por costumbre: consecutivas idénticas = el mismo registro
// visto dos veces (un sábado festivo devuelve la lectura del siguiente, y
// fuera del rango del calendario se repite siempre la misma).
const COMBINADAS = new Map(); // nombre → { nombre, he, partes }
const obs = { ashkenazi: [], sephardi: [] };
const FIESTA = /Pesach|Sukkot|Shavuot|Yom Kippur|Rosh Hashana|Shmini Atzeret|Shemini Atzeret|Simchat Torah/i;
let fiestas = 0;
let primera = null;
let ultima = null;
for (const c of COSTUMBRES) {
  let anterior = "";
  for (const fecha of sabados(DESDE, HASTA)) {
    const r = crudo.calendario[`${fecha}|${c}`];
    if (!r || r.vacio) continue;
    const firma = JSON.stringify([r.parasha, r.ref, r.haftarot]);
    if (firma === anterior) continue;
    anterior = firma;
    const res = resuelve(r.parasha);
    if (!res) {
      // Los Shabatot de fiesta vienen en el calendario como si fueran una
      // parashá («Pesach I», «Sukkot Shabbat Chol haMoed», «Yom Kippur»).
      // Su haftará es la de la fiesta: no es de ninguna parashá y se aparta.
      if (FIESTA.test(r.parasha)) fiestas++;
      else problemas.push(`Parashá del calendario sin casar: "${r.parasha}" (${fecha}).`);
      continue;
    }
    let nombre;
    if (res.suelta) {
      nombre = res.suelta.nombreIndice;
      res.suelta.nombre ??= r.parasha;
    } else {
      nombre = r.parasha;
      if (!COMBINADAS.has(nombre)) {
        COMBINADAS.set(nombre, {
          nombre,
          he: r.he,
          partes: res.partes.map((p) => p.nombreIndice),
        });
      }
    }
    obs[c].push({ fecha, nombre, nombreCal: r.parasha, haftarot: r.haftarot.map((h) => h.ref) });
    if (!primera || fecha < primera) primera = fecha;
    if (!ultima || fecha > ultima) ultima = fecha;
  }
}

// El nombre del calendario manda (es el que ve el lector en la caja); si una
// parashá nunca apareció suelta (V'Zot HaBerajá no se lee en Shabat) se queda
// el del índice.
for (const p of PARASHOT) p.nombre ??= p.nombreIndice;

// Familia de una parashá: ella y sus partes, para no confundir «la regular de
// Masei vista bajo Matot-Masei» con una haftará compartida entre parashot.
const familia = (nombre) => {
  const c = COMBINADAS.get(nombre);
  return c ? new Set([nombre, ...c.partes]) : new Set([nombre]);
};
const emparentadas = (a, b) => {
  const fa = familia(a);
  const fb = familia(b);
  return [...fa].some((x) => fb.has(x));
};

// Clasifica cada observación: la parte especial se aparta; lo que queda es la
// candidata a regular.
const candidatas = { ashkenazi: new Map(), sephardi: new Map() }; // nombre → Map(clave → veces)
const especialesVistas = { ashkenazi: new Map(), sephardi: new Map() }; // nombre → Map(clave → veces)
const dondeSeVe = { ashkenazi: new Map(), sephardi: new Map() }; // clave → Set(nombre)
const nombreCal = (nombre) =>
  COMBINADAS.get(nombre)?.nombre ?? PARASHOT.find((p) => p.nombreIndice === nombre)?.nombre ?? nombre;
for (const c of COSTUMBRES) {
  for (const o of obs[c]) {
    const nc = nombreCal(o.nombre);
    // propiaDe se escribe con el nombre del calendario Y se prueba también el
    // del índice, por si difieren en un apóstrofo.
    const esp = (ref) => especialDe(ref, nc) && especialDe(ref, o.nombre);
    const regulares = o.haftarot.filter((r) => !esp(r));
    const especiales = o.haftarot.filter((r) => esp(r));
    if (especiales.length > 0) {
      const k = especiales.join(" + ");
      const m = especialesVistas[c].get(o.nombre) ?? new Map();
      m.set(k, (m.get(k) ?? 0) + 1);
      especialesVistas[c].set(o.nombre, m);
    }
    // Si quedó solo un AÑADIDO de la especial pegado a nada, no hay regular.
    if (regulares.length === 0) continue;
    // Si hubo especial y queda algo, es «regular + añadidos»: cuenta la regular.
    const k = regulares.join(" + ");
    const m = candidatas[c].get(o.nombre) ?? new Map();
    m.set(k, (m.get(k) ?? 0) + 1);
    candidatas[c].set(o.nombre, m);
    const s = dondeSeVe[c].get(k) ?? new Set();
    s.add(o.nombre);
    dondeSeVe[c].set(k, s);
  }
}

const nombreLegible = (n) => nombreCal(n);

/** Elige la regular de una parashá en una costumbre y explica las dudas. */
function elige(nombre, c) {
  const m = candidatas[c].get(nombre) ?? new Map();
  const lista = [...m.entries()].map(([k, veces]) => {
    const compartidaCon = [...(dondeSeVe[c].get(k) ?? [])].filter((o) => !emparentadas(o, nombre));
    return { k, veces, compartidaCon };
  });
  lista.sort((a, b) => b.veces - a.veces);
  const dudas = [];
  if (lista.length === 0) {
    const esp = [...(especialesVistas[c].get(nombre)?.keys() ?? [])];
    dudas.push(
      esp.length > 0
        ? `nunca se vio su regular: todas las veces cayó una especial (${esp.join(" · ")})`
        : "nunca aparece en el calendario de Shabat"
    );
    const otrasEsp = [...(especialesVistas[c].get(nombre) ?? [])].map(([k, veces]) => ({
      haftara: k,
      veces,
      motivo: "especial",
    }));
    return { regular: null, veces: 0, dudas, otras: otrasEsp };
  }
  // Las no compartidas ganan a las compartidas; dentro, la más frecuente.
  const propias = lista.filter((x) => x.compartidaCon.length === 0);
  const pool = propias.length > 0 ? propias : lista;
  const elegida = pool[0];
  if (pool.length > 1 && pool[1].veces === elegida.veces) {
    dudas.push(`empate entre ${pool.map((x) => `${x.k} (${x.veces})`).join(" y ")}`);
  }
  if (lista.length > 1) {
    dudas.push(
      `Sefaria dio más de una lectura no especial: ${lista
        .map((x) => `${x.k} ×${x.veces}${x.compartidaCon.length ? ` [también en ${x.compartidaCon.map(nombreLegible).join(", ")}]` : ""}`)
        .join(" · ")}`
    );
  } else if (elegida.compartidaCon.length > 0) {
    dudas.push(`la misma haftará aparece también en ${elegida.compartidaCon.map(nombreLegible).join(", ")}`);
  }
  if (elegida.veces < 2 && lista.length === 1) dudas.push("vista una sola vez");
  const otras = lista
    .filter((x) => x !== elegida)
    .map((x) => ({ haftara: x.k, veces: x.veces, motivo: x.compartidaCon.length ? "compartida" : "minoritaria" }));
  for (const [k, veces] of especialesVistas[c].get(nombre) ?? []) {
    otras.push({ haftara: k, veces, motivo: "especial" });
  }
  return { regular: elegida.k.split(" + "), veces: elegida.veces, dudas, otras };
}

// Las que la gerencia manda tratar como dudosas aunque Sefaria sea constante
// (costumbre discutida): lib/sources/haftarotVerificadas.ts.
const llano = (x) => x.toLowerCase().replace(/['’\s-]/g, "");
function ficha(nombre, nombreCalendario = nombre) {
  const out = { haftara: {}, veces: {}, otras: {}, dudosa: {}, avisos: [] };
  for (const c of COSTUMBRES) {
    const r = elige(nombre, c);
    out.haftara[c] = r.regular;
    out.veces[c] = r.veces;
    out.otras[c] = r.otras;
    out.dudosa[c] = [...r.dudas];
    for (const d of HAFTAROT_DISCUTIDAS) {
      if (d.costumbre === c && [nombre, nombreCalendario].some((n) => llano(n) === llano(d.parasha))) {
        out.dudosa[c].push(d.motivo);
      }
    }
  }
  return out;
}
const tieneDudas = (f) => COSTUMBRES.some((c) => f.dudosa[c].length > 0) || f.avisos.length > 0;
const textoDudas = (f) =>
  [
    ...COSTUMBRES.flatMap((c) => f.dudosa[c].map((d) => `${c === "ashkenazi" ? "asquenazí" : "sefardí"}: ${d}`)),
    ...f.avisos,
  ].join(" | ");

const filasSueltas = PARASHOT.map((p) => {
  const f = ficha(p.nombreIndice, p.nombre);
  if (!p.topicSlug) f.avisos.push("sin topic de Sefaria verificado");
  return { ...p, ...f };
});
const filasCombinadas = [...COMBINADAS.values()]
  .map((c) => {
    const f = ficha(c.nombre);
    const slugs = c.partes.map((n) => PARASHOT.find((p) => p.nombreIndice === n)?.topicSlug ?? null);
    if (slugs.some((s) => !s)) f.avisos.push("falta el topic verificado de alguna de sus partes");
    return { ...c, topicSlugs: slugs, ...f };
  })
  .sort(
    (a, b) =>
      PARASHOT.findIndex((p) => p.nombreIndice === a.partes[0]) -
      PARASHOT.findIndex((p) => p.nombreIndice === b.partes[0])
  );

// Especiales de la lista que Sefaria nunca devolvió en todo el rango: o la
// lista está mal escrita o Sefaria lo escribe de otra forma. Se avisa.
const todasVistas = new Set();
for (const c of COSTUMBRES) for (const o of obs[c]) for (const r of o.haftarot) todasVistas.add(r);
for (const e of HAFTAROT_ESPECIALES) {
  for (const r of e.refs) {
    if (!todasVistas.has(r)) problemas.push(`Especial "${e.clave}": Sefaria nunca devolvió exactamente "${r}" en el rango.`);
  }
}
// Y al revés: haftarot que aparecen bajo varias parashot sin parentesco y que
// la lista no recoge. Son las candidatas a especial que faltan.
const sospechosas = [];
for (const c of COSTUMBRES) {
  for (const [k, donde] of dondeSeVe[c]) {
    const ns = [...donde];
    const sueltas = ns.filter((a) => ns.some((b) => b !== a && !emparentadas(a, b)));
    if (sueltas.length > 0) sospechosas.push(`${c}: ${k} → ${ns.map(nombreLegible).join(", ")}`);
  }
}

// ── Escritura ─────────────────────────────────────────────────────────────
const q = (s) => JSON.stringify(s);
const qa = (a) => (a ? `[${a.map(q).join(", ")}]` : "null");
const hoy = new Date().toISOString().slice(0, 10);
const dudosas = [...filasSueltas, ...filasCombinadas].filter(tieneDudas);

function dudosaTS(d) {
  return `{ ashkenazi: [${d.ashkenazi.map(q).join(", ")}], sephardi: [${d.sephardi.map(q).join(", ")}] }`;
}

function otrasTS(otras) {
  return `{ ashkenazi: [${otras.ashkenazi.map((o) => `{ haftara: ${q(o.haftara)}, veces: ${o.veces}, motivo: ${q(o.motivo)} }`).join(", ")}], sephardi: [${otras.sephardi.map((o) => `{ haftara: ${q(o.haftara)}, veces: ${o.veces}, motivo: ${q(o.motivo)} }`).join(", ")}] }`;
}

const ts = `// AUTO-GENERADO por scripts/gen-tabla-haftarot.mjs. No editar a mano.
//
// Fuente: calendario de Sefaria (https://www.sefaria.org/api/calendars,
// Diáspora, costumbres asquenazí y sefardí), recorrido sábado a sábado del
// ${primera} al ${ultima}, más los índices de la Torá (alts.Parasha) y los
// topics de las parashot. Destilado el ${hoy}.
//
// La haftará REGULAR de cada parashá es la que Sefaria leyó con ella las
// semanas en que el calendario no puso una especial (lista explícita en
// lib/sources/haftarotEspeciales.ts). Nada se escribe de memoria. Las
// parashot con \`dudosa\` no vacía (por costumbre) las tiene que verificar el
// editor-erudito: el motor NO usa una regular dudosa hasta que el
// editor-erudito la confirma en lib/sources/haftarotVerificadas.ts.
//
// ${filasSueltas.length} parashot sueltas, ${filasCombinadas.length} combinadas, ${dudosas.length} marcadas como dudosas.

export type Costumbre = "ashkenazi" | "sephardi";

export interface OtraHaftara {
  haftara: string;
  veces: number;
  /** especial: la del día (Rosh Jódesh, Janucá…) · compartida: aparece en
   * otra parashá sin parentesco · minoritaria: otra lectura menos frecuente. */
  motivo: "especial" | "compartida" | "minoritaria";
}

export interface ParashaCongelada {
  /** Nombre del calendario de Sefaria (el que ve el lector), ej. "Miketz". */
  nombre: string;
  /** Nombre en el índice del libro, si difiere ("Lech Lecha"). */
  nombreIndice: string;
  he: string;
  libro: string;
  /** Rango completo de la parashá en la Torá. */
  wholeRef: string;
  /** Topic de Sefaria verificado por su campo \`parasha\`. */
  topicSlug: string | null;
  /** Haftará regular por costumbre (uno o varios refs), o null si no se vio. */
  haftara: Record<Costumbre, string[] | null>;
  /** Cuántas semanas respaldan la elegida. */
  veces: Record<Costumbre, number>;
  otras: Record<Costumbre, OtraHaftara[]>;
  /** Por costumbre. Vacío = limpia; si no, lo que el editor-erudito tiene que
   * mirar antes de que el motor use esa regular. */
  dudosa: Record<Costumbre, string[]>;
  /** Avisos que no son de la haftará (p. ej. un topic sin verificar). */
  avisos: string[];
}

export interface CombinadaCongelada {
  nombre: string;
  he: string;
  partes: [string, string];
  /** Los topics de sus dos partes (los de las combinadas vienen vacíos). */
  topicSlugs: [string | null, string | null];
  haftara: Record<Costumbre, string[] | null>;
  veces: Record<Costumbre, number>;
  otras: Record<Costumbre, OtraHaftara[]>;
  dudosa: Record<Costumbre, string[]>;
  avisos: string[];
}

export const RANGO_OBSERVADO = { desde: ${q(primera)}, hasta: ${q(ultima)} } as const;

export const PARASHOT: ParashaCongelada[] = [
${filasSueltas
  .map(
    (p) => `  {
    nombre: ${q(p.nombre)},
    nombreIndice: ${q(p.nombreIndice)},
    he: ${q(p.he)},
    libro: ${q(p.libro)},
    wholeRef: ${q(p.wholeRef)},
    topicSlug: ${p.topicSlug ? q(p.topicSlug) : "null"},
    haftara: { ashkenazi: ${qa(p.haftara.ashkenazi)}, sephardi: ${qa(p.haftara.sephardi)} },
    veces: { ashkenazi: ${p.veces.ashkenazi}, sephardi: ${p.veces.sephardi} },
    otras: ${otrasTS(p.otras)},
    dudosa: ${dudosaTS(p.dudosa)},
    avisos: [${p.avisos.map(q).join(", ")}],
  },`
  )
  .join("\n")}
];

export const COMBINADAS: CombinadaCongelada[] = [
${filasCombinadas
  .map(
    (c) => `  {
    nombre: ${q(c.nombre)},
    he: ${q(c.he)},
    partes: [${c.partes.map(q).join(", ")}],
    topicSlugs: [${c.topicSlugs.map((s) => (s ? q(s) : "null")).join(", ")}],
    haftara: { ashkenazi: ${qa(c.haftara.ashkenazi)}, sephardi: ${qa(c.haftara.sephardi)} },
    veces: { ashkenazi: ${c.veces.ashkenazi}, sephardi: ${c.veces.sephardi} },
    otras: ${otrasTS(c.otras)},
    dudosa: ${dudosaTS(c.dudosa)},
    avisos: [${c.avisos.map(q).join(", ")}],
  },`
  )
  .join("\n")}
];
`;

writeFileSync(SALIDA, ts);

console.log(`\nEscrito ${SALIDA}`);
console.log(`Rango observado: ${primera} → ${ultima}`);
console.log(`Observaciones: asquenazí ${obs.ashkenazi.length}, sefardí ${obs.sephardi.length} (Shabatot de fiesta apartados: ${fiestas})`);
console.log(`Parashot: ${filasSueltas.length} sueltas, ${filasCombinadas.length} combinadas`);
console.log(`\nDUDOSAS (${dudosas.length}):`);
for (const d of dudosas) console.log(`  · ${d.nombre}: ${textoDudas(d)}`);
console.log(`\nHAFTAROT COMPARTIDAS ENTRE PARASHOT SIN PARENTESCO (${sospechosas.length}):`);
for (const s of sospechosas) console.log(`  · ${s}`);
if (problemas.length) {
  console.log(`\nAVISOS (${problemas.length}):`);
  for (const p of problemas) console.log(`  · ${p}`);
}
