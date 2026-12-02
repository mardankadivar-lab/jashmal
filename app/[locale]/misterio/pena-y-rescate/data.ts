import type { EstudioData } from "@/components/misterio/EstudioMisterio";

// ════════════════════════════════════════════════════════════════════════════
//  ESTUDIO — וישב · La palabra que guarda una pena y un rescate
//  Serie «Parashá» · Vayeshev (Gn 37:1–40:23) · Shabat 5 dic 2026.
//  Segundo estudio de la parashá, tras /misterio/palabra-22-canales.
//
//  Texto literal del original aprobado (VAYESHEV-318-aprobado-2026-12-01.md,
//  líneas 1-613), repartido en los bloques de la plantilla. Los cambios se
//  hacen primero en el original. Nada de la sección de trabajo va aquí.
//
//  מִלִּים חוֹזְרוֹת: ocho filas fijas. No recalcularlas, no completarlas y no
//  conectarlas a lib/study/palabrasRepetidas.ts. El significado y la cuenta
//  comparten el campo `veces`, porque `conteos` no tiene columna de glosa.
//
//  «El otro Eliézer» (#### en el original, dentro del Sod) va como `etiqueta`
//  de su primer párrafo y no como `head`, para que no parezca un quinto nivel
//  del PaRDeS.
//
//  Las salvedades van en el párrafo o en la fuente de la cita que acompañan:
//  no pasarlas a notas ni a desplegables.
//
//  מַעֲשֶׂה: `intro` y `texto` van vacíos porque el original no trae esas frases.
//
//  Solo español: los campos …Fa del hero repiten el español como respaldo; en
//  el catálogo van vacíos para que tri() marque la traducción pendiente.
// ════════════════════════════════════════════════════════════════════════════

const TITULO = "La palabra que guarda una pena y un rescate";
const SERIE =
  "Estudio para la serie «Parashá» de Jashmal · parashat Vayeshev (Génesis 37:1–40:23)";
const GANCHO =
  "La parashá empieza con «se asentó Yaakov». En el rollo, que no lleva vocales, las cuatro letras de «se asentó» también pueden decir «volvió» y «hizo volver». Están en la casa de Yaakov, en el regreso de Reuven al pozo y en el versículo del rescate de Lot.";

export const data: EstudioData = {
  slug: "pena-y-rescate",

  hero: {
    serielabel: SERIE,
    serielabelFa: SERIE,
    he: "וישב",
    titulo: TITULO,
    tituloFa: TITULO,
    ganchoEs: GANCHO,
    ganchoFa: GANCHO,
    numero: {
      valor: "318",
      rom: "«Se asentó», «volvió», «hizo volver» · Una lectura de Jashmal",
    },
    fecha: "Shabat 25 de Kislev de 5787 · 5 de diciembre de 2026 · primer día de Janucá",
    backHref: "/misterios",
    backLabel: "← Misterios",
    backLabelFa: "→ اسرار",
  },

  // ── Preludio — la pregunta que abre (no es sección) ───────────────────────
  preludio: [
    { head: "La pregunta que abre el estudio" },
    {
      p: `Uno corre durante años y por fin se sienta en su casa. A veces el golpe llega justo entonces, y deja una pregunta cruel: ¿hice mal en querer paz?`,
    },
    {
      p: `La parashá toma su nombre de su primera palabra, וַיֵּשֶׁב, vayéshev, «y se asentó». Yaakov se asienta en la tierra de su padre, y en el versículo siguiente empieza la historia de Yosef. Los sabios oyeron en esa palabra dolor, y también refugio. Otros maestros oyeron en ella regreso y salvación.`,
    },
    {
      p: `El rollo de la Torá se escribe sin vocales. Las cuatro letras וישב, que aquí dicen «y se asentó», dicen «volvió» cuando Reuven regresa al pozo, y «hizo volver» en el versículo en que Avraham rescata a su sobrino. Suman 318, igual que Eliézer, «mi Dios es ayuda».`,
    },
    {
      p: `Unir esas tres lecturas con el 318 de Avraham es lectura de Jashmal. Su límite va en la puerta: querer paz no es una falta, el dolor no es el precio de nada, y la ayuda no promete un final feliz.`,
    },
  ],

  // ── מִלִּים חוֹזְרוֹת — antes de la traducción ────────────────────────────────
  antesTargum: [
    {
      he: "מִלִּים חוֹזְרוֹת",
      title: "Las palabras que se repiten",
      bloques: [
        {
          p: `Génesis 37, el capítulo que abre la parashá, tiene 494 palabras hebreas. Leído entero, estas son algunas de las que más vuelven:`,
        },
        {
          conteos: [
            {
              titulo: "En hebreo · Qué significa · Veces en el capítulo 37",
              palabras: [
                { he: "אֶחָיו", veces: "«sus hermanos», con las demás formas de «hermano» · 21" },
                { he: "וַיֹּאמֶר", veces: "«y dijo», con las demás formas de «decir» · 20" },
                { he: "יוֹסֵף", veces: "Yosef · 14" },
                { he: "אָבִיו", veces: "«su padre», con las demás formas de «padre» · 11" },
                { he: "בָּא", veces: "«vino», con las demás formas de «venir» y «traer» · 10" },
                { he: "חֲלוֹם", veces: "«sueño» · 8" },
                { he: "כְּתֹנֶת", veces: "«túnica» · 8" },
                { he: "הַבּוֹר", veces: "«el pozo» · 7" },
              ],
            },
          ],
        },
        {
          p: `«Hermano» es la que más insiste, y «el pozo» vuelve siete veces: el capítulo reúne a unos hermanos alrededor de un pozo.`,
        },
        {
          p: `Fuera de esa lista hay dos verbos más callados. «Sentarse» o «asentarse» aparece dos veces: se asienta Yaakov (37:1) y se sientan los hermanos a comer (37:25). «Volver», contando «hacer volver», aparece cuatro: cuando el padre pide «tráeme de vuelta palabra» (37:14), cuando Reuven quiere devolverle a su hijo (37:22), y cuando vuelve al pozo (37:29) y adonde sus hermanos (37:30).`,
        },
      ],
    },
  ],

  // ── 1. תַּרְגּוּם ─────────────────────────────────────────────────────────────
  targum: {
    citas: [
      {
        he: `וַיֵּ֣שֶׁב יַעֲקֹ֔ב בְּאֶ֖רֶץ מְגוּרֵ֣י אָבִ֑יו בְּאֶ֖רֶץ כְּנָֽעַן׃`,
        es: `Se asentó Yaakov en la tierra donde su padre había vivido como forastero, en la tierra de Canaán.`,
        source: `Génesis 37:1`,
      },
      {
        he: `וַיִּשְׁמַ֣ע רְאוּבֵ֔ן וַיַּצִּלֵ֖הוּ מִיָּדָ֑ם וַיֹּ֕אמֶר לֹ֥א נַכֶּ֖נּוּ נָֽפֶשׁ׃ וַיֹּ֨אמֶר אֲלֵהֶ֣ם ׀ רְאוּבֵן֮ אַל־תִּשְׁפְּכוּ־דָם֒ הַשְׁלִ֣יכוּ אֹת֗וֹ אֶל־הַבּ֤וֹר הַזֶּה֙ אֲשֶׁ֣ר בַּמִּדְבָּ֔ר וְיָ֖ד אַל־תִּשְׁלְחוּ־ב֑וֹ לְמַ֗עַן הַצִּ֤יל אֹתוֹ֙ מִיָּדָ֔ם לַהֲשִׁיב֖וֹ אֶל־אָבִֽיו׃`,
        es: `Lo oyó Reuven y lo salvó de sus manos. Dijo: «No le quitemos la vida». Les dijo Reuven: «No derramen sangre. Échenlo a este pozo que está en el desierto, y no pongan la mano sobre él». Era para salvarlo de sus manos y devolverlo a su padre.`,
        source: `Génesis 37:21-22`,
      },
      {
        he: `וַיִּ֨קָּחֻ֔הוּ וַיַּשְׁלִ֥כוּ אֹת֖וֹ הַבֹּ֑רָה וְהַבּ֣וֹר רֵ֔ק אֵ֥ין בּ֖וֹ מָֽיִם׃ וַיֵּשְׁבוּ֮ לֶֽאֱכׇל־לֶ֒חֶם֒ וַיִּשְׂא֤וּ עֵֽינֵיהֶם֙ וַיִּרְא֔וּ וְהִנֵּה֙ אֹרְחַ֣ת יִשְׁמְעֵאלִ֔ים בָּאָ֖ה מִגִּלְעָ֑ד וּגְמַלֵּיהֶ֣ם נֹֽשְׂאִ֗ים נְכֹאת֙ וּצְרִ֣י וָלֹ֔ט הוֹלְכִ֖ים לְהוֹרִ֥יד מִצְרָֽיְמָה׃`,
        es: `Lo tomaron y lo echaron al pozo. El pozo estaba vacío, no había agua en él. Se sentaron a comer pan. Alzaron los ojos y vieron una caravana de ishmaelim que venía de Guilad. Sus camellos cargaban especias, bálsamo y resina, y los llevaban a Egipto.`,
        source: `Génesis 37:24-25`,
      },
      {
        he: `וַיָּ֤שׇׁב רְאוּבֵן֙ אֶל־הַבּ֔וֹר וְהִנֵּ֥ה אֵין־יוֹסֵ֖ף בַּבּ֑וֹר וַיִּקְרַ֖ע אֶת־בְּגָדָֽיו׃ וַיָּ֥שׇׁב אֶל־אֶחָ֖יו וַיֹּאמַ֑ר הַיֶּ֣לֶד אֵינֶ֔נּוּ וַאֲנִ֖י אָ֥נָה אֲנִי־בָֽא׃`,
        es: `Volvió Reuven al pozo, y Yosef no estaba en el pozo. Rasgó sus ropas. Volvió adonde sus hermanos y dijo: «El niño no está. Y yo, ¿adónde voy?».`,
        source: `Génesis 37:29-30`,
      },
      {
        he: `וַיִּשְׁמַ֣ע אַבְרָ֔ם כִּ֥י נִשְׁבָּ֖ה אָחִ֑יו וַיָּ֨רֶק אֶת־חֲנִיכָ֜יו יְלִידֵ֣י בֵית֗וֹ שְׁמֹנָ֤ה עָשָׂר֙ וּשְׁלֹ֣שׁ מֵא֔וֹת וַיִּרְדֹּ֖ף עַד־דָּֽן׃`,
        es: `Oyó Avram que su hermano [Lot, su sobrino] había sido llevado cautivo, y sacó a sus hombres adiestrados, nacidos en su casa, trescientos dieciocho, y los persiguió [a los captores] hasta Dan.`,
        source: `Génesis 14:14`,
      },
      {
        he: `וַיָּ֕שֶׁב אֵ֖ת כׇּל־הָרְכֻ֑שׁ וְגַם֩ אֶת־ל֨וֹט אָחִ֤יו וּרְכֻשׁוֹ֙ הֵשִׁ֔יב וְגַ֥ם אֶת־הַנָּשִׁ֖ים וְאֶת־הָעָֽם׃`,
        es: `Hizo volver todos los bienes, y también a Lot, su hermano, y sus bienes hizo volver, y también a las mujeres y al pueblo.`,
        source: `Génesis 14:16`,
      },
      {
        he: `וְשֵׁ֥ם הָאֶחָ֖ד אֱלִיעֶ֑זֶר כִּֽי־אֱלֹהֵ֤י אָבִי֙ בְּעֶזְרִ֔י וַיַּצִּלֵ֖נִי מֵחֶ֥רֶב פַּרְעֹֽה׃`,
        es: `El nombre del otro era Eliézer, «porque el Dios de mi padre fue mi ayuda, y me salvó de la espada del faraón».`,
        source: `Éxodo 18:4, sobre el segundo hijo de Moshé`,
      },
    ],
    parrafos: [
      `Tres palabras de estos versículos se escriben en el rollo con las mismas cuatro letras, וישב. Con sus vocales son וַיֵּשֶׁב, vayéshev, «y se asentó»; וַיָּשׇׁב, vayáshov, «y volvió»; y וַיָּשֶׁב, vayáshev, «e hizo volver». La primera viene de ישב, yashav, «sentarse, habitar». Las otras dos, de שוב, shuv, «volver». En 14:16, las cuatro letras abren el versículo y se refieren a los bienes; para Lot, la Torá repite el verbo en otra forma, הֵשִׁיב, heshiv, «hizo volver». Son raíces distintas, y el parecido es corriente: solo en Génesis, esas cuatro letras aparecen escritas treinta veces. La gramática las separa. El oído de los maestros las acercará.`,
    ],
  },

  // ── 2. מְפָרְשִׁים ────────────────────────────────────────────────────────────
  mefarshim: {
    parrafos: [],
    bloques: [
      { head: "Un reproche y una alabanza" },
      {
        p: `Yaakov ya estaba en Jevrón con su padre (35:27). ¿Por qué decir ahora que «se asentó»? Lo preguntan Abarbanel, el Or HaJaim y el Malbim. Para el Malbim, muestra lo arraigado que estaba: ni el hambre lo habría sacado de allí. Ibn Ezra ve un contraste: los jefes de Esav vivieron en el monte Seír, y Yaakov, en la tierra elegida. Para el Ramban, ellos hicieron de su tierra una posesión, y Yaakov vivió como forastero, igual que su padre.`,
      },
      {
        p: `El Kli Yakar oye un reproche: Yaakov quiso en este mundo una morada fija, y por eso le saltó encima la angustia de Yosef. Del mismo versículo, el Or HaJaim saca una alabanza. Yaakov vio a Esav heredar su tierra, y Dios le había dado esta a él; aun así, vivió en ella como forastero. Abarbanel oye en מְגוּרֵי, megurei, «estancias», también miedo y pelea: Yaakov se asentó en los temores de su padre. Itzjak había querido más a un hijo, y los hermanos pelearon. Yaakov hizo lo mismo.`,
      },

      { head: "«Quiso sentarse en paz»" },
      {
        p: `«Quiso Yaakov sentarse en paz», escribe Rashi, y «le saltó encima la angustia de Yosef». Y añade: «Los justos quieren sentarse en paz. Dijo el Santo, bendito sea: ¿no les basta a los justos lo que está preparado para ellos en el mundo venidero, que además quieren sentarse en paz en este mundo?» (a 37:2). En Rashi habla Dios. En Bereshit Rabá habla otro:`,
      },
      {
        cita: {
          he: `אָמַר רַב אַחָא בְּשָׁעָה שֶׁהַצַּדִּיקִים יוֹשְׁבִים בְּשַׁלְוָה וּמְבַקְּשִׁים לֵישֵׁב בְּשַׁלְוָה בָּעוֹלָם הַזֶּה הַשָּׂטָן בָּא וּמְקַטְרֵג, אָמַר, לֹא דַיָין שֶׁהוּא מְתֻקָּן לָהֶם לָעוֹלָם הַבָּא אֶלָּא שֶׁהֵם מְבַקְּשִׁים לֵישֵׁב בְּשַׁלְוָה בָּעוֹלָם הַזֶּה. תֵּדַע לָךְ שֶׁהוּא כֵּן, יַעֲקֹב אָבִינוּ עַל יְדֵי שֶׁבִּקֵּשׁ לֵישֵׁב בְּשַׁלְוָה בָּעוֹלָם הַזֶּה נִזְדַּוֵּוג לוֹ שִׂטְנוֹ שֶׁל יוֹסֵף`,
          es: `Dijo Rav Ajá: cuando los justos están sentados en paz y quieren sentarse en paz en este mundo, viene el Satán y acusa. Dice: «¿No les basta lo que está preparado para ellos en el mundo venidero, que además quieren sentarse en paz en este mundo?». Y sabe que es así: a nuestro padre Yaakov, por querer sentarse en paz en este mundo, le salió al paso el satán de Yosef.`,
          source: `Bereshit Rabá 84:3. «Satán» significa «acusador, adversario»`,
        },
      },
      {
        p: `Rav Ajá está comentando una protesta de Job: «Si el azote mata de repente, se burla de la prueba de los inocentes» (9:23). Justo antes, el midrash imagina a alguien a quien le imponen cien azotes y le ofrecen cien monedas. No los soporta todos, o muere en ellos, explica Matnot Kehuná. No cobra nada y queda burlado על היסורים שקבל בחנם, «por los sufrimientos que recibió en vano». La enseñanza sobre el descanso de Yaakov empieza por el golpeado.`,
      },
      {
        p: `También al Alshej le cuesta: הלא ענוש לצדיק על בקשו שלוה בעוה"ז הלא כמו זר נחשב, «¿castigar al justo por pedir paz en este mundo? ¿No parece cosa extraña?». Responde que Dios convierte en bien espiritual los bienes pasajeros que el justo disfrutaría aquí.`,
      },
      {
        p: `Son palabras duras sobre los justos y sobre Yaakov. Ninguna dice que descansar sea pecado. No sirven para explicarle a nadie su dolor, ni para decirle que se lo buscó por querer paz.`,
      },

      { head: "El sol, la luna y el fruto" },
      {
        p: `Sobre «estas son las generaciones de Yaakov: Yosef» (37:2), el Zóhar habla del sol y la luna:`,
      },
      {
        cita: {
          he: `דְּהָא שִׁמְשָׁא אַף עַל גַּב דְּאִתְקַרַב בְּסִיהֲרָא לָא עָבִיד אִיבִּין בַּר הַהוּא דַרְגָּא דְּאִקְרֵי צַדִּי"ק, וְיוֹסֵף אִיהוּ דַרְגָּא דְיַעֲקֹב לְמֶעְבַּד אִיבִּין וְלְאֲפָקָא תּוֹלָדִין לְעַלְמָא`,
          es: `Pues el sol, aunque se acerque a la luna, no da frutos sin aquel nivel llamado «justo». Y Yosef es el nivel de Yaakov para dar frutos y sacar generaciones al mundo.`,
          source: `Zóhar I, 180a`,
        },
      },
      {
        p: `Ese pasaje no nombra las sefirot; lo hace Rabí Moshé Cordovero, el Ramak. El sol, Yaakov, es Tiféret, «belleza»; la luna y la tierra son Maljut, «reino»; y ese nivel es Yesod, «fundamento», al que está vinculado Yosef. Yaakov se asentó en la tierra «para repararla y endulzar su juicio», escribe. Como tenía a Yosef, שע"י שניהם הי' הת"ת במלכות עושה תולדות ע"י היסוד, «por medio de ambos, Tiféret en Maljut hacía generaciones por medio de Yesod» (Or HaJamá a 180a). Lo que ahí se repara es la tierra (Maljut), no Yosef. Para el Ramak, aunque el sol se adhiera a la luna y ella alumbre entera, el fruto solo llega por Yesod. «Generaciones» puede nombrar también a los hijos, pero en esta lectura «dar fruto» no se refiere a tener hijos ni mide el valor de nadie.`,
      },
      {
        p: `¿Y qué recibe la tierra? En «y la tierra» (Génesis 1:1), el Zóhar lee la vav con את, et, que se escribe con la primera y la última letra del alfabeto:`,
      },
      {
        cita: {
          he: `כְּלָלָא דְּעֶשְׂרִין וּתְרֵין אַתְוָון וּמִתְּזָן אַרְעָא. וְאַרְעָא כָּלִיל לוֹן לְגַוָּוהּ`,
          es: `…la totalidad de las veintidós letras, y la tierra se alimenta. Y la tierra las reúne dentro de sí.`,
          source: `Zóhar I, 30a`,
        },
      },
      {
        p: `Las letras llegan todas juntas, no una por etapa ni por año, y el pasaje no habla de Yosef ni de Vayeshev. Rabí Shimón Laví escribe que הכ"ב האותיות הנרשמות בעטרת כבר קבל התפארת מהבינה ומסרם לה, «las veintidós letras inscritas en la Corona ya las recibió Tiféret de Biná, y se las entregó [a la Corona]» (Ketem Paz, 29b-30a). Biná es «entendimiento», y la Corona, Atará, es Maljut. Tampoco él habla de los años de Yosef.`,
      },
      {
        etiqueta: "Lectura de Jashmal:",
        p: `lo recibido da fruto cuando llega a la tierra. Unimos Zóhar I, 180a y 30a; ninguno de los dos une a Yosef con las veintidós letras. El vínculo da fruto. La venta no lo creó: lo dañó.`,
      },

      { head: "El río que se secó" },
      {
        p: `El Arizal junta las iniciales de las seis primeras palabras de 37:2, desde «estas son las generaciones de Yaakov: Yosef» hasta la palabra «siete», con la que empieza «diecisiete»:`,
      },
      {
        cita: {
          he: `הנה ר"ת של אלו התיבות, את"י יב"ש. כי ע"י מכירת יוסף, נהר העליון יחרב ויבש`,
          es: `Las iniciales de estas palabras son ati yavesh. Porque por la venta de Yosef, el río superior se agota y se seca.`,
          source: `Arizal, Shaar HaPesukim, Vayeshev`,
        },
      },
      {
        p: `יבש, yavesh, es «seco». Enseguida explica que Yosef alude al Yesod superior, el «fundamento», llamado «justo». El Arizal pone la sequía en la venta, no en el descanso de Yaakov.`,
      },

      { head: "Trescientos dieciocho" },
      {
        cita: {
          he: `״שְׁמֹנָה עָשָׂר וּשְׁלֹשׁ מֵאוֹת״, אָמַר רַבִּי אַמֵּי בַּר אַבָּא: אֱלִיעֶזֶר כְּנֶגֶד כּוּלָּם. אִיכָּא דְּאָמְרִי: אֱלִיעֶזֶר הוּא, דְּחוּשְׁבָּנֵיהּ הָכִי הָוֵי.`,
          es: `«Trescientos dieciocho». Dijo Rabí Ami bar Abá: Eliézer equivalía a todos ellos. Algunos dicen: es Eliézer, pues esa es la cuenta de su nombre.`,
          source: `Talmud, Nedarim 32a`,
        },
      },
      {
        p: `«Fue Eliézer solo», dice Bereshit Rabá en nombre de Bar Kapará (43:2), y Rashi lo sigue. ¿Y «los nacidos en su casa», en plural?, pregunta el Radak. Según Rabenu Bejaye, los trescientos dieciocho existieron: Avraham mandó regresar a los que tenían faltas y quedó solo con Eliézer. Ibn Ezra rechaza la cuenta como sentido llano:`,
      },
      {
        cita: {
          he: `וחשבון אותיות אליעזר דרך דרש כי אין הכתוב מדבר בגימטריא כי יכול הרוצה להוציא כל שם לטוב ולרע רק השם כמשמעו:`,
          es: `La cuenta de las letras de Eliézer es por vía de derash, porque la Escritura no habla en gematría: quien quiera puede llevar cualquier nombre hacia el bien o hacia el mal. El nombre es como suena.`,
          source: `Ibn Ezra a Génesis 14:14`,
        },
      },
      {
        p: `Para el Kli Yakar, fueron trescientos dieciocho hombres de verdad, porque cada uno debe hacer lo que esté a su alcance. Pero con ellos era imposible vencer. Avraham fue porque confiaba שֶׁאֱלֹהָיו יִהְיֶה בְּעֶזְרוֹ, «en que su Dios estaría en su ayuda», y el número señala ese nombre: Eliézer.`,
      },
      {
        p: `El Talmud tampoco deja el rescate fuera de examen. Unas líneas antes pregunta por qué fue castigado Avraham y sus hijos fueron esclavizados en Egipto doscientos diez años. Rabí Abahu, en nombre de Rabí Elazar, responde que obligó a estudiosos de la Torá a servirle, y cita «sacó a sus hombres adiestrados». Shmuel, que fue demasiado lejos con los atributos de Dios al preguntar «¿cómo sabré que la heredaré?» (15:8). Rabí Yojanán, que apartó a personas de entrar bajo las alas de la Presencia, y cita al rey de Sodoma tras el rescate: «dame las personas y quédate con los bienes» (14:21). Nadie dice en esas líneas que no debió ir por Lot. Y ninguna de esas respuestas explica el sufrimiento de un pueblo o de una persona de hoy.`,
      },

      { head: "El que se apartó de la mesa" },
      {
        p: `Los hermanos se sientan a comer. El Sforno dice que no vieron en lo ocurrido un tropiezo que les impidiera comer, como habría correspondido a justos como ellos. El rey Darío, en cambio, ayunó por Daniel en el foso (Daniel 6:19). Creían que Yosef los perseguía, añade. Eso pensaban ellos; no hace culpable a Yosef.`,
      },
      {
        p: `El Espíritu Santo, escribe Rashi, da testimonio de que Reuven habló solo para salvarlo y pensaba volver para sacarlo. No estuvo en la venta: le tocaba servir a su padre o, según otra explicación, estaba en su saco y su ayuno por haber alterado el lecho de su padre (37:22 y 37:29). Como los demás se sentaron a comer, añade el Etz Yosef, se apartó de ellos (a Bereshit Rabá 84:19). Volvió, dice el Radak, para ver si podía sacarlo sin que sus hermanos lo supieran y devolverlo a su padre.`,
      },
      {
        p: `Llegó tarde. Los Pirkei de Rabí Eliézer cuentan que, al saber de la venta y del juramento de silencio, también calló (capítulo 38). Según el Zóhar, no supo de la venta hasta que Yosef se dio a conocer (I, 185b). Quiso salvarlo, y no bastó.`,
      },
    ],
  },

  // ── 3. פרד״ס ────────────────────────────────────────────────────────────────
  pardes: {
    subbloques: [],
    bloques: [
      { head: "פְּשָׁט — Pshat · el sentido llano" },
      {
        p: `Yaakov se asienta en su tierra. Los hermanos se sientan a comer con Yosef en el pozo, y años después confesarán que vieron su angustia mientras les suplicaba, y no escucharon (42:21). Reuven vuelve, y Yosef ya no está en el pozo.`,
      },
      {
        p: `En Génesis 14, Avraham oye que Lot está cautivo, sale y lo hace volver. Uno vuelve y ya no encuentra a su hermano; otro sale y trae de vuelta al cautivo. Las mismas cuatro letras están en los dos finales, y por eso no pueden prometer uno. Después, Lot vuelve a aparecer en Sodoma (19:1), no con Avraham. Un rescate no obliga a nadie a convivir.`,
      },

      { head: "רֶמֶז — Remez · la alusión" },
      {
        p: `Bereshit Rabá pone en boca de Yaakov las palabras de Job: «No tuve paz», por Esav; «ni sosiego», por Laván; «ni descanso», por Diná; «y llegó la angustia», la de Yosef (84:3; Job 3:26). Rabenu Efraim encontró esas cuatro penas en «vayéshev», en las segundas letras de sus nombres: la ו de יוסף, Yosef; la י de דינה, Diná; la ש de עשו, Esav; y la ב de לבן, Laván. La traen también el Megalé Amukot y el Shelá. El Jidá da un paso más:`,
      },
      {
        cita: {
          he: `וישב. הוא אותיות שניות מתיבות יוסף דינה עשו לבן. רבינו אפרים בפירושו ז״ל ברמזיו כ״י. ויש לחקור מדוע נקט אותיות אלו. ואפשר דבאותיות אלו שהם רומזים לצרות רמוז בהם ההצלה כי הם אותיות ישוב כי לבסוף היה לו ישוב בהניח ה׳ לו מכל צרותיו וכיון דבסוף ימיו היה לו ישוב חשוב כאלו כל ימיו היו בישוב כמשז״ל. וירמוז עוד ויש״ב נוטריקון יסורין בתחילה ולבסוף שלוה:`,
          es: `«Vayéshev». Son las segundas letras de las palabras Yosef, Diná, Esav, Laván: [así lo escribe] Rabenu Efraim, de bendita memoria, entre las alusiones de su comentario manuscrito. Hay que preguntar por qué escogió estas letras. Quizá en estas letras, que aluden a las penas, está aludida la salvación, porque son las letras de yishuv, «asentamiento». Al final tuvo asentamiento, cuando el Eterno le dio descanso de todas sus penas. Y como lo tuvo al final de sus días, se considera como si todos sus días los hubiera vivido en asentamiento, como dijeron nuestros sabios. También puede aludir a esto: «vayéshev» es sigla de «sufrimientos al comienzo y, al final, paz».`,
          source: `Jidá, Jomat Anaj a Génesis 37:1`,
        },
      },
      {
        p: `El Jidá habla de la vida de Yaakov. Que en ella la paz llegara después de las penas no promete que toda historia termine así, ni dice que haya que sufrir para tener paz.`,
      },
      {
        p: `El Talmud oye un «¡ay!» al comienzo de otra palabra, וַיִּנָּפַשׁ, vayinafash, «y reposó» (Éxodo 31:17). Al salir el Shabat se va el alma adicional: וַי אָבְדָה נָפֶשׁ, vay avdá néfesh, «¡ay, se perdió el alma!» (Taanit 27b). Ese «ay» no lamenta haber descansado. Lamenta lo que se va cuando el descanso termina. Oír así el comienzo de «vayéshev», como un «ay» por lo que le quitaron a Yaakov y no por haberse asentado, es lectura de Jashmal.`,
      },
      {
        p: `וישב, «se asentó», suma 318: 6 + 10 + 300 + 2. אליעזר, «Eliézer», también: 1 + 30 + 10 + 70 + 7 + 200. Con las letras de «se asentó» se escribe además שָׁבוּי, shavúi, «cautivo» en el hebreo del Talmud. Las mismas letras suman siempre lo mismo. De la raíz de «cautivo» viene נִשְׁבָּה, nishbá, «fue llevado cautivo», que se dice de Lot (14:14). Dos versículos después de los trescientos dieciocho, las cuatro letras abren el versículo que cuenta su rescate (14:16). Juntar esas palabras con el 318 de Eliézer es lectura de Jashmal. La advertencia de Ibn Ezra sigue en pie: la cuenta no demuestra nada. Acompaña lo que los relatos ya dicen.`,
      },

      { head: "דְּרָשׁ — Drash · lo que se indaga" },
      {
        cita: {
          he: `אָמַר רַבִּי יוֹחָנָן: כׇּל מָקוֹם שֶׁנֶּאֱמַר ״וַיֵּשֶׁב״ אֵינוֹ אֶלָּא לְשׁוֹן צַעַר, שֶׁנֶּאֱמַר: ״וַיֵּשֶׁב יִשְׂרָאֵל בַּשִּׁטִּים וַיָּחֶל הָעָם לִזְנוֹת אֶל בְּנוֹת מוֹאָב״. ״וַיֵּשֶׁב יַעֲקֹב בְּאֶרֶץ מְגוּרֵי אָבִיו בְּאֶרֶץ כְּנָעַן״, ״וַיָּבֵא יוֹסֵף אֶת דִּבָּתָם רָעָה אֶל אֲבִיהֶם״. וְנֶאֱמַר: ״וַיֵּשֶׁב יִשְׂרָאֵל בְּאֶרֶץ גֹּשֶׁן״, ״וַיִּקְרְבוּ יְמֵי יִשְׂרָאֵל לָמוּת״. ״וַיֵּשֶׁב יְהוּדָה וְיִשְׂרָאֵל לָבֶטַח אִישׁ תַּחַת גַּפְנוֹ וְתַחַת תְּאֵנָתוֹ״, ״וַיָּקֶם ה׳ שָׂטָן לִשְׁלֹמֹה אֵת הֲדַד הָאֲדֹמִי מִזֶּרַע הַמֶּלֶךְ הוּא בֶּאֱדוֹם״.`,
          es: `Dijo Rabí Yojanán: dondequiera que dice «vayéshev», no es sino expresión de dolor. Pues está dicho: «Se asentó Israel en Shitim, y el pueblo comenzó a prostituirse con las hijas de Moav». «Se asentó Yaakov en la tierra donde su padre había vivido como forastero, en la tierra de Canaán», «y Yosef llevó a su padre malos informes sobre ellos». Y está dicho: «Se asentó Israel en la tierra de Goshen», «y se acercaron para Israel los días de morir». «Se asentaron seguros Yehudá e Israel, cada uno bajo su vid y bajo su higuera», «y el Eterno levantó contra Shlomó un adversario, Hadad el edomita, del linaje real de Edom».`,
          source: `Talmud, Sanhedrín 106a`,
        },
      },
      {
        p: `«Dolor» es aquí צַעַר, tzáar. En la historia de Yaakov, la prueba que trae el Talmud no es su deseo de descansar, sino los malos informes. La frase dice cómo suena esa palabra en la Escritura; no manda vivir esperando el golpe.`,
      },
      {
        p: `El Tanjuma alarga la lista (Vayeshev 1). Añade al pueblo que se sentó a comer y a beber junto al becerro de oro (Éxodo 32:6 y 32:28), y a los hermanos, que «se sentaron a comer pan» (37:25). Así reúne las dos veces que alguien se sienta en nuestro capítulo. Lectura de Jashmal: cuando se asienta Yaakov, el dolor le llega a él. Cuando se sientan sus hijos, el dolor es de otro, y ellos siguen comiendo. Sentarse no es el mal. El mal fue echar a Yosef al pozo y sentarse a comer sin escucharlo.`,
      },
      {
        p: `El Sefat Emet vuelve al dolor de «vayéshev» (Behar, año 5651). Recuerda el midrash: Yaakov quiso sentarse en paz, le saltó encima la angustia de Yosef, y el Satán acusa. El Sefat Emet añade: והיינו שעדיין לא הי' ניתקן א"י, «es decir, que la tierra de Israel aún no estaba reparada». Habla del descanso de la tierra, el de la shemitá, su año de reposo. No dice que a Yaakov, a Yosef o a usted les faltara algo para merecer paz. No sirve para explicar el dolor de nadie, y nadie tiene que esperar para ponerse a salvo.`,
      },
      {
        p: `El capítulo del midrash en que acusa el Satán empieza con un refugio:`,
      },
      {
        cita: {
          he: `בְּזַעֲקֵךְ יַצִּילֻךְ קִבּוּצַיִךְ, תָּנֵי כִּנּוּסוֹ וְכִנּוּס בָּנָיו הִצִּילוּ מִיַּד עֵשָׂו. וְאֶת כֻּלָּם יִשָּׂא רוּחַ יִקַּח הָבֶל, זֶה עֵשָׂו וְאַלּוּפָיו. וְהַחוֹסֶה בִי יִנְחַל אֶרֶץ, זֶה יַעֲקֹב, וַיֵּשֶׁב יַעֲקֹב.`,
          es: `«Cuando clames, que te salven los que has reunido» [Isaías 57:13]. Se enseñó: su reunión y la reunión de sus hijos lo salvaron de la mano de Esav. «A todos se los llevará el viento, los tomará un soplo»: son Esav y sus jefes. «Pero quien se refugia en Mí heredará la tierra»: es Yaakov. «Se asentó Yaakov».`,
          source: `Bereshit Rabá 84:1`,
        },
      },
      {
        p: `En Isaías, según Rashi, la primera frase desafía a quien confía en los ídolos. El midrash la convierte en refugio. Cuando Esav se marchó, cuentan los Pirkei de Rabí Eliézer, Yaakov se asentó בֶּטַח וְשַׁאֲנָן וְשָׁלֵו, bétaj ve-shaanán ve-shalev, «seguro, tranquilo y en paz» (capítulo 38). La tradición guarda las dos voces, la del dolor y la del refugio. El verbo de «que te salven» es el de «lo salvó» Reuven (37:21) y el de «me salvó» en el nombre de Eliézer (Éxodo 18:4). De su raíz viene la «salvación» que el Jidá oye entre las penas. Juntarlos es lectura de Jashmal.`,
      },
      {
        p: `Cuando Reuven «lo salvó», Dios le dice אַתָּה פָּתַחְתָּ תְּחִלָּה בְּהַצָּלַת נְפָשׁוֹת, «tú fuiste el primero en salvar vidas». Por eso las ciudades de refugio se apartan primero en su territorio (Bereshit Rabá 84:15; Deuteronomio 4:43). Cuando «volvió al pozo», Rabí Eliézer enseña que venía de su saco y su ayuno:`,
      },
      {
        cita: {
          he: `אָמַר לוֹ הַקָּדוֹשׁ בָּרוּךְ הוּא מֵעוֹלָם לֹא חָטָא אָדָם לְפָנַי וְעָשָׂה תְּשׁוּבָה, וְאַתָּה פָּתַחְתָּ בִּתְשׁוּבָה תְּחִלָּה, חַיֶּיךָ שֶׁבֶּן בִּנְךָ עוֹמֵד וּפוֹתֵחַ בִּתְשׁוּבָה תְּחִלָּה, וְאֵיזֶה זֶה הוֹשֵׁעַ, שֶׁנֶּאֱמַר: שׁוּבָה יִשְׂרָאֵל עַד ה' אֱלֹהֶיךָ`,
          es: `Le dijo el Santo, bendito sea: nunca un hombre había pecado ante Mí y hecho teshuvá, y tú fuiste el primero en abrir la teshuvá. ¡Por tu vida! Un descendiente tuyo se levantará y será el primero en abrirla. ¿Quién es? Hoshea, pues está dicho: «Vuelve, Israel, hasta el Eterno, tu Dios».`,
          source: `Bereshit Rabá 84:19`,
        },
      },
      {
        p: `«Teshuvá» significa «retorno», y es de la misma raíz que «volvió». La de Reuven no era por la venta, sino por el lecho de su padre. En «volvió», el Jidá encuentra las iniciales de שהיה יושב בשקו ותעניתו, «que estaba sentado en su saco y en su ayuno» (Penei David, Vayeshev 10).`,
      },
      {
        p: `Rabí Itzjak Meir de Gur hace el camino inverso y oye «volver» en «se asentó»: וישב יעקב מלשון תשובה שנתיישב עצמו במקומו, ««vayéshev Yaakov», expresión de teshuvá: que se asentó en su lugar» (Jidushei HaRim, Vayishlaj 5). En Yaakov, advierte, no alcanzamos a saber a qué se llama pecado. Su nieto, el Sefat Emet, oye también teshuvá en esa palabra cuando comenta el midrash del refugio (Vayeshev, año 5639). Volver y asentarse pueden ser lo mismo: llegar al propio lugar. Ese lugar no tiene que ser la casa de la que alguien necesitó irse.`,
      },
      {
        p: `Rabí Moshé Jaim Efraim de Sudilkov, nieto del Baal Shem Tov, lee «vayéshev Yaakov» כמו וישב אברם, kemó vayashev Avram, «como «vayashev Avram»» (Degel Majané Efraim, Vayeshev). Parece aludir a Génesis 15:11, donde Avram ahuyenta a las aves de presa con las mismas cuatro letras. Así, dice, apartó Yaakov las fuerzas de Esav. Y en Yosef, que pastorea con sus hermanos, ve a quien los une: de su abuelo recibió que «rebaño» significa unión (Séfer Baal Shem Tov, Vayeshev 1).`,
      },
      {
        p: `Rabí Kalonymus Kalman Shapira, el maestro de Piaseczno, vuelve a la frase que trae Rashi. El nivel de Yaakov, advierte, queda fuera de nuestro alcance. Y lee así la frase:`,
      },
      {
        cita: {
          he: `צדיקים מבקשים לישב וכו' אמר הקב"ה לא דיין לצדיקים מה שמתוקן להם לע"ל, באמת לא די וגם צריכים לשבת בשלוה בעוה"ז. אלא שמבקשים וכו', לפי גודל צדקתם נחשב זה להם לפגם מה שהם מבקשים, כי הם אינם צריכים לבקש זאת בעצמם.`,
          es: `Los justos quieren sentarse… Dijo el Santo, bendito sea: no les basta a los justos lo que está preparado para ellos en el futuro. De verdad no basta, y también necesitan sentarse en paz en este mundo. «Sino que quieren…»: por la grandeza de su justicia, el pedirlo se les cuenta como un defecto, porque ellos no necesitan pedirlo por sí mismos.`,
          source: `Derej HaMelej, Vayeshev`,
        },
      },
      {
        p: `El defecto, dice, está en que esos justos lo pidan. A la paz la llama necesidad.`,
      },
      {
        p: `Otros maestros jasídicos hablan del salto de la noche de Pésaj. Rabí Tzvi Elimélej de Dinov escribe: דילוג הוא לה', גדלות קודם קטנות בדרך נס, «el salto es del Eterno: la grandeza antes que la pequeñez, por medio de un milagro». Ocurre en las alturas; luego חוזר הענין לקדמותו מדריגה אחר מדריגה, עד חג השבועות, «el asunto vuelve a su estado anterior, escalón tras escalón, hasta la fiesta de Shavuot» (Agra DeKalá, Bo 35). Y el Sefat Emet escribe: ויו"ט הזה מסייע לכל איש ישראל להתמשך אחר הקב"ה שלא בהדרגה, «y esta fiesta [Pésaj] ayuda a cada persona de Israel a dejarse llevar tras el Santo, bendito sea, no gradualmente» (Pésaj, año 5663).`,
      },
      {
        etiqueta: "Lectura de Jashmal.",
        p: `El salto es un regalo; el camino se recorre paso a paso. Nadie tiene que completar unos pasos para merecer que lo rescaten. A quien está en peligro no se le piden pasos: primero, que se ponga a salvo.`,
      },

      { head: "סוֹד — Sod · el secreto" },
      {
        p: `Cuando llevan a Yosef a Egipto, el Zóhar dice quién va con él:`,
      },
      {
        cita: {
          he: `בְּכָל אֲתַר דְּצַדִּיקַיָא אָזְלֵי, שְׁכִינְתָּא אָזְלָא עִמְּהוֹן וְלָא שָׁבִיק לוֹן. יוֹסֵף אָזַל בְּגֵיא צַלְמָוֶת וְנָחֲתוּ לֵיהּ לְמִצְרַיִם, שְׁכִינְתָא הֲוַת עִמֵּיהּ. הֲדָא הוּא דִּכְתִיב, וַיְהִי יְיָ אֶת יוֹסֵף`,
          es: `En todo lugar adonde van los justos, la Presencia va con ellos y no los deja. Yosef fue por el valle de sombra de muerte, y lo bajaron a Egipto. La Presencia estaba con él, como está escrito: «Y el Eterno estaba con Yosef».`,
          source: `Zóhar I, 189a`,
        },
      },
      {
        p: `Unas líneas después, el Zóhar añade algo más duro. Otros son bendecidos gracias a los justos, y estos, como lee Baal HaSulam, no pueden salvarse por su propio mérito. El amo fue bendecido por Yosef, y Yosef no pudo librarse de él ni salir libre (Sulam, Vayeshev 208). Después vino la cárcel, hasta que Dios lo sacó. La compañía no le ahorró el dolor. Si usted hoy no siente compañía, esto no es un reproche.`,
      },
      {
        p: `El Zóhar vuelve también a la noche de los trescientos dieciocho, y dice que Avraham y Eliézer estaban solos. Baal HaSulam escribe la cuenta: כי אליעזר בגימטריא שי"ח, «porque Eliézer, en gematría, es 318» (Sulam, Vayerá 361). Rabí Itzjak objeta que, donde el peligro es frecuente, nadie debe apoyarse en un milagro. ¿Cómo salió Avraham tras los reyes? Rabí Yehudá responde:`,
      },
      {
        cita: {
          he: `כַּד אָזִיל אַבְרָהָם לְהַאי לָא אֲזַל לַאֲגָחָא קְרָבָא, וְלָא סָמַךְ עַל נִיסָא, אֶלָּא צַעֲרָא דְלוֹט אַפְקֵיהּ מִבֵּיתֵיהּ, וְנָטִיל מָמוֹנָא לְמִפְרַק לֵיהּ, וְאִי לָאו דִּימוּת בַּהֲדֵיהּ גּוֹ שִׁבְיָהּ. כֵּיוָן דְּנָפַק חָמָא שְׁכִינְתָּא דְּנָהֲרָא קַמֵּיהּ וְכַמָּה חֵילִין סָחֳרָנֵיהּ, בְּהַהִיא שַׁעֲתָא רָדַף בַּתְרַיְיהוּ, וְקוּדְשָׁא בְּרִיךְ הוּא קָטִיל לוֹן`,
          es: `Cuando Avraham fue a esto, no fue a hacer la guerra ni se apoyó en un milagro, sino que el dolor de Lot lo sacó de su casa. Tomó dinero para rescatarlo y, si no podía, moriría con él en el cautiverio. Al salir, vio a la Presencia que brillaba delante de él, y muchas huestes a su alrededor. En ese momento los persiguió, y el Santo, bendito sea, los mató.`,
          source: `Zóhar I, 112b`,
        },
      },
      {
        p: `Estar dispuesto a morir con Lot es cosa de Avraham, no una medida para nosotros. La norma que recuerda Rabí Itzjak nos deja un cuidado: para ayudar no hace falta ponerse en peligro. A veces la mejor ayuda es llamar a quien sí puede llegar.`,
      },
      {
        etiqueta: "Lectura de Jashmal.",
        p: `Rabí Yojanán oye en «se asentó» צַעַר, tzáar, «dolor». El Zóhar usa esa palabra en arameo para decir qué sacó a Avraham de su casa: צַעֲרָא דְלוֹט, tzaará de-Lot, «el dolor de Lot». Ahí nadie le reprocha a Avraham que estuviera en su casa. Estaba en ella cuando oyó. Las letras que dicen que uno se asentó pueden decir también que volvió por otro. Querer la paz de la casa no era el mal, y un pozo con un hermano dentro pedía que alguien se levantara. Esas letras suman lo mismo que «mi Dios es ayuda» en el versículo del rescate de Lot, y también cuando Reuven llega y Yosef ya no está. La ayuda no siempre llega a tiempo, y la cuenta no promete que llegue. Aun así, su nombre puede oírse en un hombre que vuelve.`,
      },
      {
        p: `La tierra completa esta lectura nuestra. En el Zóhar, el fruto llega por el llamado «justo» (I, 180a), y la tierra reúne las veintidós letras (I, 30a); ninguno de esos dos pasajes une a Yosef con ellas. Asentarse le da un lugar a lo recibido; volver y levantarse por otro pueden ser su fruto. Para eso no hizo falta vender a nadie, y quien hoy solo puede descansar no vale menos.`,
      },
      {
        etiqueta: "El otro Eliézer",
        p: `«Mi Dios es ayuda» es también el nombre de otro Eliézer: no el servidor de Avraham, sino el segundo hijo de Moshé (Éxodo 18:4). De camino a Egipto, en una posada, alguien de la familia corre peligro de muerte hasta que Tzipora, la esposa de Moshé, circuncida a su hijo. La Torá dice, con palabras muy duras, que ese peligro vino del Eterno, pero no aclara quién lo corría, y los maestros discrepan (4:24-26). Rashi llama Eliézer a ese hijo; Targum Yonatán, Guershom; y Nedarim 31b-32a no lo nombra. Unir a este Eliézer con el 318 es lectura de Jashmal.`,
      },
      {
        p: `En el Zóhar, alguien cuenta que Dios le dijo a Moshé:`,
      },
      {
        cita: {
          he: `וְכִי אַתְּ אָזִיל לְאַפָּקָא יַת יִשְׂרָאֵל מִמִּצְרָיִם וּלְאַכְנְעָא מַלְכָּא רַב וְשַׁלִּיטָא, וְאַתְּ אַנְשְׁיֵית מִנָךְ קְיָימָא`,
          es: `¿Tú vas a sacar a Israel de Egipto y a someter a un rey grande y poderoso, y has olvidado el pacto?`,
          source: `Zóhar I, 93b`,
        },
      },
      {
        p: `El pacto es ahí la circuncisión de su hijo. Enseguida, otro habla de Yosef, que dice a sus hermanos: דָּא גָרְמַת לִי מַלְכוּ דָא בְּגִין דְּנָטְרִית לָהּ, «esto me dio este reino, porque lo guardé [el pacto]». Habla del pacto, no de lo que sufrió. Ver en las dos escenas que lo cercano también es parte de la misión es lectura de Jashmal.`,
      },
      {
        p: `Esta lectura no culpa a Moshé ni a su familia. En Nedarim, una opinión rechaza que él descuidara la circuncisión: sopesaba el riesgo de viajar justo después y el mandato de ir. Aquel peligro, dice, tuvo otra causa: ocuparse primero de la posada. Otros maestros no están de acuerdo. Aquí la milá, la circuncisión, es parte de la historia de Moshé e Israel; no se la exigimos a los lectores. Que Yosef guardara el pacto no sirve para juzgar a quien sufrió un abuso. Nada de esto explica una enfermedad ni una desgracia de hoy. Nadie tiene que vivir con miedo por lo que dejó para después.`,
      },
    ],
  },

  // ── 4. הִתְבּוֹנְנוּת ──────────────────────────────────────────────────────────
  hitbonenut: {
    intro: "Deje ahora los libros. Siéntese y descanse un momento. No tiene que ganárselo.",
    parrafos: [],
    bloques: [
      {
        p: `¿Qué me enseña esta historia? Las palabras duras hablaban de Yaakov. En la vida de usted, querer paz y recibir un golpe pueden coincidir sin que lo uno haya causado lo otro. Si alguna vez se culpó por haber bajado la guardia, mire esa culpa despacio. Puede que no le pertenezca.`,
      },
      {
        p: `¿Qué patrones veo? En el capítulo, unos comen y otro vuelve. Piense en un momento en que alguien se levantó por usted, aunque no lograra cambiarlo todo. Si no encuentra ninguno, eso no dice nada de lo que usted vale.`,
      },
      {
        p: `¿Qué tiene que ver con mi alma? Tal vez usted volvió una vez y ya era tarde. Este relato no afirma que usted habría podido evitarlo, ni lo carga con lo que hicieron otros. Tal vez usted estuvo en el pozo y nadie llegó a tiempo. Su vida valía lo mismo antes de que alguien mirara. Y tal vez hoy solo esté cansado. Descansar ya es una respuesta.`,
      },
      {
        p: `¿Y qué tiene que ver con la creación? Cuatro letras sin vocales esperan a que alguien las lea. Así llega mucho de lo que vemos: una puerta cerrada puede ser descanso o encierro. Antes de decidir qué dice, escuche un poco más.`,
      },
    ],
  },

  // ── 5. מַעֲשֶׂה ───────────────────────────────────────────────────────────────
  maase: {
    intro: "",
    etiqueta: "Descanse hoy diez minutos sin justificarse y, si le quedan fuerzas, termine una ayuda pequeña.",
    texto: "",
    bloques: [
      {
        p: `Siéntese en un lugar seguro; esos diez minutos no tienen que servir para nada más. Después, si puede, escoja algo que alivie el día de alguien y termínelo hoy: lavar los platos, dejar lista una comida o recoger un lugar que otros usan. No hace falta llamar, escribir ni ver a nadie. Si esa ayuda pudiera acercarlo a quien le hizo daño o a quien le ha pedido distancia, escoja otra. Si hoy no puede con nada más, los diez minutos bastan.`,
      },
      {
        p: `Si quien necesita ayuda es usted, descansar no sustituye la ayuda que le hace falta. Si hay miedo, amenazas o violencia, lo primero es ponerse a salvo y hablar, por un medio seguro, con alguien de confianza o con un servicio de ayuda de su país. Si el peligro es inmediato, llame a emergencias cuando pueda hacerlo sin más riesgo. Y si quien está en peligro es otro, no se exponga para rescatarlo: avise a quien pueda llegar.`,
      },
      {
        p: `La midá de esta semana, la cualidad que se trabaja, es la atención. Una vez al día, al sentarse, pregúntese si hay algo cercano que no está oyendo y que de verdad puede atender. «Hoy no puedo con más» también es una respuesta honesta.`,
      },
    ],
  },

  // ── 6. חֲתִימָה — el sello ────────────────────────────────────────────────────
  jatima: {
    items: [
      {
        etiqueta: "La idea principal.",
        texto: `Las cuatro letras de «se asentó» dicen también «volvió», de Reuven, y «hizo volver», de Avraham. Rabí Yojanán oye en «vayéshev» dolor, y Bereshit Rabá 84:1, refugio. Rabenu Efraim encuentra en sus letras cuatro penas, y el Jidá, la salvación.`,
      },
      {
        etiqueta: "El insight clave.",
        texto: `Para esta lectura, querer paz no es una falta. En Rashi habla Dios; en Bereshit Rabá 84:3 acusa el Satán, y la enseñanza comenta la protesta de Job por los inocentes. El maestro de Piaseczno dice que los justos también necesitan paz en este mundo. El mal fue echar a Yosef al pozo y sentarse a comer sin escucharlo.`,
      },
      {
        etiqueta: "El insight espiritual.",
        texto: `El Zóhar dice que el dolor de Lot sacó a Avraham de su casa, y que la Presencia estaba con Yosef en Egipto. Unir las tres lecturas de la palabra con el 318 de Eliézer, «mi Dios es ayuda», es lectura de Jashmal. Esa cuenta no promete el final: Lot fue rescatado, y Reuven ya no encontró a Yosef. Para esta lectura, el salto es un regalo; el camino se recorre paso a paso. Nadie tiene que completar unos pasos para merecer que lo rescaten.`,
      },
      {
        etiqueta: "La aplicación práctica.",
        texto: `Descanse sin justificarse. Si le quedan fuerzas, termine una ayuda pequeña y segura, sin obligarse a ningún contacto. Si está en peligro, póngase primero a salvo. Descansar y levantarse por otro caben en la misma palabra.`,
      },
    ],
  },

  // ── Umbral הֶמְשֵׁךְ ─────────────────────────────────────────────────────────
  hemshej: [
    "¿Qué fue de la palabra que Yaakov le pidió a Yosef? → {{study:palabra-22-canales|La palabra que pasó por 22 canales para ser realizada}}",
    "¿Qué había entre Yaakov y Esav antes de esta parashá? → {{study:porcion-de-esav|El hermano que tomó ocho veces}}",
    "¿Y cuando uno pide ayuda y no siente respuesta? → {{study:hester-panim|El ocultamiento del rostro}}",
    "¿Qué repara la teshuvá, y qué queda pendiente con otra persona? → {{study:yom-kipur|Yom Kipur — el día que ya perdona}}",
  ],

  ctaRef: "Genesis 37:1",
};
