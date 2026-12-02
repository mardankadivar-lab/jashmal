import type { EstudioData } from "@/components/misterio/EstudioMisterio";

// ════════════════════════════════════════════════════════════════════════════
//  ESTUDIO — וַיֵּשֶׁב · La palabra que pasó por 22 canales para ser realizada
//  Serie «Parashá» · Vayeshev (Gn 37:1–40:23) · Shabat 5 dic 2026.
//
//  Texto literal del original aprobado, repartido en los bloques de la
//  plantilla. Los cambios se hacen primero en el original.
//
//  מִלִּים חוֹזְרוֹת: ocho filas fijas. No recalcularlas, no completarlas y no
//  conectarlas a lib/study/palabrasRepetidas.ts. El significado y la cuenta
//  comparten el campo `veces`, porque `conteos` no tiene columna de glosa.
//
//  Las salvedades van en el párrafo o en la fuente de la cita que acompañan:
//  no pasarlas a notas ni a desplegables.
//
//  מַעֲשֶׂה: `intro` y `texto` van vacíos porque el original no trae esas frases.
//
//  Solo español: los campos …Fa del hero repiten el español como respaldo; en
//  el catálogo van vacíos para que tri() marque la traducción pendiente.
// ════════════════════════════════════════════════════════════════════════════

const TITULO = "La palabra que pasó por 22 canales para ser realizada";
const SERIE =
  "Estudio para la serie «Parashá» de Jashmal · parashat Vayeshev (Génesis 37:1–40:23)";
const GANCHO =
  "Yaakov le pidió a su hijo Yosef una sola cosa: «tráeme de vuelta palabra». La palabra tardó veintidós años en volver, y en hebreo hay veintidós letras para decirla. Esta es la historia de lo que la retuvo y de lo que la dejó pasar.";

export const data: EstudioData = {
  slug: "palabra-22-canales",

  hero: {
    serielabel: SERIE,
    serielabelFa: SERIE,
    he: "וַיֵּשֶׁב",
    titulo: TITULO,
    tituloFa: TITULO,
    ganchoEs: GANCHO,
    ganchoFa: GANCHO,
    numero: {
      valor: "22",
      rom: "Yosef, veintidós años y veintidós letras · Una lectura de Jashmal",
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
      p: `Casi todo el mundo guarda una palabra que todavía no llega. Un sueño de los diecisiete años que la vida no ha confirmado ni desmentido. Una promesa que alguien hizo y sigue pendiente. Un saludo que se cortó un día entre dos hermanos y que ninguno ha vuelto a decir. Y uno acaba preguntándose, casi siempre de noche: ¿dónde está una palabra mientras no se cumple?`,
    },
    {
      p: `La Torá responde con una de sus historias más largas. Yosef sueña a los diecisiete años, y cuando el sueño termina de cumplirse tiene treinta y nueve. En medio hay veintidós años. Veintidós son también las letras del alfabeto hebreo, las letras con las que, según la tradición, fue creado el mundo.`,
    },
    {
      p: `Un maestro de Safed escribió que la Presencia fue a Egipto veintidós años antes del exilio, con la fuerza de las veintidós letras de la Torá, y que gobernó allí esos años por medio de Yosef. Que las veintidós letras sean veintidós canales por los que baja al mundo lo que viene de lo alto lo escribió un maestro de Cracovia. Que las letras son canales que pueden dañarse, y que entonces lo que baja se demora, lo enseñó un maestro jasídico. Juntar las tres cosas con los años del sueño, y decir que la palabra pasó por veintidós canales, es lectura de Jashmal. También lo es su límite, que conviene poner en la puerta: la palabra no necesitó el pozo. El Zóhar habla de esos años como de una demora. Yosef llegará a ver en su historia un propósito de Dios, y aun así seguirá llamando mal a lo que le hicieron. Nada de lo que sigue convierte el daño en un requisito.`,
    },
  ],

  // ── מִלִּים חוֹזְרוֹת — antes de la traducción ────────────────────────────────
  antesTargum: [
    {
      he: "מִלִּים חוֹזְרוֹת",
      title: "Las palabras que se repiten",
      bloques: [
        {
          p: `Génesis 37, el capítulo que abre la parashá, tiene 494 palabras hebreas. Leído entero, de la primera línea a la última, estas son algunas de las que más vuelven:`,
        },
        {
          conteos: [
            {
              titulo: "En hebreo · Qué significa · Veces en el capítulo 37",
              palabras: [
                { he: "אֶחָיו", veces: "«sus hermanos», con las demás formas de hermano · 21" },
                { he: "וַיֹּאמֶר", veces: "«y dijo», con las demás formas de decir · 20" },
                { he: "יוֹסֵף", veces: "Yosef · 14" },
                { he: "אָבִיו", veces: "«su padre», con las demás formas de padre · 11" },
                { he: "בָּא", veces: "«vino», con las demás formas de venir y traer · 10" },
                { he: "חֲלוֹם", veces: "«sueño» · 8" },
                { he: "כְּתֹנֶת", veces: "«túnica» · 8" },
                { he: "הַבּוֹר", veces: "«el pozo» · 7" },
              ],
            },
          ],
        },
        {
          p: `Es el capítulo de Yosef, y la palabra que más insiste no es su nombre. Es «hermano»: veintiuna veces, contra catorce. Justo detrás va «decir», con veinte. El capítulo está hecho de hermanos y de dichos, y la pregunta que deja abierta es qué hacen unos hermanos con lo que se dicen.`,
        },
        {
          p: `En medio de tanto decir, el nombre דָּבָר, davar, «palabra», aparece solo tres veces en todo el capítulo: las palabras de Yosef que sus hermanos no soportan (37:8), lo que el padre guarda (37:11) y lo que el padre pide de vuelta (37:14). Esas tres veces son el hilo de este estudio.`,
        },
        {
          p: `Los once primeros versículos, que son el tramo de los sueños, tienen además su propia insistencia. «Odiar» suena tres veces (37:4, 37:5 y 37:8) y «envidiar» una sola (37:11). El odio estaba escrito antes del primer sueño. Después del segundo, el texto ya no dice odio: dice envidia.`,
        },
      ],
    },
  ],

  // ── 1. תַּרְגּוּם ─────────────────────────────────────────────────────────────
  targum: {
    citas: [
      {
        he: "וַיִּרְא֣וּ אֶחָ֗יו כִּֽי־אֹת֞וֹ אָהַ֤ב אֲבִיהֶם֙ מִכָּל־אֶחָ֔יו וַֽיִּשְׂנְא֖וּ אֹת֑וֹ וְלֹ֥א יָכְל֖וּ דַּבְּר֥וֹ לְשָׁלֹֽם׃ וַיַּחֲלֹ֤ם יוֹסֵף֙ חֲל֔וֹם וַיַּגֵּ֖ד לְאֶחָ֑יו וַיּוֹסִ֥פוּ ע֖וֹד שְׂנֹ֥א אֹתֽוֹ׃",
        es: `Vieron sus hermanos que a él lo amaba su padre más que a todos sus hermanos, y lo odiaron, y no podían hablarle en paz. Soñó Yosef un sueño y se lo contó a sus hermanos, y añadieron más odio hacia él.`,
        source: "Génesis 37:4-5",
      },
      {
        he: "וַיֹּ֖אמֶר אֲלֵיהֶ֑ם שִׁמְעוּ־נָ֕א הַחֲל֥וֹם הַזֶּ֖ה אֲשֶׁ֥ר חָלָֽמְתִּי׃ וְ֠הִנֵּה אֲנַ֜חְנוּ מְאַלְּמִ֤ים אֲלֻמִּים֙ בְּת֣וֹךְ הַשָּׂדֶ֔ה וְהִנֵּ֛ה קָ֥מָה אֲלֻמָּתִ֖י וְגַם־נִצָּ֑בָה וְהִנֵּ֤ה תְסֻבֶּ֨ינָה֙ אֲלֻמֹּ֣תֵיכֶ֔ם וַתִּֽשְׁתַּחֲוֶ֖יןָ לַאֲלֻמָּתִֽי׃ וַיֹּ֤אמְרוּ לוֹ֙ אֶחָ֔יו הֲמָלֹ֤ךְ תִּמְלֹךְ֙ עָלֵ֔ינוּ אִם־מָשׁ֥וֹל תִּמְשֹׁ֖ל בָּ֑נוּ וַיּוֹסִ֤פוּ עוֹד֙ שְׂנֹ֣א אֹת֔וֹ עַל־חֲלֹמֹתָ֖יו וְעַל־דְּבָרָֽיו׃",
        es: `Les dijo: «Escuchen, por favor, este sueño que soñé. Estábamos atando gavillas en medio del campo, y mi gavilla se levantó y se quedó en pie, y las gavillas de ustedes la rodeaban y se postraban ante mi gavilla». Le dijeron sus hermanos: «¿Acaso vas a reinar sobre nosotros? ¿Acaso vas a gobernarnos?». Y añadieron más odio hacia él, por sus sueños y por sus palabras.`,
        source: "Génesis 37:6-8",
      },
      {
        he: "וַיַּחֲלֹ֥ם עוֹד֙ חֲל֣וֹם אַחֵ֔ר וַיְסַפֵּ֥ר אֹת֖וֹ לְאֶחָ֑יו וַיֹּ֗אמֶר הִנֵּ֨ה חָלַ֤מְתִּֽי חֲלוֹם֙ ע֔וֹד וְהִנֵּ֧ה הַשֶּׁ֣מֶשׁ וְהַיָּרֵ֗חַ וְאַחַ֤ד עָשָׂר֙ כּֽוֹכָבִ֔ים מִֽשְׁתַּחֲוִ֖ים לִֽי׃ וַיְסַפֵּ֣ר אֶל־אָבִיו֮ וְאֶל־אֶחָיו֒ וַיִּגְעַר־בּ֣וֹ אָבִ֔יו וַיֹּ֣אמֶר ל֔וֹ מָ֛ה הַחֲל֥וֹם הַזֶּ֖ה אֲשֶׁ֣ר חָלָ֑מְתָּ הֲב֣וֹא נָב֗וֹא אֲנִי֙ וְאִמְּךָ֣ וְאַחֶ֔יךָ לְהִשְׁתַּחֲוֺ֥ת לְךָ֖ אָֽרְצָה׃ וַיְקַנְאוּ־ב֖וֹ אֶחָ֑יו וְאָבִ֖יו שָׁמַ֥ר אֶת־הַדָּבָֽר׃",
        es: `Soñó otro sueño más y se lo relató a sus hermanos. Dijo: «He soñado un sueño más: el sol, la luna y once estrellas se postraban ante mí». Se lo relató a su padre y a sus hermanos, y su padre lo reprendió y le dijo: «¿Qué sueño es este que soñaste? ¿Acaso vendremos yo, tu madre y tus hermanos a postrarnos en tierra ante ti?». Sus hermanos le tuvieron envidia, y su padre guardó el asunto.`,
        source: "Génesis 37:9-11",
      },
      {
        he: "וַיֹּ֣אמֶר ל֗וֹ לֶךְ־נָ֨א רְאֵ֜ה אֶת־שְׁל֤וֹם אַחֶ֨יךָ֙ וְאֶת־שְׁל֣וֹם הַצֹּ֔אן וַהֲשִׁבֵ֖נִי דָּבָ֑ר וַיִּשְׁלָחֵ֨הוּ֙ מֵעֵ֣מֶק חֶבְר֔וֹן וַיָּבֹ֖א שְׁכֶֽמָה׃",
        es: `Le dijo: «Ve, por favor, mira la paz de tus hermanos y la paz del rebaño, y tráeme de vuelta palabra». Lo envió desde el valle de Jevrón, y llegó a Shejem.`,
        source: "Génesis 37:14",
      },
      {
        he: "וַיֹּ֕אמֶר אֶת־אַחַ֖י אָנֹכִ֣י מְבַקֵּ֑שׁ הַגִּֽידָה־נָּ֣א לִ֔י אֵיפֹ֖ה הֵ֥ם רֹעִֽים׃",
        es: `Él dijo: «A mis hermanos busco. Dime, por favor, dónde están pastoreando».`,
        source: "Génesis 37:16",
      },
    ],
    parrafos: [
      `La palabra שָׁלוֹם, shalom, es «paz», y es también «bienestar»: lo que uno pregunta cuando quiere saber cómo está el otro. Los hermanos no pueden hablarle a Yosef לְשָׁלֹם, le-shalom, «en paz». Diez versículos después, el padre lo manda a mirar שְׁלוֹם אַחֶיךָ, shelom ajeja, «la paz de tus hermanos». Lo envían a preguntar por lo mismo que a él le niegan, y él va. Un desconocido lo encuentra perdido en el campo y quiere saber qué busca. Yosef responde אֶת־אַחַי אָנֹכִי מְבַקֵּשׁ, et ajai anojí mevakesh, «a mis hermanos busco», y pregunta dónde pastorean. Después de ese versículo, el capítulo no vuelve a recoger una sola palabra suya.`,
      `La otra palabra es דָּבָר, davar, que significa «palabra» y significa «asunto». En 37:11 el sentido llano es el segundo: el padre guardó el asunto. En hebreo lo que se dice y lo que ocurre pueden llamarse igual, y este estudio transcurre en la distancia que a veces los separa.`,
    ],
  },

  // ── 2. מְפָרְשִׁים ────────────────────────────────────────────────────────────
  mefarshim: {
    parrafos: [],
    bloques: [
      { head: "La palabra que no cabía en la boca" },
      {
        p: `Los hermanos לֹא יָכְלוּ דַּבְּרוֹ לְשָׁלֹם, lo yajlú dabró le-shalom, «no podían hablarle en paz». El midrash encuentra algo que respetar hasta en esa vergüenza. Cuando Avshalom odiaba a Amnón, lo que tenía en el corazón se lo quedaba en el corazón. Los hijos de Yaakov, en cambio, lo que tenían en el corazón lo tenían en la boca (Bereshit Rabá 84:9). Rashi lo resume: no decían una cosa con la boca y otra con el corazón. Por lo menos no fingían. Ibn Ezra, más seco, señala hasta dónde llegaba el corte: ni siquiera el saludo.`,
      },
      {
        p: `Don Itzjak Abarbanel propone leer la frase desde el otro lado: lo que no podían soportar era la palabra de él. Yosef se adelantaba siempre a saludarlos, y ellos no podían oír su saludo ni devolvérselo. El Malbim entiende el versículo de la misma manera y explica por qué la amabilidad lo empeoraba todo. Un odio corriente se enfría cuando el otro habla con suavidad. Pero quien está convencido de que le tienden una trampa oye cada palabra amable como parte de la trampa. A esas alturas no hacía falta que Yosef dijera nada malo. El paso estaba cerrado del lado de quien escuchaba.`,
      },
      {
        p: `Los maestros tampoco dejan fuera al padre. «En esto se equivocó Yaakov», escribe el Sforno: «en distinguir a un hijo entre los hijos, de modo que sus hermanos conocieran el amor que había en su corazón». El midrash ya lo había convertido en norma para cualquier casa: no hay que hacer diferencias entre los hijos (Bereshit Rabá 84:8). Aquel silencio no empezó con un sueño.`,
      },

      { head: "Las bocas que interpretaron el sueño" },
      {
        p: `¿Por qué contarle un sueño así a quien ya te odia? El Or HaJaim sugiere que Yosef lo hizo para acercarlos. Los sueños se le cuentan a quien te quiere, para que los interprete bien. Al confiarles el suyo, les decía que su corazón estaba entero con ellos. «Pero como el odio y la envidia se habían adelantado», escribe, «se cerraron en su corazón las puertas del amor». También el Malbim piensa que Yosef los tenía por amigos y esperaba de ellos una interpretación buena.`,
      },
      {
        p: `Los dos se apoyan en una frase del Talmud: כׇּל הַחֲלוֹמוֹת הוֹלְכִים אַחַר הַפֶּה, kol ha-jalomot holjim ajar ha-pe, «todos los sueños van detrás de la boca» (Berajot 55b), es decir, detrás de lo que se dice de ellos. Rava le pone un límite enseguida: siempre que la interpretación se parezca al sueño. La boca no puede sacar del sueño cualquier cosa, pero inclina lo que ya estaba en él.`,
      },
      {
        p: `Otros maestros son menos indulgentes con el muchacho. Según el Ramban, los hermanos lo odiaron por los sueños y también por contarlos como quien se jacta. Rashi entiende que «sus palabras» eran los malos informes que llevaba a su padre. El Kli Yakar nota algo más triste. El primer «añadieron más odio» (37:5) aparece cuando Yosef todavía no les había contado el contenido del sueño: bastó con que les dirigiera la palabra. Lo odiaron עַל דְּבָרָיו, al devarav, «por sus palabras», porque quería hablar con ellos cuando ellos no querían hablar con él. Un muchacho de diecisiete años puede hablar con poco tacto, y el texto no lo esconde. Nada de eso lo hace responsable de lo que le hicieron después.`,
      },
      {
        p: `Hay además un silencio que se pasa por alto. Al primer sueño, los hermanos responden con dos preguntas airadas. Al segundo no responden nada. Tal vez no lo entendieron, escribe Abarbanel, o tal vez recordaron que los sueños van detrás de la boca y se arrepintieron de haber interpretado ellos mismos el primero. Uno de los maestros del midrash había dicho que, por haberle contestado con una expresión doble, de Yosef saldrían reyes (Bereshit Rabá 84:10). Abarbanel explica también el cambio de verbo. Al ver que el sueño se repetía, los hermanos empezaron a temer que viniera de Dios, y el odio dejó su lugar a la envidia.`,
      },

      { head: "El padre que lo puso por escrito" },
      {
        p: `Yaakov ha reprendido a su hijo en voz alta, y el versículo termina diciendo otra cosa de él: וְאָבִיו שָׁמַר אֶת־הַדָּבָר, ve-aviv shamar et ha-davar, «y su padre guardó el asunto». Esperaba y aguardaba cuándo llegaría, explica Rashi. Lo guardó en el corazón, dice Ibn Ezra. El Sforno añade que deseaba verlo cumplido. El midrash cuenta que no lo dejó solo en la memoria:`,
      },
      {
        cita: {
          he: "אָמַר רַבִּי לֵוִי נָטַל קוּלְמוּס וְכָתַב בְּאֵיזֶה יוֹם וּבְאֵיזֶה שָׁעָה בְּאֵיזֶה מָקוֹם. אָמַר רַבִּי חִיָּא רַבָּה וְאָבִיו שָׁמַר אֶת הַדָּבָר, וְרוּחַ הַקֹּדֶשׁ אוֹמֶרֶת שְׁמֹר אֶת הַדְּבָרִים שֶׁעֲתִידִין הַדְּבָרִים לִגַּע.",
          es: `Dijo Rabí Leví: tomó una pluma y escribió en qué día, a qué hora y en qué lugar. Dijo Rabí Jiyá el Grande: «y su padre guardó el asunto», y el Espíritu Santo dice: guarda las palabras, que las palabras han de llegar.`,
          source: "Bereshit Rabá 84:12. En hebreo, «palabras» y «asuntos» son aquí el mismo término.",
        },
      },
      {
        p: `Lo primero que le ocurrió a aquella palabra fue quedar escrita en letras. Y el Talmud transmite la enseñanza de los veintidós años con el mismo nombre que cuenta esta escena: Rabí Leví.`,
      },

      { head: "«Tráeme de vuelta palabra»" },
      {
        p: `El padre envía entonces a Yosef a Shejem. Le pide que mire la paz de sus hermanos, y le pide algo más: וַהֲשִׁבֵנִי דָּבָר, va-hashivéni davar, «tráeme de vuelta palabra». El Rashbam explica con esas dos palabras hebreas la terquedad de Yosef. No encontró a sus hermanos en Shejem y sabía que lo envidiaban, pero siguió buscándolos hasta dar con ellos, porque su padre le había dicho «tráeme de vuelta palabra».`,
      },
      {
        p: `Lo que volvió fue otra cosa. El midrash pone una frase junto a la otra y no comenta nada: «"Y tráeme de vuelta palabra": ellos dijeron "despedazado ha sido Yosef"» (Tanjuma, edición Buber, Vayeshev 13). El padre pidió palabra y recibió una túnica empapada en sangre de cabrito.`,
      },
      {
        p: `Pero en una nota de una sola línea, el Kitzur Baal HaTurim oye en el mismo encargo lo contrario: נצנצה בו רוח הקודש שסופו לחזור אליו, nitznetzá bo rúaj ha-kódesh she-sofó lajazor elav, «brilló en él el Espíritu Santo: que al final volvería a él». En la frase con que lo despidió iba ya escondido el regreso.`,
      },

      { head: "Veintidós años y dos preguntas distintas" },
      {
        cita: {
          he: "אָמַר רַבִּי לֵוִי: לְעוֹלָם יְצַפֶּה אָדָם לַחֲלוֹם טוֹב עַד עֶשְׂרִים וּשְׁתַּיִם שָׁנָה. מְנָלַן? — מִיּוֹסֵף, דִּכְתִיב: ״אֵלֶּה תֹּלְדוֹת יַעֲקֹב יוֹסֵף בֶּן שְׁבַע עֶשְׂרֵה שָׁנָה וְגוֹ׳״, וּכְתִיב: ״וְיוֹסֵף בֶּן שְׁלֹשִׁים שָׁנָה בְּעׇמְדוֹ לִפְנֵי פַּרְעֹה וְגוֹ׳״. מִן שַׁבְסְרֵי עַד תְּלָתִין כַּמָּה הָוֵי? — תְּלָת סְרֵי, וְשַׁב דְּשִׂבְעָא וְתַרְתֵּי דְּכַפְנָא — הָא עֶשְׂרִים וּשְׁתַּיִם.",
          es: `Dijo Rabí Leví: que una persona espere siempre un sueño bueno hasta veintidós años. ¿De dónde lo sabemos? De Yosef, pues está escrito: «Estas son las generaciones de Yaakov: Yosef, de diecisiete años…», y está escrito: «Y Yosef tenía treinta años cuando se presentó ante el faraón…». De diecisiete a treinta, ¿cuántos son? Trece. Más siete de abundancia y dos de hambre, son veintidós.`,
          source: "Talmud, Berajot 55b",
        },
      },
      {
        p: `Rashi indica dónde termina la cuenta: aquellas postraciones no se cumplieron hasta que Yaakov bajó a Egipto, cuando el hambre llevaba ya dos años (Génesis 45:6).`,
      },
      {
        p: `En otro lugar, el Talmud vuelve a contar veintidós años en la vida de Yosef, y los dos pasajes se confunden con facilidad. Meguilá 17a, seguida por Rashi en Génesis 37:34, quiere saber cuánto tiempo estuvo el hijo separado de su padre, y compara esa ausencia con otra, la de Yaakov. En la vida de Yosef los años son los mismos; la pregunta es otra. Berajot mide cuánto puede tardar un sueño. Meguilá mide la ausencia entre un padre y un hijo.`,
      },
      {
        p: `¿Por qué tardó tanto? Cuando el faraón sueña dos veces, Yosef le explica que la repetición significa que Dios se apresura a cumplirlo (Génesis 41:32). Pero también los sueños de Yosef se habían repetido. El Jizkuni responde que el faraón tuvo los suyos en una sola noche, y Yosef en noches distintas. El Maharshá une las dos cuentas del Talmud y relaciona la demora del sueño con los veintidós años que se le cuentan a Yaakov lejos de su padre. El Zóhar dará una tercera respuesta, y en ella se apoya este estudio.`,
      },

      { head: "Dos ausencias: la de Yaakov y la de Yosef" },
      {
        p: `Con Laván, Yaakov estuvo veinte años (31:38 y 31:41). ¿De dónde salen los veintidós? El Talmud pregunta lo mismo:`,
      },
      {
        cita: {
          he: "נִמְצָא יוֹסֵף שֶׁפֵּירַשׁ מֵאָבִיו עֶשְׂרִים וּשְׁתַּיִם שָׁנָה, כְּשֵׁם שֶׁפֵּירַשׁ יַעֲקֹב אָבִינוּ מֵאָבִיו, דְּיַעֲקֹב תְּלָתִין וְשִׁיתָּא הָוְיָין! אֶלָּא: אַרְבֵּיסַר דַּהֲוָה בְּבֵית עֵבֶר לָא חָשֵׁיב לְהוּ. סוֹף סוֹף דְּבֵית לָבָן עֶשְׂרִין שְׁנִין הָוְיָין! אֶלָּא מִשּׁוּם דְּאִשְׁתַּהִי בְּאוֹרְחָא תַּרְתֵּין שְׁנִין",
          es: `Resulta que Yosef estuvo separado de su padre veintidós años, como Yaakov, nuestro padre, estuvo separado del suyo. ¡Pero los de Yaakov son treinta y seis! Es que los catorce que estuvo en casa de Éver no se le cuentan. ¡Al fin y al cabo, los de casa de Laván son veinte! Es que se demoró dos años en el camino.`,
          source: "Talmud, Meguilá 17a",
        },
      },
      {
        p: `La ausencia entera duró treinta y seis años. Por los catorce que estudió Torá en casa de Éver no fue castigado, porque ese estudio es más grande que el honor al padre y a la madre (Meguilá 16b). Quedan los veinte con Laván y los dos del regreso. Rashi trae esa cuenta al duelo de Yaakov por su hijo:`,
      },
      {
        cita: {
          he: `כְּנֶגֶד כ"ב שָׁנָה שֶׁלֹּא קִיֵּם יַעֲקֹב כִּבּוּד אָב וָאֵם – כ' שָׁנָה שֶׁהָיָה בְּבֵית לָבָן, וּב' שָׁנָה בַדֶּרֶךְ בְּשׁוּבוֹ מִבֵּית לָבָן, שָׁנָה וָחֵצִי בְסֻכּוֹת וְשִׁשָּׁה חֳדָשִׁים בְּבֵית אֵל – וְזֶהוּ שֶׁאָמַר לְלָבָן זֶה לִּי עֶשְׂרִים שָׁנָה בְּבֵיתֶךָ, לִי הֵן, עָלַי, וְסוֹפִי לִלְקוֹת כְּנֶגְדָּן`,
          es: `[Los veintidós años de Yosef están] frente a los veintidós en que Yaakov no cumplió el honor al padre y a la madre: veinte que estuvo en casa de Laván y dos en el camino, al volver de casa de Laván, año y medio en Sucot y seis meses en Bet El. Y esto es lo que le dijo a Laván: «Estos son para mí veinte años en tu casa». Para mí son, sobre mí, y al final seré golpeado en correspondencia con ellos.`,
          source: "Rashi a Génesis 37:34",
        },
      },
      {
        p: `En boca de Yaakov, לִי, li, «para mí», era parte de una queja. Rashi oye ahí que la cuenta es suya: la falta y el golpe son de Yaakov, y a Yosef no le atribuye ninguna deuda. Habla de Yaakov, no de otros padres. A quien ha perdido a un hijo, o lleva años sin verlo, estas líneas no le explican su dolor ni le buscan una culpa. Tampoco el dolor de Yosef paga nada por su padre: es suyo, y se lo causaron quienes lo vendieron.`,
      },
      {
        p: `El midrash hace la misma comparación sin hablar de castigo:`,
      },
      {
        cita: {
          he: `מה יעקב נתכסה מאביו כ"ב שנה, כך יוסף נתכסה מאביו כ"ב שנה, לכך נאמר אלה תולדות יעקב יוסף`,
          es: `Así como Yaakov estuvo oculto de su padre veintidós años, así Yosef estuvo oculto de su padre veintidós años. Por eso está dicho: «Estas son las generaciones de Yaakov: Yosef».`,
          source: "Tanjuma, edición Buber, Vayeshev 5",
        },
      },
      {
        p: `Pero a Yaakov lo enviaron sus padres (28:1-7). Si iba por encargo suyo y ellos renunciaban a su honor, pregunta Rabenu Bejaye, ¿por qué fue castigado? Puede decirse, propone, que querían que tomara a Leá y volviera cuando lo llamaran, pero él se fijó en Rajel y se demoró por su voluntad. El Maharshá cita otra respuesta: cuando Esav se calmó, Rivká envió tras él a su nodriza Devorá, y Yaakov se quedó. El Kli Yakar mira la partida. Su padre le dijo «ve» (28:2), y él «salió» (28:10) del todo, como si hubiera olvidado la casa de sus padres. El castigo fue semejante: Yosef no lo honró en veintidós años y lo olvidó, como dice al nombrar a Menashé: «Dios me hizo olvidar todo mi trabajo y toda la casa de mi padre» (41:51). Y enseguida defiende al hijo:`,
      },
      {
        cita: {
          he: "וְיָדַע יוֹסֵף כִּי מֵאֵת ה׳ הָיְתָה זֹאת, עַל כֵּן אָמַר ״נַשַּׁנִי אֱלֹהִים״. אֲבָל הוּא בְּצִדְקָתוֹ הָיָה לוֹ חֵשֶׁק וְרָצוֹן לִהְיוֹת לוֹ בֵּית אָבִיו תָּמִיד לְזִכָּרוֹן נֶגֶד עֵינָיו, וְלֹא יָכוֹל כִּי נַשַּׁנִי אֱלֹהִים",
          es: `Yosef supo que esto venía del Eterno, y por eso dijo: «Dios me hizo olvidar». Pero él, en su rectitud, deseaba y quería tener siempre la casa de su padre como recuerdo ante sus ojos, y no pudo, porque «Dios me hizo olvidar».`,
          source: "Kli Yakar a Génesis 28:10",
        },
      },
      {
        p: `El Maharal compara dos medidas. Los años por Rajel le parecieron a Yaakov «unos pocos días» (29:20), y su duelo duró «muchos días» (37:34): los que fueron pocos se completaron en los que fueron muchos. El primer versículo habla solo de siete años; es el Maharal quien lo lleva a los veintidós (Gur Aryé a 37:34).`,
      },
      {
        p: `Un midrash que trae Rashi dice que Yaakov sirvió a Laván solo por Rajel, y que por eso, entre otras razones, la Torá une a Yosef sus generaciones (37:2). Solo de Rajel y de Yosef, en toda la Biblia hebrea, se dice con las mismas palabras que eran hermosos de forma y de aspecto (29:17 y 39:6). La demora empezó por amor a Rajel, y el hijo que le faltó fue el hijo de Rajel. Es lectura de Jashmal: un eco, no un precio. Después vinieron el engaño de Laván y seis años por el ganado. Nadie pierde a un hijo por haber amado.`,
      },
      {
        p: `Las dos ausencias se parecen, pero no son iguales. Los padres de Yaakov sabían adónde iba. Yosef salió a cumplir un encargo, lo vendieron, y su padre lo creyó muerto (37:33). Yaakov volvió con Itzjak (35:27). A Egipto bajó el padre, y Yosef salió a su encuentro (46:29). Así ocurrió entre ellos; no es un deber para cada familia separada. Lo que vivió Yaakov en aquellos años se cuenta en {{study:grano-de-trigo|La bendición que tuvo que enterrarse}}.`,
      },

      { head: "El dicho que refina" },
      {
        p: `El Salmo 105 resume la historia de Yosef y deja una frase que los maestros leen de maneras muy distintas:`,
      },
      {
        cita: {
          he: "עַד־עֵ֥ת בֹּֽא־דְבָר֑וֹ אִמְרַ֖ת יְהוָ֣ה צְרָפָֽתְהוּ׃",
          es: `Hasta el momento en que llegó su palabra, el dicho del Eterno lo refinó.`,
          source: "Salmos 105:19",
        },
      },
      {
        p: `¿De quién es la palabra que llega? ¿Y qué es lo que queda refinado?`,
      },
      {
        p: `Para Rashi es la palabra del Santo, bendito sea, el decreto por el que las cosas rodarían hasta que Israel bajara a Egipto. El refinado es Yosef, que pasó la prueba en casa de su amo y terminó en la cárcel. El Malbim piensa también en una palabra de Dios, la que el mismo salmo llama «para mil generaciones», y ve en el hierro de la prisión un crisol para el justo.`,
      },
      {
        p: `Ibn Ezra va por otro camino. La palabra que llega es la del sueño, que se cumplió tal como Yosef lo había interpretado. Dios le puso en la boca la interpretación verdadera, y por eso יצא פתרונו צרוף בלי סיג, yatzá pitronó tzaruf beli sig, «su interpretación salió refinada, sin escoria». Lo que se refina, dice, es la palabra de Yosef, y en eso coinciden con él el Metzudat David y el Meiri. El Radak ocupa un lugar intermedio: lo que llegó ante el faraón fue el asunto de Yosef, y fue Yosef quien salió como plata refinada.`,
      },
      {
        p: `La diferencia importa mucho fuera de los libros. Si lo refinado es la persona, es fácil acabar tratando el sufrimiento como una herramienta. Si lo refinado es la palabra, lo que se limpia es lo que uno dice, y el hierro sigue siendo hierro. Este estudio camina con Ibn Ezra y sabe que Rashi va por la otra orilla.`,
      },

      { head: "Vestido de veintidós letras" },
      {
        p: `Yaakov le hizo a Yosef una כְּתֹנֶת פַּסִּים, ketónet pasim, una túnica especial (37:3). Por ella, dice Rabenu Bejaye, lo envidiaron sus hermanos. Entre las explicaciones de esa palabra difícil trae la de un midrash, y la comenta:`,
      },
      {
        cita: {
          he: "דָּבָר אַחֵר, ״כְּתֹנֶת פַּסִּים״, שֶׁמָּסַר לוֹ סוֹד כ״ב אוֹתִיּוֹת, עַד כָּאן. וְהַכַּוָּנָה בָּזֶה שֶׁהִלְבִּישׁוֹ יְדִיעַת הַחָכְמָה בְּשֵׁם כ״ב אוֹתִיּוֹת כְּמוֹ שֶׁלָּמַד מִפִּי שֵׁם וָעֵבֶר",
          es: `Otra interpretación: «túnica de pasim», que le entregó el secreto de las veintidós letras. Hasta aquí el midrash. Y la intención es que lo vistió con el conocimiento de la sabiduría mediante el Nombre de veintidós letras, tal como lo había aprendido de boca de Shem y Éver.`,
          source: "Rabenu Bejaye a Génesis 37:3",
        },
      },
      {
        p: `Antes de que empiece la cuenta de los años, el padre ya ha vestido a su hijo de veintidós letras. Los hermanos le arrancarán la túnica. Lo que el padre le enseñó se lo lleva puesto.`,
      },
      {
        p: `El Talmud ya había unido un plazo de veintidós años con las veintidós letras. Habla de Ajav, uno de los reyes a los que juzga con más dureza:`,
      },
      {
        cita: {
          he: "אָמַר רַבִּי יוֹחָנָן: מִפְּנֵי מָה זָכָה אַחְאָב לַמַּלְכוּת עֶשְׂרִים וּשְׁתַּיִם שָׁנָה? מִפְּנֵי שֶׁכִּיבֵּד אֶת הַתּוֹרָה, שֶׁנִּיתְּנָה בְּעֶשְׂרִים וּשְׁתַּיִם אוֹתִיּוֹת",
          es: `Dijo Rabí Yojanán: ¿por qué mereció Ajav reinar veintidós años? Porque honró la Torá, que fue dada en veintidós letras.`,
          source: "Talmud, Sanhedrín 102b",
        },
      },
      {
        p: `El Maharal de Praga usó esa misma medida para hablar de Binyamín el Justo, que en años de sequía mantuvo con su propio dinero a una mujer y a sus siete hijos. El Talmud cuenta que le añadieron veintidós años de vida (Bavá Batrá 11a). Son, explica el Maharal, «frente a la Torá, que fue dada en veintidós letras, y con la Torá fue creado el mundo» (Netivot Olam, Netiv HaTzedaká 3).`,
      },
      {
        p: `En la Safed del siglo XVI, Rabí Moshé Alshej aplica la correspondencia a Yosef. Parte de una enseñanza que cita del Zóhar: Yosef fue a Egipto como carroza de la Shejiná, la Presencia divina que acompañaría a Israel en el exilio. Luego pregunta por qué tuvo que llegar tanto tiempo antes que los demás, y responde:`,
      },
      {
        cita: {
          he: `ועל כן כ"ב שנים טרם עת גלות מצרים עלתה שכינה שמה. כי באה בכח קדושת כ"ב אותיות התורה שעתידים לקבל אחרי כן … כי הלא השכינה בעצמה היא היתה המשתררת שמה זה כ"ב שנה באמצעות יוסף.`,
          es: `Por eso, veintidós años antes del tiempo del exilio de Egipto, la Presencia fue allí, pues vino con la fuerza de la santidad de las veintidós letras de la Torá que iban a recibir después… Pues la Presencia misma era la que gobernaba allí, estos veintidós años, por medio de Yosef.`,
          source: "Alshej, Torat Moshé a Génesis 45:4",
        },
      },
      {
        p: `El Alshej vuelve sobre esta idea en Génesis 41:33 y al comienzo del Éxodo: tantos años como letras. Para él, ese adelanto fue un plan de Dios, por misericordia con Israel. Esos veintidós años dejan de ser un hueco: hubo compañía en ellos.`,
      },
      {
        p: `También Yosef verá en su historia la mano de Dios. «Para conservar la vida me envió Dios delante de ustedes», les dice a sus hermanos, y añade: «no me enviaron ustedes aquí, sino Dios» (Génesis 45:5 y 45:8). Pero en la primera de esas frases les recuerda también que lo vendieron. Cuando el padre muere, dice las dos cosas juntas: «ustedes pensaron mal contra mí; Dios lo pensó para bien» (Génesis 50:20). El bien que Dios pensó no le cambia el nombre a lo que ellos pensaron: Yosef lo sigue llamando mal.`,
      },
      {
        p: `¿Qué es una letra, para que algo de lo alto pueda venir con su fuerza? El Arizal responde con una fórmula que da por conocida: האותיות תמיד לעולם הם בחינת הכלים, ha-otiot tamid le-olam hem bejinat ha-kelim, «las letras son siempre la dimensión de las vasijas» (Etz Jaim, puerta 8, capítulo 6). Rabí Moshé Cordovero, también en Safed, las llama היכלות וטירות לרוחניות, heijalot ve-tirot la-rujaniut, «palacios y castillos para lo espiritual», y después כלים שואבים, kelim shoavim, «vasijas que atraen», como el cuerpo atrae hacia sí el alma (Pardés Rimonim 27:2). En estos textos la letra recibe y atrae. Otros maestros dirán además que deja pasar.`,
      },
    ],
  },

  // ── 3. פרד״ס ────────────────────────────────────────────────────────────────
  pardes: {
    subbloques: [],
    bloques: [
      { head: "פְּשָׁט — Pshat · el sentido llano" },
      {
        p: `En su sentido llano, esta es la historia de una conversación rota y de lo que tuvo que decirse para que empezara de nuevo. El texto la va marcando con las mismas palabras.`,
      },
      {
        p: `La conspiración se abre con una fórmula: וַיֹּאמְרוּ אִישׁ אֶל־אָחִיו, vayomrú ish el ajiv, «y dijeron, cada uno a su hermano», ahí viene el de los sueños (37:19). En todo el Génesis, esas palabras solo vuelven una vez. Han pasado unos veinte años, los hermanos están en Egipto y tienen miedo:`,
      },
      {
        cita: {
          he: "וַיֹּאמְר֞וּ אִ֣ישׁ אֶל־אָחִ֗יו אֲבָל֮ אֲשֵׁמִ֣ים ׀ אֲנַחְנוּ֮ עַל־אָחִינוּ֒ אֲשֶׁ֨ר רָאִ֜ינוּ צָרַ֥ת נַפְשׁ֛וֹ בְּהִתְחַֽנְנ֥וֹ אֵלֵ֖ינוּ וְלֹ֣א שָׁמָ֑עְנוּ עַל־כֵּן֙ בָּ֣אָה אֵלֵ֔ינוּ הַצָּרָ֖ה הַזֹּֽאת׃",
          es: `Dijeron, cada uno a su hermano: «De verdad somos culpables por nuestro hermano, pues vimos la angustia de su alma cuando nos suplicaba, y no escuchamos. Por eso nos ha llegado esta angustia».`,
          source: "Génesis 42:21",
        },
      },
      {
        p: `Hasta ese momento el lector no sabía que Yosef había suplicado. El capítulo 37 calla todo lo que dijo desde que llegó adonde ellos estaban. La Torá hace oír la súplica de la víctima el día en que quienes no la escucharon lo confiesan. Según el Ramban, los hermanos consideraron aquella crueldad más grave que la propia venta. También se pregunta por qué el texto no lo contó en su momento, y una de sus respuestas es que no hacía falta, porque cualquiera sabe que un hermano en peligro suplica. Mientras hablan, «ellos no sabían que Yosef escuchaba, porque el intérprete estaba entre ellos» (42:23). Los que no escucharon están siendo escuchados.`,
      },
      {
        p: `En el segundo viaje, el gobernante de Egipto les pregunta לְשָׁלוֹם, le-shalom, «por su paz» (43:27). Con esa misma forma decía 37:4 que no podían hablarle «en paz». El muchacho al que su padre mandó a mirar la paz de sus hermanos está preguntando por ella, y los hermanos no saben quién pregunta.`,
      },
      {
        p: `Después aparece la copa en el saco de Binyamín, y Yehudá dice מַה־נְּדַבֵּר, ma nedaber, «¿qué hablaremos?» (44:16). Poco después se acerca y pide que su siervo pueda hablar דָבָר, davar, «una palabra» (44:18). Esa palabra termina en un ofrecimiento: quedarse él como esclavo en lugar del muchacho (44:33). El mismo que propuso vender a un hermano (37:26-27) se ofrece ahora a cambio de otro. Entonces Yosef ya no puede contenerse (45:1).`,
      },
      {
        cita: {
          he: "וַיְנַשֵּׁ֥ק לְכָל־אֶחָ֖יו וַיֵּ֣בְךְּ עֲלֵיהֶ֑ם וְאַ֣חֲרֵי כֵ֔ן דִּבְּר֥וּ אֶחָ֖יו אִתּֽוֹ׃",
          es: `Besó a todos sus hermanos y lloró sobre ellos, y después de esto sus hermanos hablaron con él.`,
          source: "Génesis 45:15",
        },
      },
      {
        p: `Es el verbo de 37:4, «hablar». Entre los dos versículos, el narrador no lo usa ni una vez para los hermanos hablándole a Yosef. Conversan con él en Egipto, claro, pero entonces el texto escribe «dijeron». Rabí Abraham Sabá, en el Tzror HaMor, une los extremos. Al principio está escrito «no podían hablarle en paz»; ahora, «sus hermanos hablaron con él». Y no lo embellece: cree que hablaron con voz débil y sin llorar, porque aún no estaban arrepentidos del todo. Rabenu Bejaye atribuye el silencio anterior al espanto: se les había quitado el habla.`,
      },
      {
        p: `El versículo tampoco escribe «en paz». Cuando el padre muera, los hermanos volverán a tener miedo (50:15), y Yosef les hablará al corazón (50:21). El habla se ha reabierto. La paz entera es otro trabajo, y la Torá no la finge.`,
      },
      {
        p: `Los hermanos regresan entonces junto al padre que había pedido palabra:`,
      },
      {
        cita: {
          he: "וַיְדַבְּר֣וּ אֵלָ֗יו אֵ֣ת כָּל־דִּבְרֵ֤י יוֹסֵף֙ אֲשֶׁ֣ר דִּבֶּ֣ר אֲלֵהֶ֔ם וַיַּרְא֙ אֶת־הָ֣עֲגָל֔וֹת אֲשֶׁר־שָׁלַ֥ח יוֹסֵ֖ף לָשֵׂ֣את אֹת֑וֹ וַתְּחִ֕י ר֖וּחַ יַעֲקֹ֥ב אֲבִיהֶֽם׃",
          es: `Le hablaron todas las palabras de Yosef, las que él les había hablado. Vio los carros que Yosef había enviado para llevarlo, y revivió el espíritu de Yaakov, su padre.`,
          source: "Génesis 45:27",
        },
      },
      {
        p: `La raíz de davar suena tres veces en ese versículo. Rashi explica, con el midrash, que aquellas palabras llevaban una seña: el pasaje de la Torá que padre e hijo estudiaban cuando se separaron (Bereshit Rabá 94:3). La conversación se retoma donde se había cortado.`,
      },
      {
        p: `Conviene mantener separado lo que el texto separa. Está el sueño, que para Rashi termina de cumplirse cuando Yaakov baja a Egipto. Está el encargo del padre, que pedía palabra de vuelta. Está el habla entre los hermanos, rota en 37:4 y reabierta en 45:15. Los tres llegan cuando el hambre lleva dos años y Yosef tiene treinta y nueve. Y está la palabra del salmo. Si se sigue a Rashi, llega cuando Israel baja a Egipto. Para el Radak y el Metzudat David llega nueve años antes, cuando el asunto de Yosef alcanza al faraón. Son palabras distintas, y ninguna ocupa el lugar de otra.`,
      },

      { head: "רֶמֶז — Remez · la alusión" },
      {
        p: `Rajel llamó a su hijo יוֹסֵף, Yosef, y pidió יֹסֵף יְהוָה לִי בֵּן אַחֵר, yosef Hashem li ben ajer, «que el Eterno me añada otro hijo» (Génesis 30:24). Con el mismo verbo cuenta la Torá lo que hicieron sus hermanos: וַיּוֹסִפוּ, vayosifu, «y añadieron» más odio (37:5 y 37:8). Su madre le puso por nombre el deseo de otro hermano, y lo que sus hermanos añadieron fue odio. El verbo compartido está en el texto; oírlo así es lectura de Jashmal.`,
      },
      {
        p: `El midrash juega con el sonido de las gavillas, אֲלֻמִּים, alumim. Rabí Leví escucha ahí la palabra אִלְמִים, ilmim, «mudos», y piensa en los ídolos mudos de una generación futura. Rabí Ajá oye el verbo «esconder», y hace decir a Yosef: «ustedes van a esconderle a mi padre las cosas que me atañen, y le dirán que una fiera me devoró» (Bereshit Rabá 84:10). Mudez y ocultamiento rodeaban ya la gavilla que se ponía en pie.`,
      },
      {
        p: `También el salmo guarda una alusión en el verbo צְרָפָתְהוּ, tzerafat-hu, «lo refinó». Es el verbo del orfebre que funde la plata para quitarle la escoria. En toda la Biblia hebrea, seis versículos lo reúnen con אִמְרָה, imrá, «dicho». En cinco, el dicho divino es lo refinado, o se compara con la plata refinada, como en «el dicho del Eterno es refinado» (Salmos 18:31). Solo en el versículo de Yosef el dicho es el que refina.`,
      },
      {
        p: `En el hebreo de los sabios, esas mismas letras dicen también «unir» y «combinar». Así aparecen en el folio 55 de Berajot, en la cara anterior a la que habla de los veintidós años:`,
      },
      {
        cita: {
          he: "אָמַר רַב יְהוּדָה אָמַר רַב: יוֹדֵעַ הָיָה בְּצַלְאֵל לְצָרֵף אוֹתִיּוֹת שֶׁנִּבְרְאוּ בָּהֶן שָׁמַיִם וָאָרֶץ.",
          es: `Dijo Rav Yehudá en nombre de Rav: Betzalel sabía combinar las letras con las que fueron creados los cielos y la tierra.`,
          source: "Talmud, Berajot 55a",
        },
      },
      {
        p: `¿Es un solo verbo o son dos? El diccionario de Klein los separa. Eliezer Ben Yehuda sostiene que es uno y que nació en el horno, porque el fuego que purifica el metal también suelda unas piezas con otras. Rabí Yosef Gikatilla, en la España del siglo XIII, puso los dos sentidos en la misma frase. Los ejércitos del mundo fueron creados בצירופן, be-tzerufán, «en la combinación» de veintidós alfabetos, במצרף הבינה, be-matzref ha-biná, «en el crisol del Entendimiento» (Shaarei Orá, puerta 5). Tender un puente entre el salmo de Yosef y las letras de Betzalel es lectura de Jashmal. Que el salmo hable de letras que se combinan lo escribieron antes otros maestros, que hablarán en el Sod.`,
      },
      {
        p: `Las veintidós letras también se relacionan con el tiempo. El Sefer Yetzirá las sitúa en tres planos: mundo, año y persona. En el año, tres letras corresponden al calor, al frío y a lo templado; siete, a los días de la semana; doce, a los meses (capítulos 3 a 5). Tres, siete y doce suman veintidós, así que cada año lleva dentro el alfabeto entero. Por eso esta lectura no reparte una letra a cada año de Yosef: en cada uno de aquellos años estaban todas. El libro dice también que con las letras se forma כל העתיד לצור, kol he-atid latzur, «todo lo que ha de ser formado» (2:2). También lo que aún no ha llegado depende de ellas. Cómo se combinan está contado en {{study:sefer-yetzira|Sefer Yetzirá: el libro que cuenta tus diez dedos}}.`,
      },

      { head: "דְּרָשׁ — Drash · lo que se indaga" },
      {
        p: `El folio que habla de los veintidós años enseña también qué hacer cuando uno ha soñado y no sabe qué vio. Hay que ponerse ante los sacerdotes cuando levantan las manos para bendecir, y decir: «Señor del mundo, yo soy tuyo y mis sueños son tuyos… Si son buenos, fortalécelos como los sueños de Yosef» (Berajot 55b). Rabí Yosef Jaim de Bagdad, el Ben Ish Jai, encuentra en esa bendición el motivo del plazo:`,
      },
      {
        cita: {
          he: `ונראה לי בס"ד הטעם שהוא עד כ"ב שנה, כי ידוע ברכת כהנים מסוגלת לעשות החלום טוב, וידוע שיש בברכת כהנים 'שם בן כ"ב אותיות' לכך זמן חלום טוב הוא כ"ב שנה, כנגד שם בן כ"ב דברכת כהנים, שבהם מתפללים להטבת חלום.`,
          es: `Me parece, con ayuda del Cielo, que la razón de que sea hasta veintidós años es esta: es sabido que la bendición de los sacerdotes tiene la virtud de volver bueno el sueño, y es sabido que en ella hay un Nombre de veintidós letras. Por eso el tiempo del sueño bueno es de veintidós años, frente al Nombre de veintidós de la bendición de los sacerdotes, con el que se pide que el sueño se vuelva bueno.`,
          source: "Ben Ish Jai, Benayahu a Berajot 55b",
        },
      },
      {
        p: `Con la sabiduría de un Nombre de veintidós letras había vestido Yaakov a su hijo, según Rabenu Bejaye. Cuando el Zóhar habla de la bendición de los sacerdotes, Baal HaSulam explica que en las letras de ese Nombre están guardadas veintidós medidas de misericordia (Sulam, Nasó 162). Poner juntos esos textos, y entender que el plazo del sueño se mide en misericordia, es lectura de Jashmal.`,
      },
      {
        p: `Rabí Tzvi Elimélej de Dinov vuelve a la frase del padre y encuentra una dificultad. La palabra de un justo no puede perderse, y la de Yaakov parece perdida: pidió que su hijo le trajera palabra, y su hijo no volvió. Responde que la Presencia había hablado por su garganta, para que aquello se cumpliera más adelante:`,
      },
      {
        cita: {
          he: "בעת שאמר יעקב הלשון הזה היה מתנבא ואינו יודע מה מתנבא, ואחר כך בבוא הענין הנרצה הבין יוסף שרוח ה' דיבר באביו אז",
          es: `Cuando Yaakov dijo esta frase estaba profetizando, y no sabía qué profetizaba. Después, al llegar lo que se esperaba, entendió Yosef que el espíritu del Eterno había hablado entonces en su padre.`,
          source: "Agra DeKalá, Vayeshev 6",
        },
      },
      {
        p: `Por eso Yosef manda decir «así dijo tu hijo Yosef» (45:9): esa es la palabra de vuelta. Los hermanos la repiten tal como él la dijo, Yaakov comprende por fin lo que había salido de su boca, y «revivió el espíritu de Yaakov» (45:27). Aquel espíritu, escribe el rabino de Dinov, no había estado plenamente vivo mientras no se conoció su sentido. Una palabra puede estar dicha y no haber empezado todavía a vivir.`,
      },
      {
        p: `Rabí Shlomó de Radomsk reúne los versículos que hemos ido siguiendo. El Santo, bendito sea, esperaba la palabra de Yosef: así lee «hasta el momento en que llegó su palabra». Para él, esa es la palabra que «su padre guardó», y por eso Yaakov lo envió a mirar la paz de sus hermanos, para que les hiciera bien con su habla (Tiferet Shlomó, Masei).`,
      },
      {
        p: `El Sefat Emet se detiene en los dos extremos de la historia, el «no podían hablarle» y el «hablaron con él»:`,
      },
      {
        cita: {
          he: `שקודם שתיקנו את שלהם כתיב ולא יכלו דברו לשלום. שלא נמשך הדיבור אחר יוסף הצדיק. והיינו שהי' הדיבור בגלות עד שתיקנו … ואח"כ דברו אחיו אתו.`,
          es: `Antes de que repararan lo suyo está escrito «no podían hablarle en paz», porque el habla no iba tras Yosef el justo. Es decir, el habla estaba en exilio hasta que repararon… y después, «sus hermanos hablaron con él».`,
          source: "Sefat Emet, Vayigash, año 5644",
        },
      },
      {
        p: `Quienes tienen que reparar son los hermanos, y tienen que reparar lo suyo. En esa frase el Sefat Emet no le pide nada a Yosef. En otro lugar, su abuelo, Rabí Itzjak Meir de Gur, transmite en nombre del maestro de Peshisja que también Yosef tenía algo que arreglar: los informes que había llevado sobre ellos. Al buscar la paz de sus hermanos podía repararlos (Jidushei HaRim, Vayeshev). A cada cual le toca reparar lo que salió de su boca. Lo de Yosef era hablar mejor de sus hermanos. Nunca fue dejarse vender.`,
      },
      {
        p: `Según el mismo Rabí Itzjak Meir, aquellos veintidós años fueron por el honor del padre. Habla de ellos como de un exilio enorme, en el que Yaakov creyó haber sido rechazado. Si hubiera sabido la verdad, dice, habría visto que no había merma alguna; al contrario, había ganancia. Aquel tiempo era «una llave para los hijos», el fundamento de la Torá: «veintidós letras, fuego negro sobre fuego blanco, veintidós años junto a Laván y después frente a Edom». Las letras las pone al lado de los años de Laván, que en el Talmud llegan a veintidós con los dos del camino. Después compara «estos veintidós años» con la oración de la noche, la que Yaakov dejó para que hubiera sostén también en la oscuridad. Y cuando su espíritu revivió, Yaakov vio, mirando atrás, que todo había sido para bien (Jidushei HaRim, Vayigash). Esa mirada es la de Yaakov, y le llegó después. Nadie puede exigírsela a quien está de duelo ni a quien fue herido.`,
      },

      { head: "סוֹד — Sod · el secreto" },
      {
        p: `El Zóhar toma el versículo del odio y saca de él la cuenta de los años:`,
      },
      {
        cita: {
          he: "תָּא חֲזֵי, דְּיוֹסֵף אִיהוּ אָמַר חֶלְמָא לַאֲחוּהִי, וְעַל דָּא גָּרְמוּ לֵיהּ לְסַלָּקָא חֶלְמֵיהּ תְּרֵין וְעֶשְׂרִין שְׁנִין דְּאִתְעַכַּב. רִבִּי יוֹסֵי אָמַר, מְנָלָן, דִּכְתִיב וַיּוֹסִיפוּ עוֹד שְׂנֹא אוֹתוֹ. מַאי שְׂנֹא אוֹתוֹ, דְּגָרְמוּ לֵיהּ קִטְרוּגִין בְּדָא.",
          es: `Ven y mira: Yosef les contó el sueño a sus hermanos, y por eso ellos hicieron que su sueño se apartara, y se demoró veintidós años. Rabí Yosei dijo: ¿de dónde lo sabemos? De lo que está escrito: «y añadieron más odio hacia él». ¿Qué quiere decir «odio hacia él»? Que con eso provocaron acusaciones contra él.`,
          source: "Zóhar I, 183a",
        },
      },
      {
        p: `Y continúa: דְּאִלְמָלֵא אִינוּן דְּאַהֲפָכוּ לֵיהּ לְגַוְונָא אָחֳרָא, הָכִי אִתְקְיַּים, de-ilmalé inún de-ahafaju lei le-gavná ajorá, hají itkayam. Baal HaSulam lo lee así: «si no fuera por ellos, que volvieron el sueño hacia otra cosa, el sueño se habría cumplido». La frase también se ha traducido de otra manera: si le hubieran dado otro sentido, se habría cumplido según ese sentido. En las dos lecturas pesa lo que dijeron los hermanos, y este estudio sigue la de Baal HaSulam. El Zóhar no presenta los veintidós años como el tiempo que el sueño necesitaba. Los presenta como una demora, y la aprende del versículo del odio. Rabí Moshé Cordovero añade un matiz: la interpretación que dieron los hermanos era buena, pero con sus malas palabras multiplicaron en lo alto a quienes frenaban el sueño (citado en Or HaJamá).`,
      },
      {
        p: `El Zóhar enseña también a quién contarle un sueño: solo a quien nos quiere, porque otro puede volverlo hacia otro lado. Aquí lo recibimos como una manera de cuidar al que sueña, y no como un reproche. El odio, en el relato, está en los hermanos.`,
      },
      {
        p: `¿Por qué pesa tanto lo que otros dicen de un sueño? En todo sueño se mezclan lo verdadero y lo falso, responde el Zóhar, y מִלָּה שָׁלְטָא עַל כֹּלָּא, milá shaltá al kola, «la palabra gobierna sobre todo». Baal HaSulam lo aclara: la palabra de quien interpreta inclina el sueño hacia su verdad o hacia su mentira. Unas líneas después, el Zóhar habla de todo lo que aún está por llegar:`,
      },
      {
        cita: {
          he: "דְּכָל מִלָּה וּמִלָּה עַד לָא יֵיתֵי לְעַלְמָא, מַכְרְזֵי עֲלֵיהּ בָּרָקִיעַ. וּמִתַּמָּן אִתְפַּשַּׁט בְּעַלְמָא",
          es: `Toda palabra, antes de venir al mundo, es proclamada en el firmamento, y desde allí se extiende por el mundo.`,
          source: "Zóhar I, 183b. El arameo milá, como el hebreo davar, es «palabra» y es «cosa».",
        },
      },
      {
        p: `Eso responde a la pregunta del principio. La palabra que aún no se ha cumplido no tiene por qué estar perdida: puede haber sido proclamada y estar en camino.`,
      },
      {
        p: `El Zóhar explica en otro lugar qué le ocurre por el camino. Cada palabra de oración sube y es examinada. Como ejemplo trae el versículo de Yosef, «hasta el momento en que llegó su palabra» (Zóhar III, 55a). Así lo explica Baal HaSulam:`,
      },
      {
        cita: {
          he: `היינו דבור התפלה של יוסף ונבחן דבור ההוא אם הוא ישר, ז"ש, אמרת ה׳ צרפתהו. דהיינו שהדבור נבחן ונצרף ואז, שלח מלך ויתירהו`,
          es: `Es la palabra de la oración de Yosef, y esa palabra es examinada, si es recta. Eso es lo que dice: «el dicho del Eterno lo refinó». Es decir, la palabra fue examinada y refinada, y entonces «envió el rey y lo soltó».`,
          source: "Baal HaSulam, Sulam al Zóhar, Metzorá 45",
        },
      },
      {
        p: `La lectura que Ibn Ezra hacía desde la gramática vuelve aquí desde dentro: es la palabra la que se refina.`,
      },
      {
        p: `Rabí Yaakov Yosef de Polonnoye habla de letras dentro de la vida material. El Séfer Baal Shem Tov recoge sus palabras como enseñanza del Baal Shem Tov, su maestro:`,
      },
      {
        cita: {
          he: `כמו שיש כ"ב אותיות בדבור תורה ותפלה, כך יש בכל עניני החומר והגשמי שבעולם ג"כ כ"ב אותיות שבהם נברא העולם וכל אשר בו … רק שהאותיות מלובש בחומר עניני העולם בכמה כסויין ולבושין וקליפין, ובתוך האותיות שורה רוחניות הקדוש ברוך הוא`,
          es: `Así como hay veintidós letras en las palabras de Torá y de oración, también en todos los asuntos materiales del mundo hay veintidós letras, con las que fue creado el mundo y todo lo que hay en él… Solo que las letras están vestidas en la materia de las cosas del mundo, con muchas coberturas, vestiduras y cáscaras, y dentro de las letras habita la espiritualidad del Santo, bendito sea.`,
          source: "Toldot Yaakov Yosef, Bereshit; Séfer Baal Shem Tov, Bereshit 11",
        },
      },
      {
        p: `El mismo pasaje recuerda a Betzalel, que sabía combinar las letras, y el párrafo anterior habla de Yosef, que sale de la cárcel. Un poco más adelante, el autor escribe que las letras se extendieron de arriba abajo, de la {{letter:alef|álef}} a la {{letter:tav|tav}}, y que por medio de las veintidós fueron creadas todas las criaturas.`,
      },
      {
        p: `La palabra «canal» la había escrito ya Rabí Natán Nata Shapira, en la Cracovia de comienzos del siglo XVII. En su Megalé Amukot comenta la noche en que Yaakov, camino de Jarán, sueña con una escalera. El relato empieza con ויצא, vayetzé, «y salió» (28:10), y Shapira lee sus cuatro letras como iniciales de una frase. Primero oye vayar Yaakov tzerufei otiot, «vio Yaakov combinaciones de letras». Más adelante propone otra lectura: si lo que le mostraron fueron צנורי אותיות, tzinorei otiot, «canales de letras», las mismas iniciales dicen «vio Yaakov canales de letras». También los Tikunei Zóhar oyen en וישכב, vayishkav, «se acostó» (28:11), ויש כ"ב אתוון, ve-yesh kaf-bet atván, «y hay veintidós letras» (132b). Cuando Yaakov habla de «todo lo que me des» (28:22), Shapira entiende que lo recibido son esas letras:`,
      },
      {
        cita: {
          he: `דהיינו שנברא האדם בכ"ב אותיות התורה והן הן כ"ב צינורת היורדים לעולם בסוד ב"ך יברך ישראל כי כל אות הוא צינור מיוחד לבא השפע לזה העולם`,
          es: `Es decir, que el hombre fue creado con las veintidós letras de la Torá, y ellas son los veintidós canales que bajan al mundo, en el secreto de «en ti bendecirá Israel», porque cada letra es un canal particular para que llegue el flujo a este mundo.`,
          source: "Megalé Amukot, Vayetzé 3",
        },
      },
      {
        p: `Las letras de בך, bejá, «en ti», suman veintidós, y con esas palabras bendecirá Yaakov a los hijos de Yosef (48:20). El pasaje habla de aquella noche. No une los canales con los años, ni los de Yaakov ni los de Yosef. En la parashá de Yosef, el mismo libro acerca los dos sueños por un verbo. La gavilla «se quedó en pie», נִצָּבָה, nitzavá (37:7), y el Eterno estaba נִצָּב, nitzav, «en pie» (28:13), sobre la escalera, según lee él. Entre las muchas lecturas que da de ella, la llama הסולם שהוא דרגי' דיוסף, ha-sulam she-hu dargué de-Yosef, «la escalera, que es el peldaño de Yosef» (Vayeshev 17).`,
      },
      {
        p: `¿Y si un canal se daña? A eso responde Rabí David Shlomó Eibeschütz en el Arvei Najal. Presenta la idea como una de las dos respuestas que se han dado a una vieja pregunta: cómo puede la oración cambiar algo, si Dios no cambia.`,
      },
      {
        cita: {
          he: `השפע ההיא שנשפע דרך צנורות שהם אותיות קדושים והאדם בחטאו פוגם באותיות הללו והיינו קלקול הצנורות ועי"ז מתעכב שפע ההוא בבואו … וניתקנו ע"י התפלה הצינורות האלה ומיד בא אליו השפע מעצמו.`,
          es: `… ese flujo [de bien] se derrama por canales, que son letras santas. La persona, con su falta, daña esas letras, y ese es el daño de los canales, y por eso el flujo se demora en su llegada… y con la oración esos canales quedan reparados, y enseguida el flujo le llega por sí solo.`,
          source: "Arvei Najal, Toldot",
        },
      },
      {
        p: `En las líneas citadas de los dos maestros, «canal» es la letra misma, entendida como cauce; no hablan ahí de caminos entre sefirot. El Ben Ish Jai une esta imagen con la de la vasija. Las letras de la Torá, que él cuenta como veintisiete porque suma las cinco formas finales, son «canales del flujo, y por eso las letras se llaman vasijas» (Ben Ish Jai, segundo año, Nóaj). En nuestro tiempo, Rav Yitzchak Ginsburgh ha titulado su libro sobre el alfabeto Channels of Creative Consciousness, «canales de conciencia creativa».`,
      },
      {
        p: `El Arvei Najal dice que el flujo מתעכב, mitakev, «se demora». El Zóhar dice del sueño דְּאִתְעַכַּב, de-itakav, «que se demoró»: es la misma raíz. De aquí tampoco puede salir una acusación contra quien espera. En la historia de Yosef, quien más esperó no fue quien levantó el obstáculo, y una oración sin respuesta visible no prueba la culpa de nadie.`,
      },
      {
        p: `Y las letras pueden ordenarse de nuevo. Rabí Yaakov Yosef lee así el verbo del salmo: lo que era מארת, me'erat, escrito sin vav, «que es maldición», נתהפך לצירוף אמר״ת ה׳, nitapej le-tzeruf imrat Hashem, «se volvió la combinación "el dicho del Eterno"» (Tzofnat Paneaj, Ki Tisá). Son las mismas cuatro letras en otro orden. El Ben Ish Jai hace algo parecido con el grillete de Yosef. Cuando llegó su palabra, la de quien decía «también esto es para bien», el dicho del Eterno le dio otra combinación al כבל, kével, «grillete», y lo convirtió en בכל, bakol, «en todo», la palabra con que la Torá bendice a Avraham (Derashot, Tazría). El Ben Ish Jai pone esa frase en boca de Yosef, que habla de su propia vida. Nadie puede exigírsela a otro. A quien está en el pozo no se le explica que es para bien. Se le tiende una cuerda.`,
      },
      {
        etiqueta: "Lectura de Jashmal.",
        p: `Aquí el título encuentra su medida. El sueño, el habla de los hermanos y el encargo del padre son palabras distintas. Cada una tiene su camino, y todas están hechas de las mismas veintidós letras, que el Megalé Amukot llama veintidós canales. Unir esos canales con el camino de la palabra durante aquellos años es lo que propone esta lectura. Antes de los veintidós años, Yaakov ya había vestido a su hijo con esas letras. El odio estrechó el paso, y el sueño se demoró tantos años como letras tiene el alfabeto. En ninguno de esos años faltó una letra. El daño no abrió el camino: lo estrechó. El habla entre los hermanos empezó a abrirse con «somos culpables», siguió con un hombre que pidió hablar «una palabra» y la sostuvo con su libertad, y la palabra volvió al padre con «así dijo tu hijo Yosef». Esos son los veintidós canales: el alfabeto entero, capaz de demorarse en una boca que odia y de volver a fluir cuando una boca repara lo suyo.`,
      },
    ],
  },

  // ── 4. הִתְבּוֹנְנוּת ──────────────────────────────────────────────────────────
  hitbonenut: {
    intro: "Deje ahora los libros. Quédese con una sola palabra de su vida que todavía no ha llegado.",
    parrafos: [],
    bloques: [
      {
        p: `¿Qué me enseña esta historia? Que la demora, por sí sola, no desmiente una palabra. Tampoco la prueba. No todo lo que uno sueña está destinado a cumplirse, y Yaakov no lo sabía de antemano: escribió la fecha y esperó. Entre forzar una palabra y tirarla hay un lugar intermedio, que es guardarla. Piense si alguna de las suyas está pidiendo solamente eso.`,
      },
      {
        p: `¿Qué patrones veo? Las mismas palabras, «cada uno a su hermano», abren el plan y abren la confesión. Entre una escena y otra cambió la verdad que aquellos hombres eran capaces de decirse. Busque en su propia casa una frase que se repita. Puede ser una broma, un reproche o un silencio de siempre. Pregúntese a qué sirve hoy, y qué verdad podría llevar si sirviera a otra cosa.`,
      },
      {
        p: `¿Qué tiene que ver con mi alma? A veces el paso se cierra del lado de quien escucha. Uno decide por adelantado lo que el otro quiere decir, y desde entonces ya no lo oye. Piense en alguien a quien ya no escucha de verdad. No hace falta que le dé la razón, y si alejarse lo protege, siga lejos. Mire solamente si hay algo que dio por sabido sin haberlo oído.`,
      },
      {
        p: `Tal vez usted no sea quien no escuchó, sino quien suplicó. Entonces deténgase en esto otro. La súplica de Yosef existía mucho antes de que sus hermanos la reconocieran, y habría existido igual si no la hubieran reconocido nunca. Lo que usted dijo y nadie quiso oír ya fue dicho. Su valor no depende de que lo admita quien le hizo daño, ni le exige volver a su lado.`,
      },
      {
        p: `¿Y qué tiene que ver con la creación? Las mismas letras pueden decir una maldición o decir otra cosa. También las cosas más opacas del día están hechas de letras, aunque no sepamos leerlas. Quédese un momento con esa idea. Algo puede estar ya dicho y venir todavía de camino. Hoy, al menos, no le cierre usted el paso.`,
      },
    ],
  },

  // ── 5. מַעֲשֶׂה ───────────────────────────────────────────────────────────────
  maase: {
    intro: "",
    etiqueta: "Escriba hoy una palabra y póngale el día, la hora y el lugar, como hizo Yaakov según el midrash.",
    texto: "",
    bloques: [
      {
        p: `Bastan diez minutos y una hoja. La palabra puede ser un sueño bueno que aún espera, una promesa que le importa o algo verdadero que dijo y nadie quiso escuchar. Escríbalo en una sola frase, sin adornos. Si tiene cerca a alguien que lo quiere bien, léasela a esa persona y a nadie más. Si hoy no hay nadie así, guarde la hoja en un lugar seguro. Guardarla ya es haber hecho algo.`,
      },
      {
        p: `Si lo que le pesa es una palabra que usted le debe a alguien, empiece por escribir lo que hizo, sin justificarlo: «vi tu angustia y no escuché». Dígaselo a esa persona solo si quiere oírlo, y no le pida respuesta, perdón ni consuelo. Si ha pedido distancia, no la busque. En ese caso, lo que usted puede reparar es la manera en que escucha a otros a partir de hoy.`,
      },
      {
        etiqueta: "Si la persona herida es usted, esta acción no le pide que llame, que perdone ni que vuelva a sentarse a la mesa de quien le hizo daño.",
        p: `Si hay miedo, amenazas o violencia, deje la hoja para otro momento, sobre todo si otra persona pudiera encontrarla. Lo primero es ponerse a salvo y hablar, por un medio seguro, con alguien de confianza o con un servicio de ayuda de su país. Su palabra también merece quien la escuche.`,
      },
      {
        p: `La midá de esta semana, la cualidad que se trabaja, es escuchar. Una vez al día, deje que alguien a quien sea seguro escuchar termine lo que está diciendo, antes de decidir usted qué significa.`,
      },
    ],
  },

  // ── 6. חֲתִימָה — el sello ────────────────────────────────────────────────────
  jatima: {
    items: [
      {
        etiqueta: "La idea principal.",
        texto: `Entre el sueño de Yosef y su cumplimiento pasan veintidós años. El Talmud aprende de ellos cuánto puede esperarse un sueño bueno, y el Alshej pone los años en que la Presencia gobernó en Egipto por medio de Yosef frente a las veintidós letras de la Torá. El Megalé Amukot enseña que esas letras son veintidós canales, y el Arvei Najal, que cuando los canales se dañan el flujo se demora. De unir esas enseñanzas nace la lectura de Jashmal que da título a este estudio: la palabra pasó por veintidós canales.`,
      },
      {
        etiqueta: "El insight clave.",
        texto: `El Zóhar llama demora a aquellos años y la aprende del versículo del odio. Baal HaSulam lee que, si los hermanos no hubieran vuelto el sueño hacia otra cosa, se habría cumplido. Yosef reconoció el bien que Dios había pensado y siguió llamando mal a lo que le hicieron. La palabra no necesitó el pozo: esa es la lectura de Jashmal. El Talmud pone también la ausencia de Yosef junto a la de Yaakov, y Rashi deja esa cuenta sobre Yaakov, no sobre su hijo. El habla entre los hermanos se reabrió después de que los culpables dijeran «somos culpables» y de que Yehudá ofreciera su propia libertad por la de su hermano.`,
      },
      {
        etiqueta: "El insight espiritual.",
        texto: `Ibn Ezra y Baal HaSulam leen en el salmo que lo refinado es la palabra. El encargo de Yaakov, «tráeme de vuelta palabra», tardó veintidós años en volver. Cuando el padre oyó por fin las palabras de su hijo, revivió su espíritu. Una palabra puede estar dicha y no haber empezado todavía a vivir.`,
      },
      {
        etiqueta: "La aplicación práctica.",
        texto: `Escriba la palabra que espera y confíela solo a quien lo quiera bien. Si hizo daño, repare lo suyo sin exigir nada a cambio. Si se lo hicieron, ni la reconciliación ni el silencio son una deuda suya. Y esta semana, cuando sea seguro hacerlo, deje que alguien termine de hablar. Escuchar es una manera de no cerrarle el paso a la palabra.`,
      },
    ],
  },

  // ── Umbral הֶמְשֵׁךְ ─────────────────────────────────────────────────────────
  hemshej: [
    "¿Qué vivió Yaakov en los años que pasó lejos de su padre? → {{study:grano-de-trigo|La bendición que tuvo que enterrarse}}",
    "¿Cómo se combinan las veintidós letras? → {{study:sefer-yetzira|Sefer Yetzirá: el libro que cuenta tus diez dedos}}",
    "¿Qué pasó entre Yaakov y su propio hermano antes de esta historia? → {{study:porcion-de-esav|El hermano que tomó ocho veces}}",
    "¿Y cuando uno no encuentra palabra para decir lo que es? → {{study:katonti|Me he vuelto pequeño}}",
  ],

  ctaRef: "Genesis 37:14",
};
