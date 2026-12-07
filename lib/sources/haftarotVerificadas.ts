// Confirmaciones del editor-erudito sobre las haftarot que el generador dejó
// MARCADAS como dudosas (lib/sources/haftarot.generated.ts, campo `dudosa`).
//
// Vive aparte del archivo generado a propósito: la tabla se regenera desde
// Sefaria y lo que el editor-erudito confirmó no puede perderse en cada
// regeneración.
//
// Reglas (las comprueba `npm run parasha:check`):
// · Una verificación solo puede elegir una haftará que SEFARIA DIO para esa
//   parashá y esa costumbre (la elegida por el generador o una de sus `otras`
//   no especiales). Nunca una escrita de memoria.
// · Única excepción: las parashot cuya regular Sefaria NUNCA muestra en el
//   calendario porque ese Shabat siempre trae una especial (Miketz cae casi
//   siempre en Janucá; Vayélej, en Shabat Shuvá). Ahí se marca
//   `fueraDelCalendario: true` y la `nota` DEBE citar la fuente exacta que lo
//   establece. El check lo deja pasar como aviso, para que se vea.
// · `parasha` es el nombre del calendario de Sefaria («Pinchas»,
//   «Matot-Masei»), igual que en la tabla.
// · Mientras una parashá esté dudosa y sin verificar aquí, ni el motor le
//   pasa su haftará regular al estudio ni la caja la rotula como «regular».
//   La caja sigue mostrando la haftará de ESTE Shabat, que es lo que da
//   Sefaria para la fecha y no depende de esta tabla.

import type { Costumbre } from "@/lib/sources/haftarot.generated";

export interface HaftaraVerificada {
  parasha: string;
  costumbre: Costumbre;
  /** Uno o varios refs, tal como los da Sefaria. */
  haftara: string[];
  /** Fuente o razón del editor-erudito (p. ej. Shulján Aruj, OC 425; Mishná Berurá). */
  nota: string;
  /** Fecha de la verificación (AAAA-MM-DD). */
  fecha: string;
  /** Solo si Sefaria nunca dio esta haftará en el calendario (ver arriba):
   * entonces la `nota` tiene que citar la fuente exacta. */
  fueraDelCalendario?: boolean;
}

// Verificación del editor-erudito, 2026-12-07. Cada tramo se cotejó en
// Sefaria versículo a versículo: el primero y el último del ref contienen las
// palabras de apertura y de cierre que da la fuente citada.
//
// Las fuentes que más se usan aquí, todas leídas en Sefaria:
// · Shulján Aruj, Óraj Jaím 428:8 (con la Hagahá del Ramá): las tres de
//   aflicción, las siete de consolación, Shabat Shuvá, y la regla de que
//   unidas dos parashot se lee la haftará de la segunda.
// · Abudarham, «Séder haParashiot vehaHaftarot» (Sevilla, s. XIV): la lista
//   de la haftará de cada parashá con su primera y su última frase. Es la
//   costumbre de Sefarad, por eso se usa para la costumbre sefardí y, en lo
//   asquenazí, solo donde otra fuente coincide.
// · Calendario de Sefaria para ISRAEL (diaspora=0): ahí Pinjás cae antes del
//   17 de Tamuz y Matot y Masei van separadas en 2019 y 2022, cosa que en la
//   Diáspora no pasó entre 2016 y 2030. Por eso esas tres llevan
//   `fueraDelCalendario`: Sefaria las da, pero fuera de la tabla observada.
//
// QUEDAN DUDOSAS A PROPÓSITO (la caja y el motor no les dan regular):
// · Vayakhel, costumbre asquenazí: ninguna fuente de Sefaria fija «Vayáas
//   Jirom» (I Reyes 7:40-50) como suya; el Léket Yósher 152:3 la llama la
//   haftará «escrita para Pekudei». Sin fuente, no se afirma.
// · Vayélej: suelta cae SIEMPRE entre Rosh Hashaná y Yom Kipur (Shulján Aruj
//   OJ 428:4) y entonces se lee Shuvá (428:8: «מפטירין לעולם שובה»; el Ramá:
//   así es la costumbre). Unida, va con Nitsavim. No tiene haftará propia;
//   la de Shuvá es del día, no de la parashá, y es especial.
// · Vayakhel-Pekudei: en la práctica cae siempre en Pará o en HaJódesh (7 de
//   7 veces en 2016-2030), y la regla de cuál se lee al unirlas no es una: el
//   Ramá (OJ 428:8) y el Rambam leen la de la segunda, y el Abudarham
//   (Séder haParashiot 61) dice que en la mayor parte de Sefarad se leía la
//   de la primera.
//
// AVISO, sin tocar la tabla: Ajarei Mot y Kedoshim en la costumbre
// asquenazí. La tabla (Sefaria) da Ajarei Mot = Ezequiel 22 («Hatishpot») y
// Kedoshim = Amós 9:7-15. Los códigos dicen lo contrario: Ramá OJ 428:8,
// Maguén Avraham 428:10, Machatsit HaShékel 428:10 («separadas, todos
// coinciden: en Ajarei ‹Haló kivnéi Kushiyim›, en Kedoshim ‹Hatishpot›»),
// Mishná Berurá 428:26, Aruj HaShulján 428:7, Shulján Aruj HaRav 284:13.
// Pero el orden de Sefaria también tiene respaldo: el Léket Yósher 52:3
// cuenta que el Trumat HaDéshen leía Amós en Kedoshim. Es una costumbre
// discutida, no un error de datos; decide la gerencia.
// DECIDIDO (gerencia, 2026-12-07): las dos, separadas y en costumbre
// asquenazí, quedan DUDOSAS. Ver HAFTAROT_DISCUTIDAS al final del archivo.
export const HAFTAROT_VERIFICADAS: HaftaraVerificada[] = [
  {
    parasha: "Noach",
    costumbre: "sephardi",
    haftara: ["Isaiah 54:1-10"],
    nota:
      "«Roni akará» (Isaías 54) es de verdad la haftará de Nóaj Y la de Ki Tetsé: así lo lista el Abudarham, Séder haParashiot vehaHaftarot 3 y 51; el Rambam (Mishné Torá, Orden de la Oración 5:4) también la pone en Nóaj y entre las siete de consolación. Que coincida con Ki Tetsé no es un error del calendario. El tramo 54:1-10 es el que Sefaria da para la costumbre sefardí (14 veces); el Abudarham llegaba hasta 55:5.",
    fecha: "2026-12-07",
  },
  {
    parasha: "Ki Teitzei",
    costumbre: "sephardi",
    haftara: ["Isaiah 54:1-10"],
    nota:
      "Quinta de las siete de consolación, «Roni akará»: Shulján Aruj, Óraj Jaím 428:8; Abudarham, Séder haParashiot 51. Comparte texto con Nóaj (sefardí) a propósito. Mismo tramo que la asquenazí.",
    fecha: "2026-12-07",
  },
  {
    parasha: "Vayakhel",
    costumbre: "sephardi",
    haftara: ["I Kings 7:13-26"],
    nota:
      "Abudarham, Séder haParashiot 23: de «Vayishlaj hamélej Shlomó vayikaj et Jiram» a «alpáyim bat yajil» = I Reyes 7:13-26; el Rambam (Orden de la Oración 5:4) también abre en 7:13. Sefaria la dio una sola vez, el 2025-03-22, que era Shabat Pará (a los asquenazíes les dio Pará): esa FECHA está mal en Sefaria, pero el texto es el de Vayakhel.",
    fecha: "2026-12-07",
  },
  {
    parasha: "Metzora",
    costumbre: "ashkenazi",
    haftara: ["II Kings 7:3-20"],
    nota:
      "Abudarham, Séder haParashiot 29: de «Vearbaá anashim hayú metsoraím» a «vayirmesú otó haam bashá'ar vayamot» = II Reyes 7:3-20. Es la que Sefaria da para Tazría-Metzorá unidas, que leen la de la segunda (Ramá, Shulján Aruj OJ 428:8). Metzorá suelta cayó siempre en Shabat HaGadol en la Diáspora 2016-2030.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Metzora",
    costumbre: "sephardi",
    haftara: ["II Kings 7:3-20"],
    nota:
      "Abudarham, Séder haParashiot 29 (II Reyes 7:3-20, bordes cotejados). Sefaria da el mismo texto, en costumbre sefardí, para Tazría-Metzorá unidas. Metzorá suelta cayó siempre en Shabat HaGadol en la Diáspora 2016-2030.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Pinchas",
    costumbre: "ashkenazi",
    haftara: ["I Kings 18:46-19:21"],
    nota:
      "Abudarham, Séder haParashiot 42: de «Veyad Adonái hayetá el Eliyahu» a «vayélej ajaréi Eliyahu vayshartéhu»; también el Rambam, Orden de la Oración 5:4. Se lee solo cuando Pinjás cae antes del 17 de Tamuz; si no, rigen las tres de aflicción (Shulján Aruj OJ 428:8; Abudarham 43, citando la Pesiktá). Sefaria la da en el calendario de Israel el 2019-07-20 y el 2022-07-16. En la Diáspora 2016-2030 Pinjás cayó siempre después del 17 de Tamuz.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Pinchas",
    costumbre: "sephardi",
    haftara: ["I Kings 18:46-19:21"],
    nota:
      "Abudarham, Séder haParashiot 42 (I Reyes 18:46-19:21, bordes cotejados). Calendario de Sefaria para Israel, costumbre sefardí: 2019-07-20 y 2022-07-16. Solo antes del 17 de Tamuz (Shulján Aruj OJ 428:8).",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Matot",
    costumbre: "ashkenazi",
    haftara: ["Jeremiah 1:1-2:3"],
    nota:
      "Primera de las tres de aflicción, «Divréi Yirmiyahu»: Shulján Aruj OJ 428:8; Abudarham, Séder haParashiot 44 (hasta «raá tavó aleihem neúm Adonái» = 2:3). Sefaria la da para Matot suelta en el calendario de Israel el 2019-07-27 y el 2022-07-23. En la Diáspora 2016-2030 Matot fue siempre unida a Masei.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Matot",
    costumbre: "sephardi",
    haftara: ["Jeremiah 1:1-2:3"],
    nota:
      "Shulján Aruj OJ 428:8; Abudarham, Séder haParashiot 44. Calendario de Sefaria para Israel, costumbre sefardí: 2019-07-27 y 2022-07-23.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Masei",
    costumbre: "ashkenazi",
    haftara: ["Jeremiah 2:4-28", "Jeremiah 3:4"],
    nota:
      "Segunda de las tres de aflicción, «Shimú»: Shulján Aruj OJ 428:8; Abudarham, Séder haParashiot 45 (2:4-28). El versículo que se añade para cerrar en consuelo es el que Sefaria marca «Haftarah (A)» para Masei suelta en el calendario de Israel: 2019-08-03 y 2022-07-30.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Masei",
    costumbre: "sephardi",
    haftara: ["Jeremiah 2:4-28", "Jeremiah 4:1-2"],
    nota:
      "«Shimú» (Shulján Aruj OJ 428:8; Abudarham 45). La costumbre sefardí cierra con «Im tashuv Israel» (Jeremías 4:1-2), no con 3:4: así lo marca Sefaria, «Haftarah (S)», para Masei suelta en el calendario de Israel el 2019-08-03 y el 2022-07-30.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    // Corrección de una fila que la tabla daba por limpia: para Matot-Masei
    // unidas, Sefaria devuelve una sola lectura sin rótulo de costumbre (la
    // asquenazí, con 3:4) también a los sefardíes.
    parasha: "Matot-Masei",
    costumbre: "sephardi",
    haftara: ["Jeremiah 2:4-28", "Jeremiah 4:1-2"],
    nota:
      "Unidas, se lee la de la segunda, Masei (Ramá, Shulján Aruj OJ 428:8; Rambam, Orden de la Oración 5:4), y en estas semanas es además la segunda de aflicción. Para la costumbre sefardí Sefaria cierra «Shimú» con Jeremías 4:1-2 («Haftarah (S)», Masei, calendario de Israel 2019-08-03 y 2022-07-30); el 3:4 que da para las unidas es la lectura genérica sin rótulo.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "V'Zot HaBerachah",
    costumbre: "ashkenazi",
    haftara: ["Joshua 1:1-18"],
    nota:
      "Se lee en Simjat Torá: Shulján Aruj OJ 669:1 («y lee de haftará ‹Vayehí ajaréi mot Moshé›»). Hasta «rak jazak veematz» (1:18): Shibbolei HaLeket 372:4. El Talmud (Meguilá 31a) y el Rambam (Tefilá 13:12) traen «Vayaamod Shlomó»; el Rambam añade que hay quien lee Josué 1, y esa es la costumbre que fija el Shulján Aruj. Sefaria no da la haftará de Simjat Torá en su calendario.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "V'Zot HaBerachah",
    costumbre: "sephardi",
    haftara: ["Joshua 1:1-9"],
    nota:
      "Shulján Aruj OJ 669:1. Hasta «ki imjá Adonái Elohéja bejol asher teléj» (1:9): Abudarham, Séder haParashiot 57, y Abudarham, Shemini Atséret 6.",
    fecha: "2026-12-07",
    fueraDelCalendario: true,
  },
  {
    parasha: "Achrei Mot-Kedoshim",
    costumbre: "sephardi",
    haftara: ["Ezekiel 20:2-20"],
    nota:
      "Kaf HaJaím sobre Shulján Aruj OJ 428:52, citando a Kenéset HaGuedolá y el Tikún Isajar: las comunidades no asquenazíes leen en Ajarei Mot «Hatishpot», en Kedoshim «Halidrosh», y unidas «Halidrosh» (Ezequiel 20; cierre «ladáat ki aní Adonái Elohéijem» = 20:20, como el Abudarham 31). Sefaria la marca expresamente «Haftarah (S)» el 2026-04-25; los otros años da Amós 9:7-15 sin rótulo de costumbre, que es la asquenazí (Ramá OJ 428:8).",
    fecha: "2026-12-07",
  },
];

// Haftarot que la tabla da por limpias pero que la gerencia manda tratar como
// DUDOSAS porque la costumbre está discutida. Mientras sigan aquí y sin una
// verificación en HAFTAROT_VERIFICADAS, ni la caja ni el motor usan su
// regular en esa costumbre (lib/sources/haftarot.ts, `regularUsable`), y el
// generador las escribe marcadas en la tabla. `npm run parasha:check` lo
// comprueba.
export interface HaftaraDiscutida {
  parasha: string;
  costumbre: Costumbre;
  motivo: string;
  fecha: string;
}

export const HAFTAROT_DISCUTIDAS: HaftaraDiscutida[] = [
  {
    parasha: "Achrei Mot",
    costumbre: "ashkenazi",
    motivo:
      "costumbre discutida: Sefaria da Ezequiel 22 en Ajarei Mot y Amós 9 en Kedoshim; el Ramá (OJ 428:8) y la Mishná Berurá (428:26), al revés (decisión de la gerencia)",
    fecha: "2026-12-07",
  },
  {
    parasha: "Kedoshim",
    costumbre: "ashkenazi",
    motivo:
      "costumbre discutida: Sefaria da Amós 9 en Kedoshim y Ezequiel 22 en Ajarei Mot; el Ramá (OJ 428:8) y la Mishná Berurá (428:26), al revés (decisión de la gerencia)",
    fecha: "2026-12-07",
  },
];
