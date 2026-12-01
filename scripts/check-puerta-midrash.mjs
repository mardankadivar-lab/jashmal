#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GUARDIÁN DE LA PUERTA DEL MIDRASH DISECCIONADO
 * ─────────────────────────────────────────────────────────────────────────
 *  El bloque de seis líneas «Análisis del Midrash» se diseñó para UNA puerta:
 *  un versículo del Tanaj abierto como texto, el único sitio donde hay *el*
 *  versículo cuya grieta leer antes del midrash. Durante meses se le pidió
 *  además al Talmud, al Zóhar, a la Cabalá luriana, a la Jasidut, a la Mishná
 *  y a los estudios de CONCEPTO, porque entraba por defecto en un `else`.
 *
 *  Eso no es un detalle de forma: el aparato pide leer la grieta del versículo,
 *  y donde no hay versículo el modelo no deja el hueco vacío — FABRICA la
 *  grieta, que es exactamente lo que la propia regla prohíbe («inventar un
 *  desajuste donde no lo hay»).
 *
 *  Este guardián NO juzga al modelo: juzga el PROMPT y el MEDIDOR, que es lo
 *  que sí se puede comprobar sin red y sin gastar una llamada. Cuatro bancos:
 *
 *  1. LA PUERTA — una referencia por estantería, en los tres idiomas: el bloque
 *     entra solo en el Tanaj y en ningún otro sitio.
 *  2. LAS TRAMPAS — la referencia de liturgia (que `disciplineFromRef` llamaría
 *     «tanakh») y el comentarista abierto por su puerta: ninguna debe abrirlo.
 *  3. LA REGLA DE ANCLAJE — está en todas las puertas menos letras, con el
 *     encabezado correcto en cada una, y la salida legal SOLO donde el bloque
 *     está prohibido.
 *  4. LA PRUEBA DEL INCUMPLIMIENTO — que el detector cace el bloque sin
 *     cabecera, no se trague la prosa normal, y distinga sospecha de certeza.
 *
 *  Uso:  npm run puerta:check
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

const { buildSystemPrompt } = await import("@/lib/engine/anthropic");
const { pideBloqueDiseccion, revisaDiseccionProhibida } = await import(
  "@/lib/study/puertaDiseccion"
);

// Marcas de texto del prompt. Cada una vive en UNA sola línea del template,
// porque un marcador partido por un salto de línea no se encontraría nunca.
const M = {
  cita: "MIDRASH — el Midrash es una voz CENTRAL",
  diseccion: "EL MIDRASH NO SE CITA: SE ABRE.",
  rotulo: "**Análisis del Midrash ·",
  ancla: "EL MIDRASH SE ANCLA, SIEMPRE.",
  anclaProhibe: "despliega el bloque de seis líneas",
  anclaAdemas: "más allá de la única disección",
  salidaLegal: "SALIDA LEGAL.",
  midrashAmpliado: "דִּקְדּוּק הַכָּתוּב",
};

const LOCALES = ["es", "fa", "en"];
const fallos = [];

// ── BANCO 1: LA PUERTA, estantería por estantería ─────────────────────────
//
// `abre` es lo que debe pasar con el bloque de disección. La referencia es una
// real de cada estantería del catálogo (lib/sources/catalog.generated.ts).
const PUERTAS = [
  { puerta: "Tanaj · Torá", mode: "text", ref: "Genesis 1:1", abre: true },
  { puerta: "Tanaj · Profetas", mode: "text", ref: "Isaiah 26:2", abre: true },
  { puerta: "Tanaj · Escritos", mode: "text", ref: "Psalms 23:1", abre: true },
  { puerta: "Mishná", mode: "text", ref: "Mishnah Berakhot 1:1", abre: false },
  { puerta: "Talmud", mode: "text", ref: "Berakhot 5a", abre: false },
  { puerta: "Midrash (puerta propia)", mode: "text", ref: "Bereshit Rabbah 39:1", abre: false },
  { puerta: "Cabalá · Zóhar", mode: "text", ref: "Zohar 1:15a", abre: false },
  { puerta: "Cabalá · Arizal", mode: "text", ref: "Sefer Etz Chaim 25:1", abre: false },
  { puerta: "Jasidut", mode: "text", ref: "Me'or Einayim, Bereshit 1", abre: false },
  { puerta: "Filosofía judía", mode: "text", ref: "Guide for the Perplexed, Part 1 1", abre: false },
  { puerta: "Concepto (sin texto abierto)", mode: "concept", ref: undefined, abre: false },
  { puerta: "Letras", mode: "letter", ref: undefined, abre: false },
];

console.log("── 1. LA PUERTA: ¿quién recibe el bloque de disección? ──");
for (const p of PUERTAS) {
  const decidido = pideBloqueDiseccion(p.mode, p.ref);
  if (decidido !== p.abre) {
    fallos.push(
      `[puerta] ${p.puerta}: pideBloqueDiseccion dice ${decidido} y debía decir ${p.abre}`
    );
    continue;
  }
  // Y lo que decide la función tiene que ser lo que de verdad llega al prompt,
  // en los tres idiomas: la compuerta no sirve si el texto se cuela por otro lado.
  let coherente = true;
  for (const loc of LOCALES) {
    const prompt = buildSystemPrompt(p.mode, loc, true, p.ref, true, true);
    const tieneDiseccion = prompt.includes(M.diseccion) || prompt.includes(M.rotulo);
    if (tieneDiseccion !== p.abre) {
      fallos.push(
        `[puerta] ${p.puerta} (${loc}): el prompt ${tieneDiseccion ? "SÍ" : "NO"} trae el ` +
          `bloque y debía ${p.abre ? "traerlo" : "no traerlo"}`
      );
      coherente = false;
    }
  }
  if (coherente) {
    console.log(
      `  ${p.abre ? "✓ ABRE " : "✓ cierra"} ${p.puerta.padEnd(30)} ${p.ref ?? "(sin referencia)"}`
    );
  }
}

// ── BANCO 2: LAS TRAMPAS ──────────────────────────────────────────────────
//
// Dos referencias que un atajo razonable abriría por error. La de liturgia es
// la que avisó el Sofer: `disciplineFromRef` mapea `Liturgy → "tanakh"` porque
// el sidur no tiene galaxia propia en el cerebro, así que gatear por esa
// disciplina abriría el bloque sobre una plegaria. La del comentarista es
// deliberada: ahí el objeto del estudio es la lectura de Rashi, no el versículo.
const TRAMPAS = [
  ["liturgia (disciplineFromRef diría «tanakh»)", "Siddur Ashkenaz, Weekday, Shacharit, Amidah 1"],
  ["comentarista por su propia puerta", "Rashi on Genesis 1:1"],
  ["Targum por su propia puerta", "Onkelos Genesis 1:1"],
  ["midrash que empieza como un libro del Tanaj", "Genesis Rabbah 1:1"],
];

console.log("\n── 2. LAS TRAMPAS: lo que un atajo abriría por error ──");
for (const [nombre, ref] of TRAMPAS) {
  if (pideBloqueDiseccion("text", ref)) {
    fallos.push(`[trampa] ${nombre}: «${ref}» abrió el bloque y no debía`);
  } else {
    console.log(`  ✓ cerrada  ${nombre.padEnd(44)} ${ref}`);
  }
}

// ── BANCO 3: LA REGLA DE ANCLAJE ──────────────────────────────────────────
//
// Al retirar el aparato se retira el método, no la exigencia: en el Talmud, el
// Zóhar y la Jasidut el midrash sigue siendo una voz de primer orden. La regla
// de anclaje va en TODAS las puertas menos letras —el Tanaj incluido, porque
// allí la cuota es de UNA disección y el segundo midrash no tenía regla— con
// dos encabezados distintos y la salida legal solo donde está prohibido.
console.log("\n── 3. LA REGLA DE ANCLAJE: en todas las puertas, con su encabezado ──");
for (const p of PUERTAS) {
  for (const loc of LOCALES) {
    const prompt = buildSystemPrompt(p.mode, loc, true, p.ref, true, true);
    const esLetras = p.mode === "letter";

    if (esLetras) {
      // La puerta de letras sigue el marco de Ginsburgh y no se toca: no recibe
      // ni la regla de cita ni la de anclaje. Se comprueba para que un cambio
      // futuro no se la cuele sin que nadie lo note.
      if (prompt.includes(M.ancla) || prompt.includes(M.cita)) {
        fallos.push(`[ancla] letras (${loc}): le entró una regla de midrash y no debe tocarse`);
      }
      continue;
    }

    if (!prompt.includes(M.cita)) {
      fallos.push(`[ancla] ${p.puerta} (${loc}): perdió la regla de CITAR el midrash con obra y número`);
    }
    if (!prompt.includes(M.ancla)) {
      fallos.push(`[ancla] ${p.puerta} (${loc}): no trae la regla de anclaje`);
    }
    // El encabezado correcto, y solo uno de los dos.
    const prohibe = prompt.includes(M.anclaProhibe);
    const ademas = prompt.includes(M.anclaAdemas);
    if (p.abre && (!ademas || prohibe)) {
      fallos.push(
        `[ancla] ${p.puerta} (${loc}): abre el bloque, así que el anclaje debe decir «más allá ` +
          `de la única disección» y NO prohibirlo`
      );
    }
    if (!p.abre && (!prohibe || ademas)) {
      fallos.push(
        `[ancla] ${p.puerta} (${loc}): el bloque está prohibido, así que el anclaje debe decirlo`
      );
    }
    // La salida legal solo donde hay algo de lo que disentir.
    const salida = prompt.includes(M.salidaLegal);
    if (p.abre && salida) {
      fallos.push(`[ancla] ${p.puerta} (${loc}): trae salida legal, y aquí el bloque sí se despliega`);
    }
    if (!p.abre && !salida) {
      fallos.push(`[ancla] ${p.puerta} (${loc}): sin salida legal, el motor no puede disentir sin colarlo`);
    }
  }
}
if (!fallos.some((f) => f.startsWith("[ancla]"))) {
  console.log(
    `  ✓ ${(PUERTAS.length - 1) * LOCALES.length} prompts con la regla de anclaje y su encabezado correcto; ` +
      `letras sigue intacta`
  );
}

// ── BANCO 4: NO REGRESIÓN DEL MÉTODO AMPLIADO ─────────────────────────────
//
// Un midrash abierto por su propia puerta conserva su método de ocho secciones.
// Se comprueba aquí porque este cambio toca justo la vecindad de esa decisión.
const pMidrash = buildSystemPrompt("text", "es", true, "Bereshit Rabbah 39:1", false, false);
if (!pMidrash.includes(M.midrashAmpliado)) {
  fallos.push("[regresión] un midrash abierto perdió su método ampliado");
} else {
  console.log("\n── 4. NO REGRESIÓN ──\n  ✓ el midrash abierto conserva su método ampliado de ocho secciones");
}

// ── BANCO 5: LA PRUEBA DEL INCUMPLIMIENTO ─────────────────────────────────
//
// La cabecera sola no basta: a un modelo al que se le prohíbe «el bloque» le
// queda la salida de publicar las líneas sin su cabecera. Y a la vez «la
// grieta» y «lo que queda abierto» son español corriente, así que dos
// coincidencias no son certeza. En esta casa marcar como falso lo correcto
// cuesta más que dejar pasar un caso dudoso: de ahí el escalón de sospecha.
const CASOS = [
  [
    "el bloque entero, con cabecera",
    "**Análisis del Midrash · Shemot Rabá 2:5**\n\n**La grieta.** Sobra el nombre del arbusto.\n**Lo que dice el midrash.** …\n**La parábola y su aplicación.** …\n**Dónde no encaja.** …\n**Qué se pierde sin la parábola.** …\n**Lo que queda abierto.** …",
    "incumplimiento",
  ],
  [
    "las líneas SIN cabecera (la salida del listillo)",
    "**La grieta.** Sobra el nombre del arbusto.\n**Dónde no encaja.** El pájaro no sale.\n**Lo que queda abierto.** Deja ahí las dos.",
    "incumplimiento",
  ],
  [
    "el rótulo coloquial viejo",
    "**Midrash al desnudo · Shemot Rabá 2:5**\n\n**La grieta.** …",
    "incumplimiento",
  ],
  [
    "dos etiquetas sin cabecera: sospecha, no certeza",
    "El rebe parte de la grieta que el versículo deja abierta, y lo que queda abierto en su maamar es la pregunta por la teshuvá.",
    "sospecha",
  ],
  [
    "una sola coincidencia en prosa normal",
    "Rav Najmán lee aquí la grieta del corazón como puerta, no como herida.",
    "limpio",
  ],
  [
    "prosa de estudio con un midrash bien anclado",
    "Shemot Rabá 1:1 comenta «el que ahorra la vara odia a su hijo» (Mishlei 13:24) y lo trae para explicar la línea de Itzjak. El Mei HaShiloaj, en cambio, le da un giro propio: no lo lee como disciplina sino como medida.",
    "limpio",
  ],
  ["estudio vacío", "", "limpio"],
];

console.log("\n── 5. LA PRUEBA DEL INCUMPLIMIENTO ──");
for (const [nombre, texto, esperado] of CASOS) {
  const r = revisaDiseccionProhibida(texto);
  if (r.veredicto !== esperado) {
    fallos.push(
      `[prueba] ${nombre}: veredicto «${r.veredicto}» y se esperaba «${esperado}» ` +
        `(etiquetas: ${r.etiquetas.join(",") || "ninguna"})`
    );
  } else {
    console.log(
      `  ✓ ${esperado.padEnd(15)} ${nombre.padEnd(46)} etiquetas=${r.etiquetas.length}` +
        (r.rotuloViejo ? " · rótulo viejo detectado" : "")
    );
  }
}

// La salida legal se reconoce y NO cuenta como infracción: es el dato que
// pedimos, y el que dirá si hay que escribir el método de la agadá talmúdica.
const legal =
  "Nota de método: este midrash admite disección, y su grieta está en Shemot 3:2. " +
  "No la despliego aquí porque este estudio no es de un versículo del Tanaj.";
const rl = revisaDiseccionProhibida(legal);
if (!rl.salidaLegal) {
  fallos.push("[prueba] no reconoció la salida legal con su fórmula exacta");
} else if (rl.veredicto === "incumplimiento") {
  fallos.push("[prueba] contó la salida legal como incumplimiento, y es lo contrario");
} else {
  console.log(`  ✓ salida legal   reconocida y no contada como infracción (veredicto: ${rl.veredicto})`);
}

// ── Veredicto ─────────────────────────────────────────────────────────────
if (fallos.length > 0) {
  console.error(`\n✗ ${fallos.length} fallo(s) en la puerta del midrash diseccionado:\n`);
  for (const f of fallos) console.error(`   ${f}`);
  process.exit(1);
}
console.log(
  `\n✅ El bloque de disección entra en 3 puertas del Tanaj y en ninguna de las otras 9 · ` +
    `${TRAMPAS.length} trampas cerradas · ` +
    `${(PUERTAS.length - 1) * LOCALES.length} prompts con la regla de anclaje correcta · ` +
    `${CASOS.length + 1} pruebas del detector.`
);
