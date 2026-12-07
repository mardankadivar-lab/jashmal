#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GUARDIÁN DE LA PARASHÁ: HAFTAROT Y CONEXIONES
 * ─────────────────────────────────────────────────────────────────────────
 *  La caja «Parashá de la semana» y el bloque <parasha> del motor se apoyan
 *  en una tabla congelada (lib/sources/haftarot.generated.ts, la escribe
 *  scripts/gen-tabla-haftarot.mjs desde el calendario de Sefaria). Un fallo
 *  ahí no da error: da un estudio que le atribuye a una parashá la haftará de
 *  Janucá, o una caja que no ofrece conexiones. Por eso se comprueba aquí,
 *  SIN RED, sobre lo congelado:
 *
 *   1. Las 54 parashot están, con su rango, y cubren la Torá sin huecos.
 *   2. Las 7 combinadas de la Diáspora están, con sus dos partes.
 *   3. Ninguna especial (Rosh Jódesh, Janucá, las cuatro parashiot, HaGadol,
 *      Shuvá, Majar Jódesh, las tres de aflicción) figura como regular.
 *   4. Cada parashá tiene su topic de Sefaria verificado; cada combinada, los
 *      de sus dos partes.
 *   5. Las verificaciones del editor-erudito eligen haftarot que Sefaria dio.
 *   6. La lista de especiales nombra parashot que existen.
 *   7. El filtro de «moderno» y las etiquetas de los chips hacen lo que dicen.
 *
 *  Las parashot marcadas como dudosas NO son un error: se listan para el
 *  editor-erudito. Lo que es error es que una dudosa se cuele sin marca.
 *
 *  Uso:  npm run parasha:check
 * ─────────────────────────────────────────────────────────────────────────
 */
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const ROOT = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "..", "/")).href;
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) return next(new URL(`${spec.slice(2)}.ts`, ROOT).href, ctx);
    return next(spec, ctx);
  },
});

const { PARASHOT, COMBINADAS, RANGO_OBSERVADO } = await import("@/lib/sources/haftarot.generated");
const { HAFTAROT_ESPECIALES, especialDe } = await import("@/lib/sources/haftarotEspeciales");
const { HAFTAROT_VERIFICADAS, HAFTAROT_DISCUTIDAS } = await import("@/lib/sources/haftarotVerificadas");
const { parashaDeRef, parashotDeHaftara, especialesDeHaftara, fichaDeParasha, regularUsable } = await import(
  "@/lib/sources/haftarot"
);
const { parseRango } = await import("@/lib/sources/refRango");
const { grupoDe, lugarDe, sobreDe } = await import("@/lib/relations/parashaConexiones");
const { etiquetaConexion } = await import("@/lib/sources/conexionEtiqueta");

let errores = 0;
const fallo = (msg) => {
  errores++;
  console.log(`   ❌ ${msg}`);
};
const ok = (msg) => console.log(`   ✅ ${msg}`);
const aviso = (msg) => console.log(`   ⚠️  ${msg}`);
const COSTUMBRES = ["ashkenazi", "sephardi"];

console.log("\n══════════════════════════════════════════════════════════════");
console.log("  GUARDIÁN DE LA PARASHÁ — haftarot y conexiones");
console.log(`  tabla observada en Sefaria: ${RANGO_OBSERVADO.desde} → ${RANGO_OBSERVADO.hasta}`);
console.log("══════════════════════════════════════════════════════════════");

// ── 1. Las 54 y sus rangos ────────────────────────────────────────────────
console.log("\n① LAS 54 PARASHOT");
if (PARASHOT.length !== 54) fallo(`hay ${PARASHOT.length} parashot sueltas, no 54`);
const LIBROS = ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"];
let huecos = 0;
for (const libro of LIBROS) {
  const del = PARASHOT.filter((p) => p.libro === libro).map((p) => ({ p, r: parseRango(p.wholeRef) }));
  if (del.some((x) => !x.r)) {
    fallo(`${libro}: algún wholeRef no se puede leer`);
    continue;
  }
  if (del[0].r.desde.cap !== 1 || del[0].r.desde.vers !== 1) {
    fallo(`${libro}: la primera parashá no empieza en 1:1 (${del[0].p.wholeRef})`);
    huecos++;
  }
  for (let i = 1; i < del.length; i++) {
    const a = del[i - 1].r.hasta;
    const b = del[i].r.desde;
    const seguido = (b.cap === a.cap && b.vers === a.vers + 1) || (b.cap === a.cap + 1 && b.vers === 1);
    if (!seguido) {
      fallo(`${libro}: entre ${del[i - 1].p.nombre} (${del[i - 1].p.wholeRef}) y ${del[i].p.nombre} (${del[i].p.wholeRef}) hay hueco o solape`);
      huecos++;
    }
  }
}
if (PARASHOT.length === 54 && huecos === 0) ok("54 parashot, la Torá cubierta de Génesis 1:1 al final sin huecos ni solapes");

// ── 2. Las combinadas ─────────────────────────────────────────────────────
console.log("\n② COMBINADAS (Diáspora)");
const PARES = [
  ["Vayakhel", "Pekudei"],
  ["Tazria", "Metzora"],
  ["Achrei Mot", "Kedoshim"],
  ["Behar", "Bechukotai"],
  ["Chukat", "Balak"],
  ["Matot", "Masei"],
  ["Nitzavim", "Vayeilech"],
];
const norm = (s) => s.toLowerCase().replace(/['’ʼ`]/g, "").replace(/[\s-]/g, "");
for (const [a, b] of PARES) {
  const c = COMBINADAS.find((x) => norm(x.partes[0]) === norm(a) && norm(x.partes[1]) === norm(b));
  if (!c) fallo(`falta la combinada ${a}-${b}`);
}
for (const c of COMBINADAS) {
  if (!PARES.some(([a, b]) => norm(c.partes[0]) === norm(a) && norm(c.partes[1]) === norm(b))) {
    fallo(`combinada inesperada: ${c.nombre} (${c.partes.join(" + ")})`);
  }
}
if (COMBINADAS.length === 7) ok("las 7 combinadas, cada una con sus dos partes");

// ── 3. Ninguna especial como regular ──────────────────────────────────────
console.log("\n③ NINGUNA ESPECIAL COMO REGULAR");
let especialesColadas = 0;
for (const f of [...PARASHOT, ...COMBINADAS]) {
  for (const c of COSTUMBRES) {
    for (const ref of f.haftara[c] ?? []) {
      const e = especialDe(ref, f.nombre);
      const e2 = "nombreIndice" in f ? especialDe(ref, f.nombreIndice) : e;
      if (e && e2) {
        fallo(`${f.nombre} (${c}): su regular ${ref} es la especial «${e.clave}»`);
        especialesColadas++;
      }
    }
    // Una regular vacía tiene que venir marcada.
    if (!f.haftara[c] && f.dudosa[c].length === 0) fallo(`${f.nombre} (${c}): sin regular y sin marca de dudosa`);
  }
}
for (const v of HAFTAROT_VERIFICADAS) {
  for (const ref of v.haftara) {
    const e = especialDe(ref, v.parasha);
    if (e) fallo(`verificación de ${v.parasha} (${v.costumbre}): ${ref} es la especial «${e.clave}»`);
  }
}
if (especialesColadas === 0) ok("ninguna regular es Rosh Jódesh, Janucá, las cuatro parashiot, HaGadol, Shuvá, Majar Jódesh ni una de las tres de aflicción fuera de su parashá");

// ── 4. Topics verificados ─────────────────────────────────────────────────
console.log("\n④ TOPICS DE SEFARIA");
const sinTopic = PARASHOT.filter((p) => !p.topicSlug || !/^parashat-[a-z-]+$/.test(p.topicSlug));
for (const p of sinTopic) fallo(`${p.nombre}: sin topic verificado`);
const slugs = PARASHOT.map((p) => p.topicSlug).filter(Boolean);
if (new Set(slugs).size !== slugs.length) fallo("dos parashot con el mismo topic");
for (const c of COMBINADAS) {
  if (c.topicSlugs.some((s) => !s)) fallo(`${c.nombre}: falta el topic de alguna parte`);
}
if (sinTopic.length === 0) ok("54 topics verificados por su campo `parasha`; las combinadas usan los de sus partes");

// ── 5. Verificaciones del editor-erudito ──────────────────────────────────
console.log("\n⑤ VERIFICACIONES DEL EDITOR-ERUDITO");
for (const v of HAFTAROT_VERIFICADAS) {
  const f = fichaDeParasha(v.parasha);
  if (!f) {
    fallo(`verificación de «${v.parasha}»: esa parashá no está en la tabla`);
    continue;
  }
  const clave_ = v.haftara.join(" + ");
  const vistas = [
    (f.haftara[v.costumbre] ?? []).join(" + "),
    ...f.otras[v.costumbre].filter((o) => o.motivo !== "especial").map((o) => o.haftara),
  ];
  if (!vistas.includes(clave_)) {
    if (v.fueraDelCalendario && /\d/.test(v.nota)) {
      aviso(`verificación de ${v.parasha} (${v.costumbre}): «${clave_}» no sale del calendario de Sefaria; se acepta por la fuente que cita la nota: ${v.nota}`);
    } else if (v.fueraDelCalendario) {
      fallo(`verificación de ${v.parasha} (${v.costumbre}): «${clave_}» va fuera del calendario y la nota no cita una fuente exacta`);
    } else {
      fallo(`verificación de ${v.parasha} (${v.costumbre}): «${clave_}» no es una lectura que Sefaria diera para ella`);
    }
  }
  for (const r of v.haftara) if (!parseRango(r)) fallo(`verificación de ${v.parasha}: ref ilegible ${r}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.fecha) || !v.nota.trim()) fallo(`verificación de ${v.parasha}: falta fecha o nota`);
}
ok(`${HAFTAROT_VERIFICADAS.length} verificación(es) revisada(s)`);

// Las discutidas por decisión de la gerencia: tienen que salir DUDOSAS en la
// tabla y el motor no puede usar su regular mientras nadie las verifique.
for (const d of HAFTAROT_DISCUTIDAS) {
  const f = fichaDeParasha(d.parasha);
  if (!f) {
    fallo(`discutida «${d.parasha}»: esa parashá no está en la tabla`);
    continue;
  }
  const verificada = HAFTAROT_VERIFICADAS.some((v) => v.costumbre === d.costumbre && norm(v.parasha) === norm(d.parasha));
  if (!f.dudosa[d.costumbre].some((x) => x === d.motivo)) {
    fallo(`discutida ${d.parasha} (${d.costumbre}): la tabla no la marca dudosa — regenera con \`npm run parasha:tabla -- --offline\``);
  }
  if (!verificada && regularUsable(f, d.costumbre)) fallo(`discutida ${d.parasha} (${d.costumbre}): el motor usaría su regular`);
  if (verificada) aviso(`discutida ${d.parasha} (${d.costumbre}) ya tiene verificación: manda la verificación`);
}
ok(`${HAFTAROT_DISCUTIDAS.length} discutida(s) por la gerencia, marcadas dudosas: ${HAFTAROT_DISCUTIDAS.map((d) => `${d.parasha} (${d.costumbre === "ashkenazi" ? "asquenazí" : "sefardí"})`).join(", ")}`);

// ── 6. La lista de especiales ─────────────────────────────────────────────
console.log("\n⑥ LISTA DE ESPECIALES");
for (const e of HAFTAROT_ESPECIALES) {
  for (const r of e.refs) if (!parseRango(r)) fallo(`especial ${e.clave}: ref ilegible ${r}`);
  for (const n of e.propiaDe) if (!fichaDeParasha(n)) fallo(`especial ${e.clave}: propiaDe nombra «${n}», que no está en la tabla`);
}
// Y la excepción tiene que funcionar: Janucá II es especial en Miketz y no en Vayakhel.
if (!especialDe("I Kings 7:40-50", "Miketz")) fallo("Janucá II no se reconoce como especial en Miketz");
if (especialDe("I Kings 7:40-50", "Vayakhel")) fallo("I Reyes 7:40-50 se trata como especial en Vayakhel, donde es la regular");
if (!especialDe("Isaiah 66:1", "Re'eh")) fallo("el añadido de Rosh Jódesh (Isaías 66:1) no se reconoce");
if (especialDe("Hosea 12:13-14:10", "Vayetzei")) fallo("la regular de Vayetzé se confunde con Shuvá");
if (!especialDe("Jeremiah 1:1-2:3", "Pinchas")) fallo("Jeremías 1 (primera de aflicción) no se reconoce como especial en Pinjás");
if (especialDe("Jeremiah 1:1-2:3", "Matot") || especialDe("Jeremiah 1:1-2:3", "Shemot")) fallo("Jeremías 1 se trata como especial en Matot o Shemot, donde es la regular");
if (especialDe("Isaiah 1:1-27", "Devarim")) fallo("Isaías 1 se trata como especial en Devarim, donde es la regular");
ok(`${HAFTAROT_ESPECIALES.length} especiales; excepciones por parashá comprobadas`);

// ── 7. Ubicación, filtro de moderno y etiquetas ───────────────────────────
console.log("\n⑦ UBICACIÓN, FILTRO DE «MODERNO» Y ETIQUETAS");
const ubica = [
  ["Genesis 41:5", "Miketz"],
  ["Genesis 44:17", "Miketz"],
  ["Genesis 44:18", "Vayigash"],
  ["Genesis 6", "Bereshit"],
  ["Genesis 41:1-44:17", "Miketz"],
  ["Numbers 25:10", "Pinchas"],
  ["Bereshit Rabbah 89:8", null],
  ["I Kings 3:15", null],
];
for (const [ref, esperado] of ubica) {
  const p = parashaDeRef(ref);
  const nombre = p ? p.nombreIndice : null;
  if (norm(nombre ?? "") !== norm(esperado ?? "")) fallo(`parashaDeRef(${ref}) = ${nombre}, se esperaba ${esperado}`);
}
const deDeut = parashaDeRef("Deuteronomy 34:12");
if (!deDeut || !/zot/i.test(deDeut.nombreIndice)) fallo(`Deuteronomio 34:12 no cae en VeZot HaBerajá (${deDeut?.nombreIndice})`);
if (parashotDeHaftara("Genesis 1:1").length !== 0) fallo("un versículo de la Torá se toma por haftará");
if (especialesDeHaftara("Genesis 1:1").length !== 0) fallo("un versículo de la Torá se toma por haftará especial");

// Búsqueda inversa: un pasaje de los Profetas que es haftará de una parashá
// y/o de un Shabat especial.
const inversa = [
  // [ref, especiales esperadas, parashot esperadas (al menos)]
  ["Hosea 14:2", ["shuva"], []],
  ["Hosea 12:13", [], ["Vayetzei"]],
  ["Zechariah 2:14", ["janucá-1"], ["Beha'alotcha"]],
  ["Isaiah 1", ["afliccion-3"], ["Devarim"]],
  ["Isaiah 66", ["rosh-jodesh"], []],
  ["Malachi 3", ["hagadol"], []],
  ["Malachi 3:1", [], []],
  ["I Kings 7:40", ["janucá-2"], ["Pekudei"]],
  ["Jeremiah 1:1", ["afliccion-1"], ["Shemot", "Matot"]],
];
for (const [ref, esp, pars] of inversa) {
  const e = especialesDeHaftara(ref).map((x) => x.clave);
  const p = parashotDeHaftara(ref).map((x) => x.nombre);
  if (e.join("|") !== esp.join("|")) fallo(`especialesDeHaftara(${ref}) = [${e}], se esperaba [${esp}]`);
  for (const n of pars) if (!p.some((x) => norm(x) === norm(n))) fallo(`parashotDeHaftara(${ref}) no trae ${n} (trae: ${p.join(", ") || "nada"})`);
}
const shuva = especialesDeHaftara("Hosea 14:2")[0];
if (!shuva?.costumbres || shuva.costumbres.length !== 2) fallo(`Shuvá debería constar en las dos costumbres: ${JSON.stringify(shuva)}`);
const shekalimS = especialesDeHaftara("II Kings 11:17")[0];
if (shekalimS?.clave !== "shekalim" || shekalimS.costumbres?.join() !== "sephardi") {
  fallo(`II Reyes 11:17 debería ser Shekalim solo en la costumbre sefardí: ${JSON.stringify(shekalimS)}`);
}

const grupos = [
  [["Tanakh", "Modern Commentary on Tanakh", "Jonathan Sacks"], 1948, null, "Sacks (moderno)"],
  [["Jewish Thought", "Modern", "Rav Kook"], 1900, "filosofia", "Orot del Rav Kook (excepción a «Modern»)", "Orot"],
  [["Jewish Thought", "Modern", "Rav Kook"], 1920, "filosofia", "Orot HaKodesh (Rav Kook, sin red de fecha)", "Orot HaKodesh"],
  [["Jewish Thought", "Modern", "Rav Kook"], null, null, "Footnotes on Orot (comentario sobre el Rav Kook, sin fecha)", "Footnotes on Orot"],
  [["Jewish Thought", "Modern", "Rav Kook"], 1990, null, "un comentario moderno sobre el Rav Kook", "Commentary on Selected Paragraphs of Arpilei Tohar"],
  [["Jewish Thought", "Modern", "Eliezer Berkovits"], 1960, null, "otro pensamiento rotulado Modern"],
  [["Kabbalah", "Baal HaSulam"], 1937, "cabala", "Baal HaSulam (s. XX, se queda)"],
  [["Chasidut", "Other Chasidut Works"], 1920, "jasidut", "Shem MiShmuel (s. XX, se queda)"],
  [["Chasidut", "Slonim"], 1982, "jasidut", "Jasidut contemporánea (se queda)"],
  [["Tanakh", "Rishonim on Tanakh", "Rashi", "Torah"], 1075, "comentaristas", "Rashi"],
  [["Tanakh", "Acharonim on Tanakh", "Meshech Chokhmah"], 1927, "comentaristas", "Meshej Jojmá (1927, se queda)"],
  [["Tanakh", "Torah", "Genesis"], -1400, null, "el texto de la Torá"],
  [["Tanakh", "Prophets", "I Kings"], -600, null, "un versículo de los Profetas"],
  [["Talmud", "Bavli", "Seder Nezikin"], 450, "talmud", "Makot"],
  [["Midrash", "Aggadah", "Midrash Rabbah"], 400, "midrash", "Bereshit Rabá"],
  [["Musar", "Acharonim"], 1873, "musar", "Shemirat HaLashon"],
  [["Musar", "Acharonim"], 1950, "musar", "Musar del siglo XX (sin red de fecha)"],
  [["Musar", "Modern"], 1930, null, "lo que Sefaria rotula «Musar › Modern»"],
  [["Musar", "Acharonim"], null, null, "Musar sin fecha conocida"],
  [["Jewish Thought", "Rishonim"], null, null, "filosofía sin fecha conocida"],
  [["Halakhah", "Sifrei Mitzvot"], 1255, "mitzvot", "Séfer HaJinuj"],
  [["Halakhah", "Sifrei Mitzvot", "Sefer HaMitzvot"], 1170, "mitzvot", "Séfer HaMitzvot del Rambam"],
  [["Halakhah", "Mishneh Torah", "Sefer Madda"], 1180, null, "Mishné Torá (Halajá, fuera)"],
  [["Jewish Thought", "Acharonim"], 1960, null, "pensamiento de 1960 sin rótulo Modern (red de fecha)"],
  [["Halakhah", "Shulchan Arukh"], 1565, null, "Halajá (no es estantería de conexión)"],
];
for (const [cats, fecha, esperado, nombre, indice] of grupos) {
  const g = grupoDe(cats, fecha, indice);
  if (g !== esperado) fallo(`grupoDe — ${nombre}: dio ${g}, se esperaba ${esperado}`);
}

const PARASHOT_N = PARASHOT.flatMap((p) => [p.nombre, p.nombreIndice]);
const lugares = [
  ["Mei HaShiloach, Volume I, Genesis, Miketz 3", "Mei HaShiloach", false, "I, Miketz 3"],
  ["Shemirat HaLashon, Book II 12:2", "Shemirat HaLashon", false, "II 12:2"],
  ["Makkot 11b:1-3", "Makkot", true, "11b"],
  ["Berakhot 55a:17-55b:2", "Berakhot", true, "55a–55b"],
  ["Bereshit Rabbah 89:8", "Bereshit Rabbah", false, "89:8"],
  ["Midrash Tanchuma, Miketz 3:4", "Midrash Tanchuma", false, "Miketz 3:4"],
  ["Midrash Tanchuma, Lech Lecha 2:1", "Midrash Tanchuma", false, "Lech Lecha 2:1"],
];
for (const [ref, obra, talmud, esperado] of lugares) {
  const l = lugarDe(ref, obra, talmud, PARASHOT_N);
  if (l !== esperado) fallo(`lugarDe(${ref}) = «${l}», se esperaba «${esperado}»`);
}
if (sobreDe("Rashi on Genesis 43:30:1") !== "Genesis 43:30") fallo(`sobreDe(Rashi on Genesis 43:30:1) = ${sobreDe("Rashi on Genesis 43:30:1")}`);

// Ninguna etiqueta en español o farsi deja ver una palabra inglesa de Sefaria.
const INGLES = /\b(Volume|Book|Part|Genesis|Exodus|on|of|the|Essays|Ethics|Dreams|Curse)\b/;
const muestras = [
  { obra: "Mei HaShiloach", obraHe: "מי השלוח", sobre: null, lugar: "I, Miketz 3" },
  { obra: "Rashi", obraHe: "רש״י", sobre: "Genesis 43:30", lugar: "" },
  { obra: "Bereshit Rabbah", obraHe: "בראשית רבה", sobre: null, lugar: "89:8" },
  { obra: "Makkot", obraHe: "מכות", sobre: null, lugar: "11b" },
  { obra: "Shemirat HaLashon", obraHe: "שמירת הלשון", sobre: null, lugar: "II 12:2" },
  { obra: "Path of the Upright", obraHe: "מסילת ישרים", sobre: null, lugar: "1" },
];
for (const m of muestras) {
  for (const loc of ["es", "fa"]) {
    const e = etiquetaConexion(m, loc);
    if (INGLES.test(e)) fallo(`etiqueta (${loc}) con inglés: «${e}»`);
  }
}
// Los nombres de parashá dentro del lugar salen con el nombre verificado.
const tanj = { obra: "Midrash Tanchuma", obraHe: "מדרש תנחומא", sobre: null, lugar: "Miketz 3:4" };
if (etiquetaConexion(tanj, "es") !== "Midrash Tanjumá Mikets 3:4") fallo(`etiqueta es del Tanjumá: «${etiquetaConexion(tanj, "es")}»`);
if (/Miketz/.test(etiquetaConexion(tanj, "fa"))) fallo(`etiqueta fa del Tanjumá con transliteración inglesa: «${etiquetaConexion(tanj, "fa")}»`);
ok("ubicación de versículos, filtro de moderno y etiquetas sin inglés");

// ── Dudosas (informativo) ─────────────────────────────────────────────────
const dudosas = [...PARASHOT, ...COMBINADAS].filter((f) => COSTUMBRES.some((c) => f.dudosa[c].length > 0));
console.log(`\nℹ️  PARA EL EDITOR-ERUDITO: ${dudosas.length} parashá(s) con alguna costumbre dudosa`);
for (const f of dudosas) {
  for (const c of COSTUMBRES) {
    if (f.dudosa[c].length === 0) continue;
    const verificada = HAFTAROT_VERIFICADAS.some((v) => v.costumbre === c && norm(v.parasha) === norm(f.nombre));
    const usa = regularUsable(f, c);
    console.log(
      `   · ${f.nombre} (${c === "ashkenazi" ? "asquenazí" : "sefardí"})${verificada ? " [VERIFICADA]" : ""}: ` +
        `${f.dudosa[c].join("; ")}${usa ? ` → el motor usa ${usa.join(" + ")}` : " → el motor no usa regular"}`
    );
  }
}

console.log("\n══════════════════════════════════════════════════════════════");
if (errores > 0) {
  console.log(`  ❌ ${errores} problema(s).`);
  console.log("══════════════════════════════════════════════════════════════\n");
  process.exit(1);
}
console.log("  ✅ Todo en orden.");
console.log("══════════════════════════════════════════════════════════════\n");
