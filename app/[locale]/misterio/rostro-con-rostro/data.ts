import type { EstudioData } from "@/components/misterio/EstudioMisterio";

// ════════════════════════════════════════════════════════════════════════════
//  ESTUDIO — וַיִּגַּשׁ · De espaldas a rostro con rostro
//  Serie «Parashá» · Vayigash (Gn 44:18–47:27) · Shabat 19 dic 2026, 9 de
//  Tevet, víspera del ayuno del 10 de Tevet. Sigue a Miketz
//  (fin-de-la-oscuridad) en el orden de lectura.
//
//  Texto literal del original escrito y verificado por el Sofer
//  (jashmal-produccion/vayigash-rostro/ESTUDIO.md, 735 líneas), repartido en
//  los bloques de la plantilla. Los cambios se hacen primero en el original.
//  Las marcas de negrita y cursiva del markdown no se pintan (la plantilla no
//  las tiene), igual que en pena-y-rescate y fin-de-la-oscuridad; a las
//  traducciones de las citas se les quitan las comillas « » de fuera porque la
//  plantilla pone las suyas, y sus comillas internas pasan a « ».
//
//  מִלִּים חוֹזְרוֹת: las diez filas de Génesis 45 tal como las da el contador
//  del motor (SALIDA-CODIGO.txt, decisión 3 de NOTAS.md). «Rostro», «todavía»
//  y las catorce veces de «padre» en el discurso de Yehudá van en prosa, como
//  en el original. No recalcular estas filas ni conectarlas a
//  lib/study/palabrasRepetidas.ts. El significado y la cuenta comparten el
//  campo `veces`, porque `conteos` no tiene columna de glosa.
//
//  Encabezado SIN número grande: el estudio no usa gematría y NOTAS.md no
//  eligió ninguno. `numero.valor` va vacío a propósito para que el subtítulo
//  del original («Yosef, sus hermanos…») salga en la misma línea dorada que en
//  los otros estudios de la serie; un <p> vacío no ocupa alto. Si se decide un
//  número, basta con escribirlo aquí y en el catálogo.
//
//  מַעֲשֶׂה: `intro` y `texto` van vacíos porque el original no trae esas frases.
//
//  הֶמְשֵׁךְ: el cuarto puente va a pena-y-rescate mientras Miketz no esté
//  publicado (decisión 4 de NOTAS.md). En cuanto lo esté, se cambia por:
//  «¿Qué pasó la semana anterior, cuando Yosef salió de la cárcel?» →
//  {{study:fin-de-la-oscuridad|Dios pone fin a la oscuridad}}.
//
//  Solo español: los campos …Fa del hero repiten el español como respaldo; en
//  el catálogo van vacíos para que tri() marque la traducción pendiente.
// ════════════════════════════════════════════════════════════════════════════

const TITULO = "De espaldas a rostro con rostro";
const SERIE =
  "Estudio para la serie «Parashá» de Jashmal · parashat Vayigash (Génesis 44:18–47:27)";
const GANCHO =
  "Antes de darse a conocer, Yosef llora tres veces: la primera, dándoles la espalda a sus hermanos; la segunda, encerrado en un cuarto; la tercera, sin poder contenerse, tan fuerte que lo oye todo Egipto. Vayigash es la parashá del encuentro cara a cara. El Zóhar ve en ella a dos reyes que se acercan, y la Cabalá del Arí enseña que lo que estuvo de espaldas se separa con bondad para poder mirarse rostro con rostro.";

export const data: EstudioData = {
  slug: "rostro-con-rostro",

  hero: {
    serielabel: SERIE,
    serielabelFa: SERIE,
    he: "פָּנִים בְּפָנִים",
    titulo: TITULO,
    tituloFa: TITULO,
    ganchoEs: GANCHO,
    ganchoFa: GANCHO,
    numero: {
      valor: "",
      rom: "Yosef, sus hermanos y el llanto que los volvió a mirar · Una lectura de Jashmal",
    },
    fecha: "Shabat 9 de Tevet de 5787 · 19 de diciembre de 2026 · víspera del ayuno del 10 de Tevet",
    backHref: "/misterios",
    backLabel: "← Misterios",
    backLabelFa: "→ اسرار",
  },

  // ── Preludio — la pregunta que abre (no es sección) ───────────────────────
  preludio: [
    { head: "La pregunta que abre el estudio" },
    {
      p: `Hay familias en las que alguien deja de hablarle a alguien. Pasan los años, se cruzan en una boda o en un entierro, y se dan la espalda. A veces ya ni recuerdan bien por qué. ¿Cómo se pasa de darse la espalda a mirarse a la cara? ¿Y por qué tarda tanto?`,
    },
    {
      p: `La historia de Yosef empieza así. Sus hermanos vieron que su padre lo quería más que a todos, «y lo odiaron, וְלֹא יָכְלוּ דַּבְּרוֹ לְשָׁלֹם, veló yajlú daberó leshalom, y no podían hablarle en paz» (Génesis 37:4). Lo vendieron. Rashi hace la cuenta de lo que pasó hasta que Yosef vio otra vez a su padre: Yosef tenía diecisiete años, tenía treinta cuando se presentó ante el faraón, pasaron siete años de abundancia y dos de hambre, «son veintidós años» (Rashi a 37:34). Veintidós años sin hablarse. Y en la parashá de este Shabat, después de que Yosef se da a conocer y llora abrazado a ellos, la Torá escribe: וְאַחֲרֵי כֵן דִּבְּרוּ אֶחָיו אִתּוֹ, vejaré jen dibrú ejav itó, «y después de eso, sus hermanos hablaron con él» (45:15).`,
    },
    {
      p: `Entre la primera frase y la segunda hay un camino largo, y no es recto. Yosef reconoce a sus hermanos el primer día que bajan a Egipto (42:7), y no se deja reconocer hasta el final. Les habla con dureza, encarcela a uno, les esconde dinero en los sacos, les pide al hermano menor, les esconde una copa. Y mientras tanto llora: primero de espaldas, después escondido, y al final a la vista de todos.`,
    },
    {
      p: `Este año la parashá cae la víspera del 10 de Tevet, el ayuno que recuerda el día en que el rey de Babilonia rodeó Jerusalén con su ejército (2 Reyes 25:1; Rambam, Leyes de los ayunos 5:2). En la parashá, Yosef llora sobre el cuello de su hermano Binyamín, y Rashi dice que lloró por los dos Templos que iban a levantarse en la tierra de Binyamín y que iban a ser destruidos (Rashi a 45:14). Lectura de Jashmal: el Shabat en que Yosef llora por los Templos abre el día en que se recuerda el comienzo de su caída.`,
    },
    {
      p: `El hilo es uno solo: lo que está de espaldas no se vuelve rostro de un golpe. Primero se endulza el juicio, después se separa con bondad lo que estaba pegado por miedo, y solo entonces se puede mirar a la cara. Su límite va en la puerta: nada de lo que sigue pide fingir que no pasó nada, ni volver a un lugar donde a uno lo siguen dañando.`,
    },
  ],

  // ── מִלִּים חוֹזְרוֹת — antes de la traducción ────────────────────────────────
  antesTargum: [
    {
      he: "מִלִּים חוֹזְרוֹת",
      title: "Las palabras que se repiten",
      bloques: [
        {
          p: `Génesis 45, el capítulo en que Yosef se da a conocer, tiene 397 palabras hebreas. Leído entero, estas son algunas de las que más vuelven:`,
        },
        {
          conteos: [
            {
              titulo: "En hebreo · Qué significa · Veces en el capítulo 45",
              palabras: [
                { he: "יוֹסֵף", veces: "Yosef · 14" },
                { he: "אֶחָיו", veces: "«sus hermanos», con las demás formas de «hermano» · 12" },
                { he: "אָבִי", veces: "«mi padre», con las demás formas de «padre» · 11" },
                { he: "מִצְרַיִם", veces: "«Egipto» · 11" },
                { he: "אֶרֶץ", veces: "«tierra», con las demás formas de «tierra» · 11" },
                { he: "וַיֹּאמֶר", veces: "«y dijo», con las demás formas de «decir» · 11" },
                { he: "לְכָל", veces: "«a todos», con las demás formas de «todo» · 8" },
                { he: "בִּנְךָ", veces: "«tu hijo», con las demás formas de «hijo» · 6" },
                { he: "בְּעֵינֵיכֶם", veces: "«a sus ojos», con las demás formas de «ojo» · 6" },
                { he: "וַיִּתֵּן", veces: "«y dio», con las demás formas de «dar» · 6" },
              ],
            },
          ],
        },
        {
          p: `Las tres primeras ya cuentan la historia: Yosef, sus hermanos, el padre. El capítulo transcurre en la casa del gobernador de Egipto, y lo que más insiste no es el poder sino la familia. Los «ojos» también vuelven seis veces: «sus ojos ven», les dice Yosef, «y los ojos de mi hermano Binyamín» (45:12). Ya no hay intérprete en medio.`,
        },
        {
          p: `La palabra «rostro» no está entre las diez, pero el código la encuentra escondida tres veces dentro de las preposiciones hebreas, que se arman con ella. Los hermanos no pueden contestarle «porque se espantaron מִפָּנָיו, mipanav, ante su rostro» (45:3). Y Yosef les dice dos veces que Dios lo envió לִפְנֵיכֶם, lifnejem, «delante de ustedes», literalmente «ante sus rostros» (45:5 y 45:7). Hay una palabra más pequeña que también insiste, cinco veces: עוֹד, od, «todavía». Empieza con la primera pregunta de Yosef, הַעוֹד אָבִי חָי, «¿todavía vive mi padre?» (45:3), y termina con la frase de Yaakov al final del capítulo: «¡todavía vive Yosef, mi hijo!» (45:28).`,
        },
        {
          p: `Fuera de este capítulo, en el discurso de Yehudá que abre la parashá (44:18-34), la palabra «padre» aparece catorce veces. Yehudá no habla de sí mismo ni de la copa: habla de un anciano que se va a morir de pena.`,
        },
      ],
    },
  ],

  // ── 1. תַּרְגּוּם ─────────────────────────────────────────────────────────────
  targum: {
    citas: [
      {
        he: `וַיִּרְא֣וּ אֶחָ֗יו כִּֽי־אֹת֞וֹ אָהַ֤ב אֲבִיהֶם֙ מִכׇּל־אֶחָ֔יו וַֽיִּשְׂנְא֖וּ אֹת֑וֹ וְלֹ֥א יָכְל֖וּ דַּבְּר֥וֹ לְשָׁלֹֽם׃`,
        es: `Vieron sus hermanos que a él lo amaba su padre más que a todos sus hermanos, y lo odiaron, y no podían hablarle en paz.`,
        source: `Génesis 37:4`,
      },
      {
        he: `וַיֹּאמְר֞וּ אִ֣ישׁ אֶל־אָחִ֗יו אֲבָל֮ אֲשֵׁמִ֣ים׀ אֲנַ֘חְנוּ֮ עַל־אָחִ֒ינוּ֒ אֲשֶׁ֨ר רָאִ֜ינוּ צָרַ֥ת נַפְשׁ֛וֹ בְּהִתְחַֽנְנ֥וֹ אֵלֵ֖ינוּ וְלֹ֣א שָׁמָ֑עְנוּ עַל־כֵּן֙ בָּ֣אָה אֵלֵ֔ינוּ הַצָּרָ֖ה הַזֹּֽאת׃`,
        es: `Se dijeron uno al otro: «En verdad somos culpables por nuestro hermano: vimos la angustia de su alma cuando nos suplicaba, y no lo escuchamos. Por eso nos ha llegado esta angustia».`,
        source: `Génesis 42:21`,
      },
      {
        he: `וַיִּסֹּ֥ב מֵֽעֲלֵיהֶ֖ם וַיֵּ֑בְךְּ וַיָּ֤שׇׁב אֲלֵהֶם֙ וַיְדַבֵּ֣ר אֲלֵהֶ֔ם וַיִּקַּ֤ח מֵֽאִתָּם֙ אֶת־שִׁמְע֔וֹן וַיֶּאֱסֹ֥ר אֹת֖וֹ לְעֵינֵיהֶֽם׃`,
        es: `Se apartó de ellos y lloró. Volvió a ellos y les habló; tomó de entre ellos a Shimón y lo ató ante sus ojos.`,
        source: `Génesis 42:24`,
      },
      {
        he: `וַיְמַהֵ֣ר יוֹסֵ֗ף כִּֽי־נִכְמְר֤וּ רַחֲמָיו֙ אֶל־אָחִ֔יו וַיְבַקֵּ֖שׁ לִבְכּ֑וֹת וַיָּבֹ֥א הַחַ֖דְרָה וַיֵּ֥בְךְּ שָֽׁמָּה׃ וַיִּרְחַ֥ץ פָּנָ֖יו וַיֵּצֵ֑א וַיִּ֨תְאַפַּ֔ק וַיֹּ֖אמֶר שִׂ֥ימוּ לָֽחֶם׃`,
        es: `Yosef se apresuró, porque se le encendió la compasión por su hermano, y buscó dónde llorar; entró en la cámara y lloró allí. Se lavó el rostro, salió, se contuvo y dijo: «Sirvan el pan».`,
        source: `Génesis 43:30-31`,
      },
      {
        he: `וַיִּגַּ֨שׁ אֵלָ֜יו יְהוּדָ֗ה וַיֹּ֘אמֶר֮ בִּ֣י אֲדֹנִי֒ יְדַבֶּר־נָ֨א עַבְדְּךָ֤ דָבָר֙ בְּאׇזְנֵ֣י אֲדֹנִ֔י וְאַל־יִ֥חַר אַפְּךָ֖ בְּעַבְדֶּ֑ךָ כִּ֥י כָמ֖וֹךָ כְּפַרְעֹֽה׃`,
        es: `Y se acercó a él Yehudá y dijo: «Te ruego, mi señor, que tu siervo diga una palabra a los oídos de mi señor, y que no se encienda tu enojo contra tu siervo, porque tú eres como el faraón».`,
        source: `Génesis 44:18`,
      },
      {
        he: `וְעַתָּ֗ה יֵֽשֶׁב־נָ֤א עַבְדְּךָ֙ תַּ֣חַת הַנַּ֔עַר עֶ֖בֶד לַֽאדֹנִ֑י וְהַנַּ֖עַר יַ֥עַל עִם־אֶחָֽיו׃ כִּי־אֵיךְ֙ אֶֽעֱלֶ֣ה אֶל־אָבִ֔י וְהַנַּ֖עַר אֵינֶ֣נּוּ אִתִּ֑י פֶּ֚ן אֶרְאֶ֣ה בָרָ֔ע אֲשֶׁ֥ר יִמְצָ֖א אֶת־אָבִֽי׃`,
        es: `Y ahora, que se quede tu siervo en lugar del muchacho, como esclavo de mi señor, y que el muchacho suba con sus hermanos. Porque ¿cómo voy a subir a mi padre si el muchacho no está conmigo? No quiero ver el mal que alcanzaría a mi padre.`,
        source: `Génesis 44:33-34`,
      },
      {
        he: `וְלֹֽא־יָכֹ֨ל יוֹסֵ֜ף לְהִתְאַפֵּ֗ק לְכֹ֤ל הַנִּצָּבִים֙ עָלָ֔יו וַיִּקְרָ֕א הוֹצִ֥יאוּ כׇל־אִ֖ישׁ מֵעָלָ֑י וְלֹא־עָ֤מַד אִישׁ֙ אִתּ֔וֹ בְּהִתְוַדַּ֥ע יוֹסֵ֖ף אֶל־אֶחָֽיו׃ וַיִּתֵּ֥ן אֶת־קֹל֖וֹ בִּבְכִ֑י וַיִּשְׁמְע֣וּ מִצְרַ֔יִם וַיִּשְׁמַ֖ע בֵּ֥ית פַּרְעֹֽה׃`,
        es: `Y no pudo Yosef contenerse delante de todos los que estaban a su lado, y gritó: «¡Saquen a todos de mi presencia!». Y no quedó nadie con él cuando Yosef se dio a conocer a sus hermanos. Y dio su voz en llanto: lo oyó Egipto, y lo oyó la casa del faraón.`,
        source: `Génesis 45:1-2`,
      },
      {
        he: `וַיֹּ֨אמֶר יוֹסֵ֤ף אֶל־אֶחָיו֙ אֲנִ֣י יוֹסֵ֔ף הַע֥וֹד אָבִ֖י חָ֑י וְלֹֽא־יָכְל֤וּ אֶחָיו֙ לַעֲנ֣וֹת אֹת֔וֹ כִּ֥י נִבְהֲל֖וּ מִפָּנָֽיו׃ וַיֹּ֨אמֶר יוֹסֵ֧ף אֶל־אֶחָ֛יו גְּשׁוּ־נָ֥א אֵלַ֖י וַיִּגָּ֑שׁוּ וַיֹּ֗אמֶר אֲנִי֙ יוֹסֵ֣ף אֲחִיכֶ֔ם אֲשֶׁר־מְכַרְתֶּ֥ם אֹתִ֖י מִצְרָֽיְמָה׃`,
        es: `Dijo Yosef a sus hermanos: «Yo soy Yosef. ¿Todavía vive mi padre?». Y sus hermanos no pudieron contestarle, porque se espantaron ante su rostro. Dijo Yosef a sus hermanos: «Acérquense a mí, por favor». Y se acercaron. Y dijo: «Yo soy Yosef, su hermano, al que ustedes vendieron a Egipto».`,
        source: `Génesis 45:3-4`,
      },
      {
        he: `וְעַתָּ֣ה׀ אַל־תֵּעָ֣צְב֗וּ וְאַל־יִ֙חַר֙ בְּעֵ֣ינֵיכֶ֔ם כִּֽי־מְכַרְתֶּ֥ם אֹתִ֖י הֵ֑נָּה כִּ֣י לְמִֽחְיָ֔ה שְׁלָחַ֥נִי אֱלֹהִ֖ים לִפְנֵיכֶֽם׃`,
        es: `Y ahora, no se aflijan ni les pese a sus ojos haberme vendido aquí, porque para dar vida me envió Dios delante de ustedes.`,
        source: `Génesis 45:5`,
      },
      {
        he: `וַיִּפֹּ֛ל עַל־צַוְּארֵ֥י בִנְיָֽמִן־אָחִ֖יו וַיֵּ֑בְךְּ וּבִ֨נְיָמִ֔ן בָּכָ֖ה עַל־צַוָּארָֽיו׃ וַיְנַשֵּׁ֥ק לְכׇל־אֶחָ֖יו וַיֵּ֣בְךְּ עֲלֵהֶ֑ם וְאַ֣חֲרֵי כֵ֔ן דִּבְּר֥וּ אֶחָ֖יו אִתּֽוֹ׃`,
        es: `Se echó sobre el cuello de Binyamín, su hermano, y lloró, y Binyamín lloró sobre su cuello. Besó a todos sus hermanos y lloró sobre ellos, y después de eso, sus hermanos hablaron con él.`,
        source: `Génesis 45:14-15`,
      },
      {
        he: `וַיֵּרָ֣א אֵלָ֗יו וַיִּפֹּל֙ עַל־צַוָּארָ֔יו וַיֵּ֥בְךְּ עַל־צַוָּארָ֖יו עֽוֹד׃ וַיֹּ֧אמֶר יִשְׂרָאֵ֛ל אֶל־יוֹסֵ֖ף אָמ֣וּתָה הַפָּ֑עַם אַחֲרֵי֙ רְאוֹתִ֣י אֶת־פָּנֶ֔יךָ כִּ֥י עוֹדְךָ֖ חָֽי׃`,
        es: `[Yosef] se le presentó, se echó sobre su cuello y lloró sobre su cuello largamente. Y dijo Israel a Yosef: «Ya puedo morir esta vez, después de haber visto tu rostro, porque todavía vives».`,
        source: `Génesis 46:29-30, el encuentro con Yaakov`,
      },
    ],
    parrafos: [
      `Tres palabras sostienen este estudio. וַיִּגַּשׁ, vayigash, «se acercó», da nombre a la parashá. פָּנִים, panim, «rostro», en hebreo se dice siempre en plural, como si nadie tuviera una sola cara. Y su contrario, אָחוֹר, ajor, «espalda» o «atrás», va a aparecer en boca de Rashi.`,
      `Hay un verbo que vuelve dos veces con resultado opuesto. La primera vez, Yosef sale del cuarto con el rostro lavado וַיִּתְאַפַּק, vayitapak, «y se contuvo» (43:31). La segunda, וְלֹא יָכֹל יוֹסֵף לְהִתְאַפֵּק, veló yajol Yosef lehitapek, «y no pudo Yosef contenerse» (45:1). Ibn Ezra traduce la palabra con otra: לִסְבֹּל, lisbol, «soportar». Entre un versículo y el otro, Yosef dejó de poder soportar la distancia.`,
    ],
  },

  // ── 2. מְפָרְשִׁים ────────────────────────────────────────────────────────────
  mefarshim: {
    parrafos: [],
    bloques: [
      { head: "De espaldas: el primer llanto" },
      {
        p: `Los hermanos están presos en Egipto, acusados de espías, y se dicen en hebreo, creyendo que el señor egipcio no los entiende, «en verdad somos culpables por nuestro hermano». Yosef los oye. Rashi explica cada gesto del versículo que sigue:`,
      },
      {
        cita: {
          he: `ויסב מעליהם. נִתְרַחֵק מֵעֲלֵיהֶם שֶׁלֹּא יִרְאוּהוּ בּוֹכֶה. ויבך. לְפִי שֶׁשָּׁמַע שֶׁהָיוּ מִתְחָרְטִין`,
          es: `«Se apartó de ellos»: se alejó de ellos para que no lo vieran llorando. «Y lloró»: porque oyó que estaban arrepentidos.`,
          source: `Rashi a Génesis 42:24`,
        },
      },
      {
        p: `El primer llanto de Yosef no es de rencor: es la respuesta a la primera palabra de arrepentimiento que oye de sus hermanos en veintidós años. Pero todavía la llora de espaldas.`,
      },
      {
        p: `¿Qué fue lo que no escucharon? El versículo dice que vieron «la angustia de su alma cuando nos suplicaba», y eso no se cuenta en la escena de la venta. El Midrash lo reconstruye:`,
      },
      {
        cita: {
          he: `אפשר יוסף בן שבע עשרה שנה היה רואה את אחיו מוכרים אותו והוא שותק, אלא מלמד שהיה מתחבט לפני רגליו של כל אחד ואחד כדי שיתמלאו עליו רחמים ולא נתמלאו`,
          es: `¿Es posible que Yosef, a los diecisiete años, viera a sus hermanos venderlo y callara? Más bien, enseña que se echaba a los pies de cada uno de ellos para que se llenaran de compasión por él, y no se llenaron.`,
          source: `Bereshit Rabá 91:8`,
        },
      },
      {
        p: `El Ramban lee lo mismo en el pshat: los hermanos sentían que su crueldad había sido una culpa más grande que la venta misma, «porque su hermano, su propia carne, les suplicaba y se echaba ante ellos, y no tuvieron compasión» (Ramban a 42:21).`,
      },
      {
        p: `Entonces Yosef toma a Shimón y lo ata. ¿Por qué a él? Rashi da dos razones. Shimón fue el que lo echó al pozo y el que le dijo a Leví «aquí viene el de los sueños»; o bien Yosef quiso separarlo de Leví, para que no se pusieran de acuerdo los dos contra él. Y añade, del Midrash, la frase que va a importar mucho en este estudio:`,
      },
      {
        cita: {
          he: `ויאסר אתו לעיניהם. לֹא אֲסָרוֹ אֶלָּא לְעֵינֵיהֶם, וְכֵיוָן שֶׁיָּצְאוּ הוֹצִיאוֹ וְהֶאֱכִילוֹ וְהִשְׁקָהוּ`,
          es: `«Lo ató ante sus ojos»: no lo ató sino ante sus ojos; en cuanto ellos salieron, lo sacó, le dio de comer y de beber.`,
          source: `Rashi a Génesis 42:24, de Bereshit Rabá`,
        },
      },
      {
        p: `El Midrash es todavía más tierno: «ante sus ojos lo ató; en cuanto salieron, le daba de comer y de beber, lo bañaba y lo ungía» (Bereshit Rabá 91:8). El Malbim, en cambio, oye en todo este trato una medida por medida: así como ellos lo trataron de espía, él los trató de espías; así como Shimón lo echó al pozo, Shimón fue atado aparte; así como lo vendieron como esclavo, Yosef hizo que terminaran diciendo «aquí estamos, esclavos de mi señor» (Malbim a 42:24). Los dos maestros miran la misma soga. Uno ve el juicio que se cumple a la vista, el otro ve el cuidado que se da en secreto, y la Torá deja que las dos cosas pasen a la vez.`,
      },

      { head: "Escondido: el segundo llanto" },
      {
        p: `En el segundo viaje los hermanos traen a Binyamín, el único otro hijo de Rajel, la madre de Yosef. Yosef lo ve, y la Torá dice que «se le encendió la compasión». Rashi cuenta lo que pasó en esa conversación: Yosef le preguntó a Binyamín si tenía un hermano de la misma madre, y él le dijo que había tenido uno y no sabía dónde estaba. Le preguntó si tenía hijos, y le dijo que diez. Y cuando le preguntó cómo se llamaban, Binyamín le contestó que todos llevaban el nombre de su hermano perdido y de lo que le pasó: Bela, «porque fue tragado entre los pueblos»; Bejer, «porque era el primogénito de mi madre»; Ashbel, «porque Dios lo llevó cautivo»; Gerá, «porque vivió como forastero»; Naamán, «porque era muy amable» (Rashi a 43:30).`,
      },
      {
        p: `Rashi explica además la palabra נִכְמְרוּ, nijmerú, «se encendió»: es calentarse, como la piel que se arruga al fuego. El gobernador de Egipto oye diez nombres que recuerdan su desaparición, y se le encoge el pecho. Busca un cuarto, llora allí, se lava la cara, sale y manda servir la comida. El segundo llanto ya no es solo apartarse: es esconderse detrás de una puerta y borrar las huellas del rostro.`,
      },

      { head: "¿Por qué no se dio a conocer antes?" },
      {
        p: `Aquí la pregunta se vuelve incómoda. Si Yosef los amaba tanto, ¿por qué los hizo sufrir? ¿Por qué dejó a su padre de luto tanto tiempo más?`,
      },
      {
        p: `Rashi dice que cuando Yosef vio a sus hermanos inclinarse ante él, «se acordó de los sueños y supo que se habían cumplido» (Rashi a 42:9). El Ramban le contesta con respeto y le da la vuelta: Yosef se acordó de los sueños y supo que no se habían cumplido todavía, porque en el primer sueño se inclinaban los once hermanos y allí faltaba Binyamín. Por eso pidió que lo trajeran, y no les dijo «yo soy Yosef» hasta que el sueño se cumpliera. El Ramban no esquiva la dificultad: si no fuera por eso, «Yosef habría cometido una falta grande al hacer sufrir a su padre». Y de la copa escondida en el saco de Binyamín dice que no la puso para hacerles daño, sino porque temía que los hermanos odiaran a Binyamín, el nuevo preferido del padre, como lo habían odiado a él, y quiso probarlos en su amor por él antes de dejarlo volver con ellos (Ramban a 42:9).`,
      },
      {
        p: `El Sforno añade un detalle pequeño y humano: Yosef les habló con dureza «para que no lo reconocieran por la voz», porque su costumbre era hablar con humildad (Sforno a 42:7).`,
      },

      { head: "«Y se acercó a él Yehudá»" },
      {
        p: `Cuando la copa aparece en el saco de Binyamín, el señor egipcio decreta que el muchacho se quede de esclavo y que los demás se vayan en paz. Es la situación de veintidós años antes: un hijo de Rajel que puede desaparecer, y los demás hermanos, que pueden volver a casa sin él. Entonces se adelanta Yehudá, el mismo que había propuesto venderlo.`,
      },
      {
        p: `El Midrash discute qué clase de acercamiento fue ese, y lo hace con tres versículos que usan la misma palabra:`,
      },
      {
        cita: {
          he: `רבי יהודה אומר הגשה למלחמה… רבי נחמיה אומר הגשה לפיוס… רבנן אמרי הגשה לתפלה… רבי אלעזר אמר פשט להון: אם למלחמה אני בא, אם לפיוס אני בא, אם לתפלה אני בא`,
          es: `Rabí Yehudá dice: acercarse para la guerra, como «se acercó Yoav con su gente para la guerra». Rabí Nejemyá dice: acercarse para apaciguar, como «se acercaron los hijos de Yehudá a Yehoshúa» para apaciguarlo. Los sabios dicen: acercarse para rezar, como «se acercó Eliyahu el profeta y dijo: Eterno, Dios…». Rabí Elazar lo resolvió para todos: si vengo a la guerra, vengo; si vengo a apaciguar, vengo; si vengo a rezar, vengo.`,
          source: `Bereshit Rabá 93:6`,
        },
      },
      {
        p: `Yehudá llega dispuesto a las tres cosas a la vez, y Rashi las oye en su primera frase. «Que no se encienda tu enojo»: «de aquí aprendes que le habló con dureza». «Porque tú eres como el faraón»: en el sentido llano, «eres importante a mis ojos como un rey»; pero el Midrash oye debajo una advertencia, porque el faraón prometía y no cumplía, «y ¿esta es la mirada que prometiste poner sobre él?» (Rashi a 44:18). Ibn Ezra lee la misma frase en las dos direcciones: «tú eres como el rey, y el rey es como tú» (Ibn Ezra a 44:18). Y el Midrash dice que todas sus palabras, hasta llegar a «y no pudo Yosef contenerse», estaban hechas para apaciguar a tres a la vez: a Yosef, para que viera cómo Yehudá daba su vida por los hijos de Rajel; a los hermanos, para que vieran cómo daba su vida por ellos; y a Binyamín, para decirle «así como di mi vida por ti, la doy por tus hermanos» (Bereshit Rabá 93:9). Otra imagen del Midrash compara a Yosef con un pozo hondo de agua fresca del que nadie podía beber, hasta que alguien ató cuerda con cuerda y llegó al agua: «así Yehudá no dejó de contestarle a Yosef palabra por palabra, hasta que llegó a su corazón» (Bereshit Rabá 93:4).`,
      },

      { head: "El tercer llanto: «no pudo contenerse»" },
      {
        p: `Don Itzjak Abarbanel pone en fila los tres llantos:`,
      },
      {
        cita: {
          he: `כפי מה שזכר הכתוב למעלה בפעם הראשונה כששמע את אחיו אומרים אבל אשמים אנחנו על אחינו נכמרו רחמיו ויסוב מעליהם ויבך וישב אליהם. ובפעם השנית משהביאו את המנחה… ויבא החדרה ויבך שמה וירחץ פניו ויצא ויתאפק… אמנם בפעם הזאת הג' כשנתמלא עליהם רחמים מהראשונות`,
          es: `Como recordó el versículo antes: la primera vez, cuando oyó a sus hermanos decir «en verdad somos culpables», se le movió la compasión, se apartó de ellos, lloró y volvió a ellos. La segunda vez, cuando trajeron el regalo, entró en la cámara, lloró allí, se lavó el rostro, salió y se contuvo. Pero esta tercera vez, ya estaba lleno de compasión por ellos desde las anteriores.`,
          source: `Abarbanel a Génesis 45:1`,
        },
      },
      {
        p: `Ya no hay dónde esconder el llanto. Pero Yosef todavía protege algo. Rashi explica que no pudo soportar que los egipcios estuvieran allí presentes «y oyeran que sus hermanos se avergonzaban cuando él se diera a conocer» (Rashi a 45:1). El Or HaJaim lo precisa: Yosef no despejó la sala para cuidar su propia imagen, porque su llanto se oyó en toda la ciudad, sino por la vergüenza de sus hermanos (Or HaJaim a 45:1). Y Abarbanel da la otra cara del mismo gesto: el llanto se oyó afuera a propósito, para que los egipcios supieran que el gobernador no se avergonzaba de su familia, sino que se honraba con ella (Abarbanel a 45:1). Yosef esconde la falta de sus hermanos y deja oír su amor por ellos.`,
      },

      { head: "«Acérquense a mí»" },
      {
        p: `«Yo soy Yosef», dice, y los hermanos no pueden contestar, «porque se espantaron ante su rostro». Rashi traduce el espanto en una palabra: מִפְּנֵי הַבּוּשָׁה, mipenéi habushá, «por la vergüenza» (Rashi a 45:3). Y en el versículo siguiente aparece la imagen que da título a este estudio:`,
      },
      {
        cita: {
          he: `גשו נא אלי. רָאָה אוֹתָם נְסוֹגִים לְאָחוֹר, אָמַר עַכְשָׁו אַחַי נִכְלָמִים, קָרָא לָהֶם בְּלָשׁוֹן רַכָּה וְתַחֲנוּנִים`,
          es: `«Acérquense a mí, por favor»: los vio retroceder hacia atrás, y dijo: «ahora mis hermanos están avergonzados»; los llamó con palabras suaves y de ruego.`,
          source: `Rashi a Génesis 45:4`,
        },
      },
      {
        p: `Los hermanos dan pasos hacia atrás, לְאָחוֹר, leajor, hacia la espalda, y Yosef los llama hacia su rostro. El Or HaJaim añade que les dijo lo de la venta en voz baja, al oído, aunque la sala estaba vacía, y que la palabra «su hermano» quiere decir algo concreto: «me comporto con ustedes con la medida de la hermandad, como si aquello no hubiera pasado». Y todavía más: al decir «su hermano, al que vendieron», les estaba diciendo que ni siquiera en el momento de la venta se apagó en él el ojo de la hermandad (Or HaJaim a 45:4). Rashi lo confirma con el versículo de los ojos: «así como no tengo odio contra Binyamín, que no estuvo en mi venta, así no hay en mi corazón odio contra ustedes» (Rashi a 45:12).`,
      },

      { head: "Sobre el cuello" },
      {
        p: `Después llega el abrazo. Yosef llora sobre el cuello de Binyamín, y Binyamín sobre el suyo. Rashi lee en esas lágrimas el futuro: Yosef lloró por los dos Templos que iban a estar en la tierra de Binyamín y que serían destruidos, y Binyamín lloró por el santuario de Shiló, que iba a estar en la tierra de Yosef y que también sería destruido (Rashi a 45:14, de Bereshit Rabá 93:12). Cada uno llora por la casa del otro.`,
      },
      {
        p: `Y después, por fin, la frase que cierra el arco abierto en 37:4. Rashi la explica así:`,
      },
      {
        cita: {
          he: `ואחרי כן. מֵאַחַר שֶׁרָאוּהוּ בוֹכֶה וְלִבּוֹ שָׁלֵם עִמָּהֶם דברו אחיו אתו, שֶׁמִּתְּחִלָּה הָיוּ בוֹשִׁים מִמֶּנּוּ`,
          es: `«Y después de eso»: cuando lo vieron llorar, y que su corazón estaba entero con ellos, entonces sus hermanos hablaron con él, porque al principio se avergonzaban de él.`,
          source: `Rashi a Génesis 45:15`,
        },
      },
      {
        p: `No fue el poder de Yosef lo que les devolvió la palabra, ni sus explicaciones. Fue verlo llorar.`,
      },

      { head: "El Arí: de espaldas a rostro con rostro" },
      {
        p: `La Cabalá luriana, la del Arí, Rabí Itzjak Luria de Safed, tiene un lenguaje propio para esta distancia y este acercamiento. Hay que presentar primero a los personajes. Lo divino que fluye hacia el mundo se describe con «rostros» o figuras, partsufim. Uno se llama זְעֵיר אַנְפִּין, Zeir Anpín, «el Rostro Pequeño», el lado que da. Su compañera es la נוּקְבָא, Nukvá, «lo femenino», que también se llama Maljut, «reino»: la Presencia que recibe y que vive dentro del mundo. La pregunta de toda esta Cabalá es cómo están el uno frente al otro: אָחוֹר בְּאָחוֹר, ajor beajor, «espalda con espalda», o פָּנִים בְּפָנִים, panim befanim, «rostro con rostro».`,
      },
      {
        p: `La imagen no la inventó el Arí. El Midrash enseña que el primer ser humano fue creado con dos rostros, y que Dios «lo serró y le hizo dos espaldas, una espalda aquí y una espalda allá» (Bereshit Rabá 8:1), y el Talmud lo lee en un versículo de los Salmos: אָחוֹר וָקֶדֶם צַרְתָּנִי, ajor vakédem tsartani, «por detrás y por delante me formaste» (Salmos 139:5; Berajot 61a).`,
      },
      {
        p: `El Arí cuenta la historia de esos dos rostros arriba, en sus sermones sobre Rosh Hashaná (Shaar HaKavanot, sermones de Rosh Hashaná, 1). Al principio, dice, lo femenino era apenas un punto pequeño, y en ese tamaño podía estar rostro con rostro. Para que creciera hasta ser una figura completa, Dios hizo caer un sueño profundo sobre el lado masculino, como sobre Adam, y así fue construida; pero ya crecida quedó pegada a él espalda con espalda. ¿Por qué de espaldas? El Arí da la razón en una frase:`,
      },
      {
        cita: {
          he: `כי הנה כל בחינ' אחוריים הם דינים… והקלי' נאחזות באותם האחוריים`,
          es: `Porque todas las espaldas son juicios, y las cáscaras se agarran de esas espaldas.`,
          source: `Shaar HaKavanot, sermones de Rosh Hashaná 1:1:7`,
        },
      },
      {
        p: `Las קְלִפּוֹת, klipot, «cáscaras», son en esta Cabalá las fuerzas que se alimentan del lado oscuro de las cosas. Si las espaldas, que son juicio, hubieran quedado al descubierto, se habrían agarrado de ellas. Por eso las dos figuras se pegan espalda con espalda: estar de espaldas, aquí, no es odio. Es una protección mientras el juicio todavía está expuesto.`,
      },
      {
        p: `Lo que sigue se llama נְסִירָה, nesirá, «el aserrado». Todos los juicios que estaban en la espalda del lado masculino se separan de él y pasan a la espalda de ella; ella se aparta y se aleja de él, y él queda todo bondad. Y el Arí insiste en quién hace ese corte:`,
      },
      {
        cita: {
          he: `נעשה ע"י החסד העליון של אימא עילאה… כי בכח החסד ננסרו… ונזדווגה עמו פב"פ`,
          es: `[El aserrado] se hace por la bondad suprema de la Madre de arriba… por la fuerza de la bondad fueron aserrados… y se unieron rostro con rostro.`,
          source: `Shaar HaKavanot, sermones de Rosh Hashaná 1:1:8`,
        },
      },
      {
        p: `Mientras el lado masculino duerme, la bondad de arriba se extiende por todo él, y los juicios de su espalda «se separan y se sierran por sí mismos», y van a pegarse a la espalda de ella. Nadie arranca nada a la fuerza.`,
      },
      {
        p: `En otro sermón el Arí explica que ese aserrado se va haciendo a lo largo de los diez días que van de Rosh Hashaná a Yom Kipur, y que mientras dura, las dos figuras siguen espalda con espalda. Una vez que los juicios pasaron a ella, «nosotros los endulzamos y los perfumamos», con el shofar y con las oraciones de esos días (Shaar HaKavanot, sermones de Rosh Hashaná 3:1:2). Para ese endulzar usa la palabra מִתּוּק, mitúk, «endulzamiento», y da su regla en los sermones de Yom Kipur:`,
      },
      {
        cita: {
          he: `ואח"כ שמאלו דז"א מחבקה למתק דיני האחוריים אשר בה כי אין הדינין נמתקין אלא ע"י מקורם ושרשם`,
          es: `Y después, el brazo izquierdo [del lado masculino] la abraza para endulzar los juicios de la espalda que hay en ella, porque los juicios no se endulzan sino por medio de su fuente y de su raíz.`,
          source: `Shaar HaKavanot, sermones de Yom Kipur 4:2`,
        },
      },
      {
        p: `Y en los sermones de Sucot cierra el recorrido con un versículo del Cantar de los Cantares, שְׂמֹאלוֹ תַּחַת לְרֹאשִׁי וִימִינוֹ תְּחַבְּקֵנִי, «su izquierda bajo mi cabeza, y su derecha me abraza» (Cantar 2:6). De Rosh Hashaná a Yom Kipur es el abrazo de la izquierda, el del temor, «para que vuelvan rostro con rostro»; en Sucot llega el abrazo de la derecha, el del amor; y en Sheminí Atséret, la unión misma (Shaar HaKavanot, sermones de Sucot 1:7).`,
      },
      {
        p: `El Arí habla de los días de Tishrei, no de Yosef. Pero el orden que describe es el de esta parashá: hay juicios en la espalda, una espalda que protege, una separación hecha con bondad, un endulzamiento que llega desde la raíz, y al final, un encuentro rostro con rostro.`,
      },
    ],
  },

  // ── 3. פרד״ס ────────────────────────────────────────────────────────────────
  pardes: {
    subbloques: [],
    bloques: [
      { head: "פְּשָׁט — Pshat · el sentido llano" },
      {
        p: `En el sentido llano, la historia avanza por el rostro. Al principio, Yosef pone una condición que Yehudá repite dos veces a su padre: לֹא תִרְאוּ פָנַי בִּלְתִּי אֲחִיכֶם אִתְּכֶם, «no verán mi rostro si su hermano no está con ustedes» (43:3 y 43:5). Ver el rostro del señor de Egipto era poder comprar pan. Yehudá vuelve a decirlo en su discurso: «no volverán a ver mi rostro» (44:23), «no podemos ver el rostro del hombre» (44:26). Después, en 45:3, el rostro aparece y es tan fuerte que los hermanos se espantan. Y el arco se cierra con el padre: «ya puedo morir, después de haber visto tu rostro» (46:30); «ver tu rostro no lo esperaba» (48:11). En el último capítulo del libro, cuando Yaakov muere, «Yosef cayó sobre el rostro de su padre, lloró sobre él y lo besó» (50:1).`,
      },
      {
        p: `Los hermanos también recorren un camino en el pshat. En la cárcel reconocen su crueldad: «en verdad somos culpables por nuestro hermano» (42:21). Cuando aparece la copa, Yehudá dice algo más grande todavía, porque ellos no robaron la copa: הָאֱלֹהִים מָצָא אֶת עֲוֹן עֲבָדֶיךָ, «Dios encontró la culpa de tus siervos» (44:16). Y por último ofrece su propia libertad a cambio de la del muchacho (44:33). Ahí se acaba la prueba.`,
      },
      {
        p: `Yosef, por su parte, explica lo ocurrido sin borrar lo que hicieron: «ustedes me vendieron aquí», dice, y en la misma frase, «para dar vida me envió Dios delante de ustedes» (45:5). Años después, cuando muere el padre y los hermanos temen que Yosef se vengue, lo dirá en una sola frase: וְאַתֶּם חֲשַׁבְתֶּם עָלַי רָעָה, אֱלֹהִים חֲשָׁבָהּ לְטֹבָה, «ustedes pensaron contra mí el mal; Dios lo pensó para bien» (50:20). Y llora otra vez mientras le hablan (50:17). Si se cuentan una por una, la Torá dice ocho veces que Yosef llora.`,
      },

      { head: "רֶמֶז — Remez · la alusión" },
      {
        p: `El Midrash oye en la palabra vayigash un eco de otro versículo, que habla de las escamas del Leviatán: אֶחָד בְּאֶחָד יִגַּשׁוּ, וְרוּחַ לֹא יָבֹא בֵינֵיהֶם, «una con otra se acercan, y ni un soplo pasa entre ellas» (Job 41:8). «Una con otra se acercan», dice el Midrash, «son Yehudá y Yosef; "y ni un soplo pasa entre ellas", son las tribus», que miraban de lejos y decían: «reyes discutiendo con reyes, ¿qué nos importa a nosotros?» (Bereshit Rabá 93:2). En el mismo pasaje el Midrash lee otro versículo de los Salmos, כִּי הִנֵּה הַמְּלָכִים נוֹעֲדוּ עָבְרוּ יַחְדָּו, «porque he aquí que los reyes se reunieron, pasaron juntos» (Salmos 48:5): los reyes son Yehudá y Yosef, y עָבְרוּ, averú, «pasaron», suena como עֶבְרָה, evrá, «furia», porque cada uno estaba lleno de furia contra el otro. Dos reyes que se acercan como quien va a pelear. Lo que el lector ya sabe, y ellos todavía no, es que se están acercando como hermanos.`,
      },
      {
        p: `El Midrash da también una imagen para las palabras de Yehudá. Lee en Proverbios 25:11 la expresión «una palabra dicha sobre sus אָפְנָיו, ofnav», y la entiende como «sobre sus ruedas»: «así como la rueda muestra un rostro por todos los lados, así las palabras de Yehudá se veían por todos los lados cuando hablaba con Yosef» (Bereshit Rabá 93:3). Un discurso con rostro hacia cada uno de los que escuchaban.`,
      },
      {
        p: `La haftará de este Shabat, el pasaje de los profetas que se lee después de la Torá, toma la misma alusión y la lleva al futuro. Dios le dice a Ezequiel que tome una madera y escriba en ella «para Yehudá», y otra madera y escriba «para Yosef», וְקָרַב אֹתָם אֶחָד אֶל אֶחָד לְךָ לְעֵץ אֶחָד, «y acércalas una a la otra, para que sean una sola madera, y serán una en tu mano» (Ezequiel 37:16-17). El verbo es otro, pero el gesto es el de la parashá: dos que estaban separados, acercados hasta ser uno.`,
      },

      { head: "דְּרָשׁ — Drash · lo que se indaga" },
      {
        p: `El Talmud cuenta que Rabí Elazar, cada vez que llegaba al versículo «y sus hermanos no pudieron contestarle, porque se espantaron ante su rostro», lloraba. Y decía: «si así es el reproche de un hombre de carne y hueso, el reproche del Santo, bendito sea, ¡cuánto más!» (Jaguigá 4b). El Midrash pone la misma lección en boca de Abba Kohen Bardela: «¡Ay de nosotros por el día del juicio, ay de nosotros por el día del reproche! Yosef era el menor de las tribus, y no pudieron sostenerse ante su reproche… Cuando venga el Santo, bendito sea, y reproche a cada uno según lo que es, ¡cuánto más!» (Bereshit Rabá 93:10). Y lo que impresiona es de qué estuvo hecho ese reproche: de una sola frase, «yo soy Yosef». Lectura de Jashmal: lo que los espantó no fue una acusación, sino su propio pasado, visto de frente.`,
      },
      {
        p: `Pero el mismo Midrash, dos párrafos después, da la otra cara del rostro:`,
      },
      {
        cita: {
          he: `כשם שלא פיס יוסף את אחיו אלא בבכיה, כך הקדוש ברוך הוא אינו גואל את ישראל אלא מתוך בכיה, שנאמר: בבכי יבאו ובתחנונים אובילם`,
          es: `Así como Yosef no apaciguó a sus hermanos sino con llanto, así el Santo, bendito sea, no redime a Israel sino desde el llanto, como está dicho: «con llanto vendrán, y con ruegos los conduciré».`,
          source: `Bereshit Rabá 93:12, citando Jeremías 31:9`,
        },
      },
      {
        p: `El rostro que espanta y el rostro que llora son el mismo rostro. Lo que cambia es lo que los hermanos pueden ver en él.`,
      },
      {
        p: `¿Y por qué tuvo que esperar tanto Yosef? Rabí Shmuel de Sojachov, el Shem MiShmuel, uno de los grandes maestros jasídicos de Polonia, hace la pregunta con toda su crudeza. Cuando apareció la copa, los hermanos dijeron «Dios encontró la culpa de tus siervos», y aceptaron ser todos esclavos con tal de no dejar solo a Binyamín: «esto es una confesión y un arrepentimiento completos por la venta, y un arrepentimiento muy grande, a la medida de la falta: en lugar de haberlo vendido como esclavo, aceptaron sobre sí ser esclavos para siempre». ¿Qué más quería de ellos? (Shem MiShmuel, Vayigash, año 5676, párrafo 2).`,
      },
      {
        p: `Su respuesta separa dos faltas dentro de la venta. Una fue de juicio: lo juzgaron mal. La otra fue de corazón: aunque hubieran tenido razón, debieron apiadarse de él cuando les suplicaba. De la crueldad se arrepintieron en la cárcel, con «en verdad somos culpables». Del juicio torcido, recién con la copa, cuando dijeron que «Dios encontró» la culpa, como quien encuentra algo que estaba escondido. Y aun así Yosef no podía darse a conocer, dice el Shem MiShmuel, hasta que la falta quedó perdonada del todo. Eso ocurrió con las palabras de Yehudá sobre el padre, cuando eligió ser esclavo para siempre antes que ver sufrir a su padre:`,
      },
      {
        cita: {
          he: `בזה ידע שנתכפר העון, שיהודה בשביל כל השבטים הי' מדבר, ע"כ תיכף כתיב ולא יכול יוסף להתאפק`,
          es: `Con esto supo [Yosef] que la culpa había sido perdonada, porque Yehudá hablaba por todas las tribus; por eso, enseguida, está escrito: «y no pudo Yosef contenerse».`,
          source: `Shem MiShmuel, Vayigash, 5676, párrafo 9`,
        },
      },
      {
        p: `Lectura de Jashmal: Yosef no dejó de contenerse hasta que el juicio quedó endulzado desde dentro de los propios hermanos. Mientras la falta seguía abierta, estar de espaldas era una manera de cuidarlos. Cuando se cerró, ya no hubo razón para la espalda, y el llanto salió solo.`,
      },
      {
        p: `El Rambam define en su código de leyes qué es un arrepentimiento completo: «el de aquel a quien se le presenta otra vez el asunto en que falló, y puede hacerlo, y se aparta y no lo hace a causa de su arrepentimiento, no por miedo ni por falta de fuerzas» (Rambam, Leyes del arrepentimiento 2:1). Lectura de Jashmal: eso es exactamente lo que vivió Yehudá. Veintidós años después, otra vez un hijo de Rajel podía quedar esclavo en manos de extraños, y los hermanos podían volver a casa sin él. Esta vez Yehudá se quedó en su lugar. Las catorce veces que dice «padre» en su discurso muestran dónde estaba puesto su corazón: en el dolor que una vez le causaron al padre, y que no quería volver a causar.`,
      },
      {
        p: `La parashá enseña también cómo se cuida un rostro. Yosef hizo salir a todos para que nadie viera la vergüenza de sus hermanos. El Talmud enseña: כָּל הַמַּלְבִּין פְּנֵי חֲבֵירוֹ בָּרַבִּים, כְּאִילּוּ שׁוֹפֵךְ דָּמִים, «todo el que hace palidecer el rostro de su prójimo en público es como si derramara sangre», y explica que se ve cómo se va el rojo de la cara y llega el blanco (Bavá Metsiá 58b). Yosef, que tenía todo el derecho a exponerlos, les cuidó el rostro.`,
      },

      { head: "סוֹד — Sod · el secreto" },
      {
        p: `El Zóhar sabe por qué los hermanos no tuvieron piedad de Yosef cuando lo tuvieron en sus manos, y él sí la tuvo de ellos:`,
      },
      {
        cita: {
          he: `וַיַּכֵּר יוֹסֵף אֶת אֶחָיו, בְּשַׁעְתָּא דְּנָפְלוּ בְּיָדֵיהּ, אִיהוּ רָחִים עֲלַיְיהוּ, בְּגִין דְּאִיהוּ שְׁלִים. וְהֵם לֹא הִכִּירוּהוּ, דְּאִינוּן שִׁמְעוֹן וְלֵוִי, אָתוּ מִסִּטְרָא דְּדִינָא קַשְׁיָא, וְעַל דָּא לָא רְחִימוּ עֲלֵיהּ`,
          es: `«Y Yosef reconoció a sus hermanos»: cuando cayeron en sus manos, él tuvo piedad de ellos, porque es completo. «Y ellos no lo reconocieron»: son Shimón y Leví, que vienen del lado del juicio duro, y por eso no tuvieron piedad de él.`,
          source: `Zóhar I, 198b (Miketz)`,
        },
      },
      {
        p: `Shimón es, para el Zóhar, el juicio duro: דִּינָא קַשְׁיָא, dina kashyá. Y la Torá cuenta que Yosef lo ató delante de todos, y el Midrash, que en cuanto los demás se fueron le dio de comer, de beber, lo bañó y lo ungió (Bereshit Rabá 91:8). Lectura de Jashmal: la dureza de Shimón no se destruye. Se ata a la vista, y en secreto se la alimenta y se la cuida, hasta que se endulza. Es la regla del Arí: los juicios no se endulzan sino en su raíz. Yosef no tira el juicio afuera, lo lleva a su propia casa.`,
      },
      {
        p: `Cuando Yehudá se acerca, el Zóhar ve mucho más que dos hombres frente a frente:`,
      },
      {
        cita: {
          he: `וַיִּגַּשׁ אֵלָיו, תִּקְרוּבְתָּא דְעַלְמָא בְּעַלְמָא, לְאִתְאַחֲדָא דָּא בְּדָא לְמֶהוֵי כֹּלָּא חַד. בְּגִין דִּיְהוּדָה אִיהוּ מֶלֶךְ וְיוֹסֵף מֶלֶךְ, אִתְקְרִיבוּ דָא בְּדָא, וְאִתְאֲחִידוּ דָּא בְּדָא`,
          es: `«Y se acercó a él»: es el acercamiento de un mundo a otro mundo, para unirse el uno con el otro y que todo sea uno. Porque Yehudá es rey y Yosef es rey; se acercaron el uno al otro y se unieron el uno con el otro.`,
          source: `Zóhar I, 206a (Vayigash)`,
        },
      },
      {
        p: `Rabí Elazar, en el mismo pasaje, dice quiénes son esos dos reyes en el lenguaje del secreto: «Yosef es el justo, y Yehudá es el rey» (Zóhar I, 206b). Baal HaSulam, Rabí Yehudá Ashlag, que tradujo y explicó el Zóhar entero en su comentario HaSulam, «La Escalera», lo dice con los nombres de las sefirot, las diez cualidades con que Dios se revela: «Yosef es el justo, es decir, יְסוֹד, Yesod, "fundamento", de Zeir Anpín; Yehudá es el rey, es decir, מַלְכוּת, Maljut, "reino", la femenina de Zeir Anpín» (HaSulam a Vayigash, párrafo 31). Yesod es el canal por donde baja todo lo que se da; Maljut es quien lo recibe y lo hace reino en el mundo. Yosef no es el Rostro entero: es su punto de entrega. Y Yehudá es la Presencia que recibe.`,
      },
      {
        p: `El Zóhar enumera lo que provocó ese acercamiento: «trajo paz a todas las tribus, trajo paz entre ellos dos, e hizo que el espíritu de Yaakov reviviera», como está escrito «y revivió el espíritu de Yaakov, su padre» (Zóhar I, 206b; Génesis 45:27). En otro lugar lo dice sin rodeos: «mientras Yosef y Yehudá no se acercaron el uno al otro, no había paz» (Zóhar I, 208a). Y explica el versículo de los Salmos sobre los reyes con una frase que parece escrita para esta historia:`,
      },
      {
        cita: {
          he: `בְּגִין דְּכָל חִיּוּבִין דְּעַלְמָא לָא אִתְעַבְרָן לְאִתְכַּפְיָא, עַד דְּמִתְחַבְּרָן כְּחֲדָא… עָבְרוּ, אִינוּן חוֹבִין אִתְכַּפָּרוּ. בְּגִין דְּהָא כְדֵין כָּל אַנְפִּין נְהִירִין`,
          es: `Porque todas las culpas del mundo no pasan para ser perdonadas hasta que [los dos mundos] se unen como uno… «pasaron»: esas culpas fueron perdonadas. Porque entonces todos los rostros brillan.`,
          source: `Zóhar I, 206b`,
        },
      },
      {
        p: `Baal HaSulam lo resume: «en la luz de la unión, brillan los rostros de todos, y todas las culpas quedan perdonadas» (HaSulam a Vayigash, párrafo 28). Y el Zóhar añade que, cuando los dos reyes se reúnen con una sola voluntad, «todos los señores del juicio quedan sometidos y pasan del mundo, y no pueden gobernar» (Zóhar I, 206b). El Midrash había leído en el espanto del Salmo el de los hermanos; para el Zóhar, los que se espantan son los señores del juicio.`,
      },
      {
        p: `El fundador del jasidismo de Jabad, Rabí Shneur Zalman de Liadi, el Álter Rebe, lleva esta lectura del Zóhar a sus discursos de Vayigash. «Yosef, en particular, es el aspecto de Yesod… y Yehudá es el aspecto de la tierra, Maljut», y por eso el nombre יְהוּדָה, Yehudá, es «lengua de reconocimiento y de anulación», la de quien sabe reconocer y hacerse a un lado (Torá Or, Vayigash, párrafo 9). Explica que en este mundo el que se acerca es Yehudá: el mundo de abajo se acerca al de arriba para recibir de él. Pero en el porvenir, dice, Yehudá va a subir por encima de Yosef, como dice el proverbio, «la mujer valiente es la corona de su esposo» (Proverbios 12:4). Y lee nuestro versículo como la imagen de esa unión:`,
      },
      {
        cita: {
          he: `וז"ש ולא יכול יוסף להתאפק כו' בהתודע יוסף אל אחיו, דהיינו שנתחברו יוסף ויהודה בתכלית החבור והיחוד`,
          es: `Y eso es lo que dice: «y no pudo Yosef contenerse… cuando Yosef se dio a conocer a sus hermanos»: es decir, que Yosef y Yehudá se unieron en la unión y el acercamiento más completos.`,
          source: `Torá Or, Vayigash, párrafo 13`,
        },
      },
      {
        p: `El Zóhar añade una última línea, sobre la diferencia entre los llantos. Yosef lloró por los Templos y por las tribus que se iban a dispersar, «y después hablaron sus hermanos con él, y no dice "y lloraron", porque él lloró, porque brillaba en él el espíritu de santidad, y ellos no lloraron» (Zóhar I, 209b). El que veía más lejos lloraba más.`,
      },
      {
        p: `Lectura de Jashmal: si se pone la historia de Yosef al lado de lo que el Arí cuenta de los días de Tishrei, los pasos se reconocen. Hay juicios en la espalda: Shimón, que el Zóhar llama juicio duro, y la dureza con que Yosef les habla (42:7). Hay una espalda que protege: Yosef se aparta para que no lo vean llorar, y no se da a conocer mientras la falta sigue abierta. Hay una separación hecha con bondad: Shimón atado y alimentado en secreto, el dinero devuelto a sus sacos (42:25), las porciones de Binyamín (43:34); el Arí dice que el aserrado lo hace la bondad. Hay un endulzamiento que llega desde la raíz: el arrepentimiento de los propios hermanos, que no vino de afuera sino de su propio corazón. Y hay, al final, el rostro: «acérquense a mí». Los pasos no son una escalera rígida. En el Arí el endulzar acompaña al aserrar y sigue después, y en la historia el arrepentimiento empieza en la cárcel y termina ante la copa. Pero el sentido del camino es el mismo: de la espalda al rostro.`,
      },
      {
        p: `Lectura de Jashmal también: el Talmud enseña que en Rosh Hashaná salió Yosef de la cárcel, y lo prueba con un Salmo que habla del shofar, «la puso por testimonio en Yehosef cuando salió sobre la tierra de Egipto» (Rosh Hashaná 10b-11a; Salmos 81:4-6). El Arí enseña que en Rosh Hashaná comienza el aserrado de las dos figuras que estaban de espaldas. El día en que empieza a separarse lo que estaba pegado por miedo es el día en que Yosef salió a la luz.`,
      },
    ],
  },

  // ── 4. הִתְבּוֹנְנוּת ──────────────────────────────────────────────────────────
  hitbonenut: {
    intro: "Deje ahora los libros. Siéntese un momento. Aquí no hay nada que resolver hoy.",
    parrafos: [],
    bloques: [
      {
        p: `¿Qué me enseña esta historia? Que estar de espaldas no siempre es odio. A veces uno se da vuelta para que no lo vean llorar. A veces la distancia protege algo que todavía está herido. Piense en alguien a quien usted le dio la espalda, o que se la dio a usted. Tal vez esa espalda no fue el final de la historia. Tal vez fue lo único que se pudo hacer mientras el juicio seguía abierto.`,
      },
      {
        p: `¿Qué patrones veo? El llanto de Yosef fue saliendo por etapas: primero apartado, después escondido detrás de una puerta, después a la vista. Mire su propio dolor. Quizás también usted lloró primero solo, después con una persona de confianza, y quizás todavía no ha llorado delante de quien más le importa. Y mire a los hermanos: no pudieron hablarle durante veintidós años, y recién hablaron cuando lo vieron llorar. A veces lo que le devuelve la palabra al otro no es una explicación. Es verle a uno la cara.`,
      },
      {
        p: `¿Qué tiene que ver con mi alma? En hebreo, «rostro» se dice en plural. Nadie tiene una sola cara: está la que uno muestra en el palacio y la que lava antes de salir del cuarto. Y nadie se ve la propia espalda. Lo que cargamos detrás, los juicios que hicimos y los que hicieron sobre nosotros, lo ven mejor los demás que uno mismo. Yosef no les arrancó a sus hermanos esa carga: esperó a que ellos mismos la reconocieran, y mientras tanto les dio de comer.`,
      },
      {
        p: `¿Y qué tiene que ver con la creación? Dicen los sabios que el primer ser humano fue hecho con dos rostros, uno de cada lado, y que Dios lo serró en dos. Lo que estaba unido de espaldas quedó libre para darse vuelta. La separación no se hizo para alejar, sino para que el encuentro fuera posible. Cada vez que dos personas que estaban de espaldas se vuelven a mirar, se repite algo de ese primer día.`,
      },
    ],
  },

  // ── 5. מַעֲשֶׂה ───────────────────────────────────────────────────────────────
  maase: {
    intro: "",
    etiqueta: "Hoy, dé un paso hacia alguien. Uno solo. Y cuídele el rostro.",
    texto: "",
    bloques: [
      {
        p: `Piense en una persona con la que hay una distancia que le pesa: un hermano, un padre, un hijo, un amigo de antes. No hace falta arreglarlo todo hoy ni decirlo todo. Basta un acercamiento pequeño, como el vayigash de Yehudá: un mensaje corto, un saludo, una pregunta sencilla como la de Yosef, «¿cómo está tu padre?». Sin reproches ni cuentas pendientes en ese primer paso. Si esa persona le hace daño, o si acercarse no es seguro para usted, el paso puede ser otro: escribir lo que le diría, y guardarlo. También eso es dejar de darle la espalda por dentro. Si lee esto en Shabat, guárdelo para la noche, cuando el Shabat termine.`,
      },
      {
        p: `Y si un día tiene que hablar con alguien de algo malo que le hizo, haga como Yosef: hágalo a solas, nunca delante de otros. Que nadie se entere de la vergüenza del otro por boca suya.`,
      },
      {
        p: `La midá de esta semana, la cualidad que se trabaja, es no hacer palidecer el rostro del otro: שֶׁלֹּא לְהַלְבִּין פְּנֵי חֲבֵרוֹ, sheló lehalbín penéi javeró. Una vez al día, antes de corregir a alguien o de contar algo de alguien, pregúntese: ¿esto le va a quitar el color de la cara? Y si es así, busque otra manera, o calle.`,
      },
    ],
  },

  // ── 6. חֲתִימָה — el sello ────────────────────────────────────────────────────
  jatima: {
    items: [
      {
        etiqueta: "La idea principal.",
        texto: `Vayigash es la parashá del encuentro cara a cara. Durante veintidós años los hermanos no pudieron hablarle a Yosef en paz; Yosef los reconoció y no se dejó reconocer; lloró primero de espaldas, después escondido, y al final a la vista de todos. Cuando lo vieron llorar, hablaron con él.`,
      },
      {
        etiqueta: "El insight clave.",
        texto: `Yosef no se dio a conocer hasta que el juicio quedó endulzado desde adentro, por el arrepentimiento de los propios hermanos. Yehudá, el que propuso venderlo, se ofreció como esclavo en lugar de Binyamín, y en ese momento Yosef no pudo contenerse. Mientras tanto, Yosef ató a Shimón a la vista y lo cuidó en secreto, y cuando por fin habló, les cuidó el rostro: hizo salir a todos, y les habló en voz baja.`,
      },
      {
        etiqueta: "El insight espiritual.",
        texto: `Para el Zóhar, el acercamiento de Yehudá a Yosef es el de dos reyes y dos mundos: Yosef es el justo, Yesod, y Yehudá es el rey, Maljut; cuando se unen, todos los rostros brillan y los señores del juicio pierden su poder. Para el Arí, lo que está espalda con espalda se separa por la fuerza de la bondad, los juicios se endulzan en su raíz, y entonces puede haber rostro con rostro. Lectura de Jashmal: es el mismo camino que recorren Yosef y sus hermanos.`,
      },
      {
        etiqueta: "La aplicación práctica.",
        texto: `Dé hoy un paso pequeño hacia alguien de quien está de espaldas, o escriba lo que le diría si acercarse no es seguro. Y cuide el rostro de los demás: lo que haya que decir, dígalo a solas. Lo que estuvo de espaldas puede volver a mirarse, y casi siempre empieza por un paso y un llanto.`,
      },
    ],
  },

  // ── Umbral הֶמְשֵׁךְ ─────────────────────────────────────────────────────────
  hemshej: [
    "¿Cómo aprendió Yehudá a decir «soy culpable» antes de acercarse a Yosef? → {{study:yehuda|Yehudá — El rey que se declaró culpable}}",
    "¿Qué pasa en los diez días que van de Rosh Hashaná a Yom Kipur, cuando empieza a separarse lo que estaba de espaldas? → {{study:rosh-hashana|Rosh Hashaná — el juicio vestido de blanco}}",
    "¿Y cuando el rostro que buscamos se esconde y no responde? → {{study:hester-panim|El ocultamiento del rostro}}",
    "¿Dónde empezó todo, cuando los hermanos echaron a Yosef al pozo? → {{study:pena-y-rescate|La palabra que guarda una pena y un rescate}}",
  ],

  ctaRef: "Genesis 45:1",
};
