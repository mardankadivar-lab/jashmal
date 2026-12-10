// Catálogo de los Misterios — estudios publicados de Jashmal.
// Cada misterio es una landing en /misterio/{slug}. Para añadir uno nuevo,
// agrega una entrada aquí y crea su página.

export interface Misterio {
  slug: string;          // ruta: /misterio/{slug} y atajo /{slug}
  fecha: string;         // fecha de publicación, "AAAA-MM-DD" (filtro del índice)
  numero?: string;       // número/gematría destacado (ej. "358")
  he: string;            // término hebreo central
  titulo: string;        // título en español (canónico)
  tituloFa: string;
  tituloEn?: string;     // inglés — lo llena el Sofer por fases ([[i18n-audit]])
  gancho: string;        // una línea de gancho (español)
  ganchoFa: string;
  ganchoEn?: string;     // inglés — lo llena el Sofer por fases
  serie?: string;        // nombre de la serie (para agrupar)
  color: string;
  orden: number;         // orden de aparición (menor = primero)
}

export const MISTERIOS: Misterio[] = [
  {
    slug: "358",
    fecha: "2026-06-01",
    numero: "358",
    he: "מָשִׁיחַ = נָחָשׁ",
    titulo: "El Mesías y la Serpiente",
    tituloFa: "ماشیح و مار",
    tituloEn: "The Messiah and the Serpent",
    gancho: "El redentor y la serpiente del Edén comparten el mismo número. La Cabalá lo sabía hace 800 años.",
    ganchoFa: "رهاننده و مارِ عدن یک عدد دارند. کابالا ۸۰۰ سال است این را می‌داند.",
    ganchoEn: "The redeemer and the serpent of Eden share the same number. Kabbalah has known it for 800 years.",
    serie: "dos-filos",
    color: "#c9a43e",
    orden: 1,
  },
  {
    slug: "26",
    fecha: "2026-06-02",
    numero: "26",
    he: "אֶחָד · אַהֲבָה",
    titulo: "Unidad y Amor",
    tituloFa: "یگانگی و عشق",
    tituloEn: "Oneness and Love",
    gancho: "Ejad (Uno) y Ahavá (Amor) suman lo mismo: 26 — el Nombre de Dios. La unidad y el amor son Su Nombre.",
    ganchoFa: "اِچاد (یک) و اَهاوا (عشق) برابرند: ۲۶ — نامِ خدا.",
    ganchoEn: "Echad (One) and Ahavah (Love) add up to the same: 26 — the Name of God. Oneness and love are His Name.",
    serie: "dos-filos",
    color: "#f0d060",
    orden: 2,
  },
  {
    slug: "tamar",
    fecha: "2026-06-05",
    he: "תָּמָר",
    titulo: "El velo que escondía al Mesías",
    tituloFa: "تامار — حجابی که ماشیح را پنهان می‌کرد",
    tituloEn: "The Veil That Hid the Messiah",
    gancho: "El mayor escándalo de la Torá esconde el nacimiento de la línea del Mashíaj. Mientras los hombres veían vergüenza, el Cielo encendía la luz del Redentor.",
    ganchoFa: "بزرگ‌ترین رسواییِ تورات، تولدِ تبارِ ماشیح را پنهان می‌کند. آنچه جهان می‌پوشاند، خدا تاج می‌بخشد.",
    ganchoEn: "The greatest scandal in the Torah conceals the birth of the line of Mashiach. While men saw shame, Heaven was kindling the light of the Redeemer.",
    serie: "dos-filos",
    color: "#c9a43e",
    orden: 3,
  },
  {
    slug: "betsabe",
    fecha: "2026-06-07",
    he: "בַּת־שֶׁבַע",
    titulo: "Betsabé — El viajero que se quedó a vivir",
    tituloFa: "بَت‌شِبَع — مسافری که ماند تا بماند",
    tituloEn: "Bathsheba — The Traveler Who Came to Stay",
    gancho: "¿Quién se acostó con Betsabé: el rey David… o un viajero extraño? El Talmud lee la caída más famosa de la Biblia con una sola imagen —el huésped que se vuelve amo— y, en su raíz, esconde la luz del Mashíaj.",
    ganchoFa: "چه کسی با بَت‌شِبَع خوابید: داوودِ پادشاه… یا مسافری بیگانه؟ تلمود مشهورترین سقوطِ کتاب مقدس را با یک تصویر می‌خواند —مهمانی که ارباب می‌شود— و در ریشه‌اش، نورِ ماشیح را پنهان می‌کند.",
    ganchoEn: "Who lay with Bathsheba: King David… or a strange traveler? The Talmud reads the most famous fall in the Bible through a single image —the guest who becomes the master— and, at its root, it hides the light of Mashiach.",
    serie: "dos-filos",
    color: "#cf8c52",
    orden: 3.5,
  },
  {
    slug: "lot",
    fecha: "2026-06-09",
    he: "לוֹט",
    titulo: "Lot — Las dos hijas sin nombre",
    tituloFa: "لوط — دو دخترِ بی‌نام",
    tituloEn: "Lot — The Two Nameless Daughters",
    gancho: "Las dos mujeres de las que nace el linaje del Rey David no tienen nombre… y lo que hicieron rompió todo tabú. Del barro más bajo —una cueva, tras el fin de un mundo— el Cielo sacó la corona del Mashíaj.",
    ganchoFa: "دو زنی که تبارِ داوودِ پادشاه از آنان زاده می‌شود، نامی ندارند… و آنچه کردند هر تابویی را شکست. از پست‌ترین گِل، خدا تاجِ ماشیح را برآورد.",
    ganchoEn: "The two women from whom the lineage of King David is born have no name… and what they did broke every taboo. From the lowest clay —a cave, after the end of a world— Heaven drew out the crown of Mashiach.",
    serie: "dos-filos",
    color: "#d8a24a",
    orden: 3.7,
  },
  {
    slug: "criaturas-que-nunca-vieron-el-sol",
    fecha: "2026-10-28",
    he: "בַּל חָזוּ שָׁמֶשׁ",
    titulo: "Las criaturas que nunca vieron el sol",
    tituloFa: "",
    gancho:
      "El midrash abre la destrucción de Sodoma con un versículo de criaturas que no alcanzan a ver el sol: el caracol que se deshace al avanzar, el topo sin ojos, el feto arrojado de noche. Y en la misma frase deja a Lot ya a salvo, del lado del sol. Lot no es luz pura ni cáscara pura: es la mezcla. Y de su mezcla, por la cueva más oscura del libro, sale el Rey Mashíaj.",
    ganchoFa: "",
    serie: "dos-filos",
    color: "#b9873f",
    orden: 3.75,
  },
  {
    slug: "yehuda",
    fecha: "2026-06-09",
    he: "צָדְקָה מִמֶּנִּי",
    titulo: "Yehudá — El rey que se declaró culpable",
    tituloFa: "یهودا — پادشاهی که خود را گناهکار خواند",
    tituloEn: "Yehudah — The King Who Pleaded Guilty",
    gancho: "Pudo callar y dejarla arder. En cambio dijo dos palabras —«ella es más justa que yo»— y se hundió en público para salvarla. Esa confesión le ganó el cetro eterno, el Nombre de Dios dentro de su nombre, y la línea directa del Mashíaj ben David.",
    ganchoFa: "می‌توانست خاموش بماند و بگذارد بسوزد. اما دو واژه گفت —«او از من پارساتر است»— و در برابر همگان خود را فروشکست تا او را برهاند. آن اعتراف، عصای جاودان، نامِ خدا را در نامش، و تبارِ مستقیمِ ماشیح بن داوود را به او بخشید.",
    ganchoEn: "He could have kept silent and let her burn. Instead he spoke two words —“she is more righteous than I”— and lowered himself in public to save her. That confession won him the eternal scepter, the Name of God within his name, and the direct line of Mashiach ben David.",
    serie: "dos-filos",
    color: "#caa23f",
    orden: 3.8,
  },
  {
    slug: "ropas-de-luz",
    fecha: "2026-06-10",
    he: "כָּתְנוֹת עוֹר · אוֹר",
    titulo: "De Ropas de Luz a Piel de Serpiente",
    tituloFa: "از جامه‌های نور تا پوست مار",
    tituloEn: "From Garments of Light to Serpent's Skin",
    gancho: "Una sola letra separa la «ropa de luz» (אוֹר) de la «ropa de piel» (עוֹר). Hubo una falta real en el Edén — pero esa caída tenía un lugar en el plan: vestir la luz de piel para que el hombre la rescate desde abajo. La caída necesaria para el Tikún.",
    ganchoFa: "تنها یک حرف، «جامهٔ نور» (אוֹר) را از «جامهٔ پوست» (עוֹר) جدا می‌کند. در عدن لغزشی واقعی رخ داد — اما آن سقوط جایی در نقشه داشت: سقوطِ لازم برای تیکون.",
    ganchoEn: "A single letter separates the “garment of light” (אוֹר) from the “garment of skin” (עוֹר). There was a real fault in Eden — but that fall had a place in the plan: to clothe the light in skin so that man could rescue it from below. The fall the Tikkun required.",
    serie: "dos-filos",
    color: "#cf8c52",
    orden: 3.9,
  },
  {
    slug: "chispas-en-las-naciones",
    fecha: "2026-06-10",
    numero: "288",
    he: "רפ״ח נִיצוֹצוֹת",
    titulo: "Las chispas del Mashíaj en las naciones",
    tituloFa: "جرقه‌های ماشیح در میان ملت‌ها",
    tituloEn: "The Sparks of Mashiach Among the Nations",
    gancho: "El linaje del Mashíaj no es «puro»: Rut la moabita, Rajav la cananea, Naamá la amonita, Yitró el midianita. Las chispas más altas cayeron más lejos —entre las naciones— y la redención es recogerlas. El converso es una chispa que vuelve a casa.",
    ganchoFa: "تبارِ ماشیح «پاک» نیست: روتِ موآبی، راحاوِ کنعانی، نَعَمای عَمّونی، یترُوی مدیانی. برترین جرقه‌ها دورتر افتادند — میان ملت‌ها — و رستگاری یعنی گردآوریِ آن‌ها. گِر (نوكیش) جرقه‌ای است که به خانه بازمی‌گردد.",
    ganchoEn: "The lineage of Mashiach is not “pure”: Ruth the Moabite, Rahab the Canaanite, Naamah the Ammonite, Yitro the Midianite. The highest sparks fell farthest —among the nations— and redemption means gathering them back. The convert is a spark coming home.",
    serie: "dos-filos",
    color: "#dcae46",
    orden: 4.5,
  },
  {
    slug: "linaje",
    fecha: "2026-06-02",
    he: "עֲבֵרָה לִשְׁמָהּ",
    titulo: "El linaje prohibido del Mashíaj",
    tituloFa: "تبارِ ممنوعِ ماشیح",
    tituloEn: "The Forbidden Lineage of Mashiach",
    gancho: "El Mashíaj desciende por los lugares más caídos: incesto, prostitución, adulterio. La sombra, dada vuelta, es la luz.",
    ganchoFa: "ماشیح از فروافتاده‌ترین جاها فرود می‌آید. سایه، وارونه، نور است.",
    ganchoEn: "Mashiach descends through the most fallen places: incest, prostitution, adultery. The shadow, turned over, is the light.",
    serie: "dos-filos",
    color: "#e0a850",
    orden: 4,
  },
  {
    slug: "habakuk",
    fecha: "2026-06-02",
    numero: "216",
    he: "חֲבַקּוּק",
    titulo: "Habakuk y el doble abrazo",
    tituloFa: "حَبَقّوق و دو آغوش",
    tituloEn: "Habakkuk and the Double Embrace",
    gancho: "Shigyonot: ¿errores o instrumentos? Habakuk: ¿un abrazo o dos? Una palabra con dos filos, y una gematría que abraza la partición del mar.",
    ganchoFa: "شیگیونوت: خطاها یا سازها؟ حَبَقّوق: یک آغوش یا دو؟ یک واژه با دو لبه.",
    ganchoEn: "Shigyonot: errors or instruments? Habakkuk: one embrace or two? A word with two edges, and a gematria that embraces the splitting of the sea.",
    serie: "dos-filos",
    color: "#b89a4e",
    orden: 5,
  },
  {
    slug: "pinjas",
    fecha: "2026-06-28",
    he: "פִּינְחָס",
    titulo: "El Misterio del Fuego",
    tituloFa: "رازِ آتش",
    tituloEn: "The Mystery of Fire",
    gancho: "La lanza de Pinjás fue una oración. El tikún de la serpiente del Edén, las almas de Nadav y Avihu, y el brit shalom — todo convergió en un momento.",
    ganchoFa: "نیزهٔ پینحاس یک دعا بود. تیکونِ مارِ عدن، جان‌های نَداو و اَویهو، و بریت‌شالوم — همه در یک لحظه تقاطع کردند.",
    ganchoEn: "Pinchas's spear was a prayer. The tikun of the Eden serpent, the souls of Nadav and Avihu, and the brit shalom — all converged in one moment.",
    serie: "dos-filos",
    color: "#c94a2e",
    orden: 6.5,
  },
  {
    slug: "bilaam",
    fecha: "2026-06-03",
    he: "בִּלְעָם",
    titulo: "Bilaam — la boca de la serpiente",
    tituloFa: "بیلعام — دهانِ مار",
    tituloEn: "Balaam — The Mouth of the Serpent",
    gancho: "El hechicero con el espíritu de Samael vino a maldecir a Israel — y de su boca salió la profecía mesiánica más profunda de la Biblia. Del lugar más oscuro, la luz más brillante.",
    ganchoFa: "جادوگری با روحِ سَمائل آمد تا نفرین کند — و از دهانش ژرف‌ترین پیشگوییِ مسیحایی برآمد.",
    ganchoEn: "The sorcerer with the spirit of Samael came to curse Israel — and from his mouth came the deepest messianic prophecy in the Bible. From the darkest place, the brightest light.",
    serie: "dos-filos",
    color: "#9a6a8e",
    orden: 6,
  },
  {
    slug: "137",
    fecha: "2026-06-03",
    numero: "137",
    he: "קַבָּלָה",
    titulo: "137 — El acertijo de la creación",
    tituloFa: "۱۳۷ — معمای آفرینش",
    tituloEn: "137 — The Riddle of Creation",
    gancho: "Kabalah = 137. Y la constante de estructura fina α ≈ 1/137 que gobierna la luz. El número que une la Cabalá con la física (Rav Ginsburgh).",
    ganchoFa: "قبالا = ۱۳۷. و ثابتِ ساختارِ ریز α ≈ ۱/۱۳۷ که نور را حکم می‌راند. عددی که کابالا را با فیزیک می‌پیوندد.",
    ganchoEn: "Kabbalah = 137. And the fine-structure constant α ≈ 1/137 that governs light. The number that joins Kabbalah with physics (Rav Ginsburgh).",
    serie: "gematria",
    color: "#9a6a8e",
    orden: 7,
  },
  {
    slug: "entrelazamiento",
    fecha: "2026-06-03",
    numero: "137",
    he: "אַהֲבָה ⊗ יִרְאָה",
    titulo: "El entrelazamiento de las almas",
    tituloFa: "درهم‌تنیدگیِ جان‌ها",
    tituloEn: "The Entanglement of Souls",
    gancho: "Amor (42 veces) + Temor (95 veces) = 137. En la atadura de Isaac, el amor y el temor quedan entrelazados — como dos partículas que actúan como una. Y la Cabalá (=137) es la constante que acopla el alma con Dios.",
    ganchoFa: "عشق (۴۲ بار) + ترس (۹۵ بار) = ۱۳۷. در بستنِ اسحاق، عشق و ترس درهم‌تنیده می‌شوند — چون دو ذرّه که چون یکی رفتار می‌کنند. و کابالا (=۱۳۷) ثابتی است که جان را به خدا می‌پیوندد.",
    ganchoEn: "Love (42 times) + Fear (95 times) = 137. In the binding of Isaac, love and fear become entangled — like two particles acting as one. And Kabbalah (=137) is the constant that couples the soul to God.",
    serie: "gematria",
    color: "#b5557a",
    orden: 8,
  },
  {
    slug: "chashmal-vav",
    fecha: "2026-06-14",
    numero: "378",
    he: "חַשְׁמַל · וָאו",
    titulo: "El Chashmal — el silencio que habla",
    tituloFa: "چَشمَل — سکوتی که سخن می‌گوید",
    tituloEn: "The Chashmal — The Silence That Speaks",
    gancho: "La palabra más misteriosa de la Biblia lleva dentro su propio secreto: חש (silencio, 308) + מל (habla, 70) = 378 = חשמל. Y la vav, el «y» más simple del hebreo, se expande hasta revelar exactamente 137 — la constante de la luz.",
    ganchoFa: "رازآمیزترین واژهٔ کتاب مقدس، رازِ خود را در درون دارد: חש (سکوت، ۳۰۸) + מל (سخن، ۷۰) = ۳۷۸ = חשמל. و واو، سادهٔ‌ترین «و» در عبری، گسترش می‌یابد تا دقیقاً ۱۳۷ را آشکار کند.",
    ganchoEn: "The most mysterious word in the Bible carries its own secret within: חש (silence, 308) + מל (speech, 70) = 378 = חשמל. And the vav, the simplest “and” in Hebrew, expands to reveal exactly 137 — the constant of light.",
    serie: "gematria",
    color: "#7855bb",
    orden: 8.3,
  },
  {
    slug: "machlokot-koraj",
    fecha: "2026-06-14",
    numero: "578",
    he: "מַחֲלֹקֶת",
    titulo: "Koraj — cuando la verdad se vuelve un arma",
    tituloFa: "قورَح — وقتی حقیقت به سلاح بدل می‌شود",
    tituloEn: "Korach — When Truth Becomes a Weapon",
    gancho: "Koraj tenía razón: «todos somos santos» es verdad. Pero la usó como arma. Machlóket (disputa) = 578 = Shalom (paz, 376) + Rav (grandeza, 202). La paz más el ego produce la guerra.",
    ganchoFa: "قورَح حق داشت: «همه مقدسیم» راست است. اما آن را چون سلاح به کار برد. مَحلوقت (نزاع) = ۵۷۸ = شالوم (صلح، ۳۷۶) + رَو (بزرگی، ۲۰۲). صلح به‌علاوهٔ خودبزرگی، جنگ می‌زاید.",
    ganchoEn: "Korach was right: “we are all holy” is true. But he used it as a weapon. Machloket (dispute) = 578 = Shalom (peace, 376) + Rav (greatness, 202). Peace plus ego breeds war.",
    serie: "gematria",
    color: "#b0413e",
    orden: 8.7,
  },
  {
    slug: "arca-no-ocupa-lugar",
    fecha: "2026-07-20",
    numero: "216",
    he: "מְקוֹם אָרוֹן",
    titulo: "El Arca que no ocupaba lugar",
    tituloFa: "تابوتِ عهد که مکان نمی‌گرفت",
    tituloEn: "The Ark That Took Up No Space",
    gancho: "10 + 2,5 + 10 = 22,5 codos… en un cuarto de 20. El Talmud lo dice sin rodeos: el Arca estaba presente por completo y no ocupaba lugar. דְּבִיר = גְּבוּרָה = 216: el lugar de máxima contracción es donde la Luz infinita mora sin medida.",
    ganchoFa: "۱۰ + ۲٫۵ + ۱۰ = ۲۲٫۵ ذراع… در اتاقی بیست‌ذراعی. تلمود بی‌پرده می‌گوید: تابوت به‌تمامی حاضر بود و مکان اشغال نمی‌کرد. דְּבִיר = גְּבוּרָה = ۲۱۶: جای بیشترین تنگنا همان‌جاست که نورِ بی‌کران بی‌اندازه ساکن می‌شود.",
    ganchoEn: "10 + 2.5 + 10 = 22.5 cubits… in a 20-cubit room. The Talmud says it plainly: the Ark was fully present yet took up no space. דְּבִיר = גְּבוּרָה = 216: the place of deepest contraction is where the infinite Light dwells without measure.",
    serie: "gematria",
    color: "#c9a43e",
    orden: 8.9,
  },
  {
    // Puerta de entrada al Sefer Yetzirá (destino del reel «Mira tus diez dedos»).
    // Farsi pendiente (regla de Mardan) e inglés pendiente: …Fa vacío y sin …En,
    // para que tri() muestre el español MARCADO con TranslationBadge.
    slug: "sefer-yetzira",
    fecha: "2026-10-19",
    he: "סֵפֶר יְצִירָה",
    titulo: "Sefer Yetzirá: el libro que cuenta tus diez dedos",
    tituloFa: "",
    gancho:
      "Diez, y no nueve. Diez, y no once. El libro más antiguo que conservamos de la mística hebrea dice que el mundo se formó por treinta y dos caminos, diez sefirot y veintidós letras, y empieza a contarlos en tus manos.",
    ganchoFa: "",
    serie: "gematria",
    color: "#d9b45a",
    orden: 6.9,
  },
  {
    slug: "enoch",
    fecha: "2026-06-06",
    numero: "84",
    he: "חֲנוֹךְ",
    titulo: "Janóoj — la gracia que asciende",
    tituloFa: "حَنوخ — فیضی که بالا می‌رود",
    tituloEn: "Chanoch — The Grace That Ascends",
    gancho: "Janóoj «caminó con Dios y desapareció, porque Dios lo tomó». El iniciado que asciende y se vuelve Metatrón, el canal universal (=314). Su nombre (חֲנוֹךְ) y «educación» (חִינּוּךְ) comparten una raíz: el camino que vuelve al hombre vehículo de luz.",
    ganchoFa: "خنوخ «با خدا راه رفت و ناپدید شد، زیرا خدا او را برگرفت». مبتدی‌ای که بالا می‌رود و مِطَطرون می‌شود، کانالِ جهانی (=۳۱۴). نامِ او (חֲנוֹךְ) و «تربیت» (חִינּוּךְ) یک ریشه دارند: راهی که انسان را مرکبِ نور می‌کند.",
    ganchoEn: "Chanoch “walked with God and was no more, for God took him.” The initiate who ascends and becomes Metatron, the universal channel (=314). His name (חֲנוֹךְ) and “education” (חִינּוּךְ) share one root: the path that turns man into a vehicle of light.",
    serie: "gematria",
    color: "#6cd4e0",
    orden: 8.5,
  },
  {
    slug: "sanador",
    fecha: "2026-06-03",
    he: "יְהוָה רֹפְאֶךָ",
    titulo: "Yo soy Hashem tu sanador",
    tituloFa: "من خداوند، شفادهندهٔ تو",
    tituloEn: "I Am Hashem Your Healer",
    gancho: "«Yo soy Hashem tu sanador» (Éxodo 15:26). La sanidad no es algo que Dios envía — es uno de Sus Nombres. Y la primera cura es el perdón (Salmos 103:3).",
    ganchoFa: "«من خداوند، شفادهندهٔ توام» (خروج ۱۵:۲۶). شفا چیزی نیست که خدا بفرستد — یکی از نام‌های اوست. و نخستین شفا، آمرزش است (مزامیر ۱۰۳:۳).",
    ganchoEn: "“I am Hashem your healer” (Exodus 15:26). Healing is not something God sends — it is one of His Names. And the first cure is forgiveness (Psalms 103:3).",
    serie: "sanidad",
    color: "#3fa68a",
    orden: 9,
  },
  {
    slug: "refael",
    fecha: "2026-06-03",
    numero: "311",
    he: "רְפָאֵל",
    titulo: "Refael — «Dios sana»",
    tituloFa: "رفائل — «خدا شفا می‌دهد»",
    tituloEn: "Refael — “God Heals”",
    gancho: "Refael (=311) es el ángel cuyo nombre dice «Dios sana». Curó a Abraham tras la circuncisión — y el mismo ángel que sana es el que rescata. רפא (281) + אל (31) = 312 = 311+1, el sello del kolel.",
    ganchoFa: "رفائل (=۳۱۱) فرشته‌ای است که نامش می‌گوید «خدا شفا می‌دهد». ابراهام را پس از ختنه شفا داد — و همان فرشته که شفا می‌دهد، همان است که می‌رهاند.",
    ganchoEn: "Refael (=311) is the angel whose name says “God heals.” He healed Abraham after the circumcision — and the same angel who heals is the one who rescues. רפא (281) + אל (31) = 312 = 311+1, the seal of the kolel.",
    serie: "sanidad",
    color: "#5b8fd6",
    orden: 10,
  },
  {
    slug: "serpiente-de-cobre",
    fecha: "2026-06-03",
    numero: "358",
    he: "נְחַשׁ הַנְּחֹשֶׁת",
    titulo: "La serpiente de cobre",
    tituloFa: "مارِ مفرغین",
    tituloEn: "The Copper Serpent",
    gancho: "La medicina tenía la forma exacta de la enfermedad. Nájash (serpiente) = Mashíaj = 358: la fuerza que envenena, elevada hacia lo Alto, se vuelve la cura.",
    ganchoFa: "درمان درست به شکلِ بیماری بود. مار (نَحَش) = ماشیح = ۳۵۸: نیرویی که زهر می‌ریزد، برافراشته به سویِ بالا، شفا می‌شود.",
    ganchoEn: "The medicine had the exact shape of the disease. Nachash (serpent) = Mashiach = 358: the force that poisons, raised toward Heaven, becomes the cure.",
    serie: "sanidad",
    color: "#b06a3c",
    orden: 11,
  },
  {
    slug: "refua",
    fecha: "2026-06-03",
    he: "רְפוּאַת הַנֶּפֶשׁ וּרְפוּאַת הַגּוּף",
    titulo: "Sanación del alma y del cuerpo",
    tituloFa: "شفایِ جان و شفایِ تن",
    tituloEn: "Healing of the Soul and the Body",
    gancho: "El alma va primero, y el cuerpo después. No prometemos que el cuerpo siempre sane — pero el alma siempre puede volver a casa.",
    ganchoFa: "نخست جان، آنگاه تن. وعده نمی‌دهیم که تن همیشه شفا یابد — اما جان همیشه می‌تواند به خانه برگردد.",
    ganchoEn: "The soul goes first, and the body after. We do not promise the body will always heal — but the soul can always come home.",
    serie: "sanidad",
    color: "#7d9b8a",
    orden: 12,
  },
  {
    slug: "21-pactos",
    fecha: "2026-06-05",
    numero: "21",
    he: "אֶהְיֶה",
    titulo: "El Nombre que vale 21",
    tituloFa: "نامی که ۲۱ است",
    tituloEn: "The Name That Equals 21",
    gancho: "Ehyé (אהיה), «Yo Seré» (Éx 3:14), suma 21 — y la Torá guarda 21 pactos que sostienen toda la realidad. En clave de sod, esos 21 son Ehyé hecho estructura: Biná, la octava sefirá.",
    ganchoFa: "اَهیه (אהיה)، «خواهم بود» (خروج ۳:۱۴)، برابر ۲۱ است — و تورات ۲۱ پیمان را نگاه می‌دارد که تمامِ هستی را برپا می‌دارند. در کلیدِ سود، این ۲۱ همان اَهیه است که ساختار شده: بینا.",
    ganchoEn: "Ehyeh (אהיה), “I Shall Be” (Ex 3:14), equals 21 — and the Torah holds 21 covenants that sustain all of reality. In the key of sod, those 21 are Ehyeh made structure: Binah, the eighth sefirah.",
    serie: "gematria",
    color: "#1fd8e0",
    orden: 13,
  },

  // ── SERIE "MASHÍAJ" — Del Enigma del Mashíaj al Ajarít HaYamim ──────────────
  // 13 estudios: Estudio 0 (la Puerta, publicado) + 12 módulos (placeholders
  // "próximamente" hasta que el Sofer los escriba). Slugs según 00-MAPA-SERIE.md.
  {
    slug: "enigma-mashiaj",
    fecha: "2026-06-15",
    he: "חִידַת הַמָּשִׁיחַ",
    titulo: "El Enigma del Mashíaj — La Tesis",
    tituloFa: "معمای ماشیح — نهاد",
    tituloEn: "The Enigma of Mashiach — The Thesis",
    gancho: "¿Persona, conciencia colectiva o estado de conciencia? El Mashíaj es las tres — y casi nadie lo sabe. Capítulo 1, la Tesis: el despertar desde abajo, la redención que subimos con nuestras obras. La puerta de la serie sobre el fin de los días.",
    ganchoFa: "شخص، آگاهیِ جمعی یا حالتِ آگاهی؟ ماشیح هر سه است — و کمتر کسی این را می‌داند. فصلِ ۱، نهاد: بیداری از پایین، رستگاری‌ای که با کارهای خود بالا می‌بریم. دروازهٔ سری دربارهٔ آخریتِ روزها.",
    ganchoEn: "A person, a collective consciousness, or a state of consciousness? Mashiach is all three — and almost no one knows it. Chapter 1, the Thesis: the awakening from below, the redemption we raise with our deeds. The gate of the series on the end of days.",
    serie: "mashiaj",
    color: "#c9a43e",
    orden: 0,
  },
  {
    slug: "despertar-de-lo-alto",
    fecha: "2026-06-15",
    he: "אִתְעֲרוּתָא דִּלְעֵילָא",
    titulo: "El Despertar desde Arriba — La Antítesis",
    tituloFa: "بیداری از بالا — پادنهاد",
    tituloEn: "The Awakening from Above — The Antithesis",
    gancho: "Creías que la redención la subimos nosotros. La otra mitad del enigma gira el espejo: el Mashíaj es, antes que nada, descenso — Dios baja primero, y la luz más alta no se gana: se recibe. Capítulo 2, la Antítesis.",
    ganchoFa: "می‌پنداشتی رستگاری را ما بالا می‌بریم. نیمهٔ دیگرِ معما آینه را می‌چرخاند: ماشیح پیش از هر چیز فرود است — خدا نخست پایین می‌آید، و برترین نور به دست نمی‌آید: دریافت می‌شود. فصلِ ۲، پادنهاد.",
    ganchoEn: "You thought redemption was something we raise ourselves. The other half of the enigma turns the mirror around: Mashiach is, before all else, descent — God comes down first, and the highest light is not earned: it is received. Chapter 2, the Antithesis.",
    serie: "mashiaj",
    color: "#caa23f",
    orden: 0.02,
  },
  {
    slug: "tercer-templo",
    fecha: "2026-06-15",
    he: "בֵּית הַמִּקְדָּשׁ הַשְּׁלִישִׁי",
    titulo: "El Tercer Templo — La Síntesis",
    tituloFa: "معبدِ سوم — هم‌نهاد",
    tituloEn: "The Third Temple — The Synthesis",
    gancho: "Una redención sube, la otra baja. ¿Cuál es la verdadera? Las dos a la vez — y la prueba se puede tocar: el Tercer Templo. El hombre levanta los muros; Dios trae el fuego desde lo Alto. Capítulo 3, la Síntesis que sella la Puerta.",
    ganchoFa: "یک رستگاری بالا می‌رود، دیگری پایین می‌آید. کدام راستین است؟ هر دو با هم — و گواهش لمس‌شدنی است: معبدِ سوم. انسان دیوارها را برمی‌افرازد؛ خدا آتش را از بالا می‌آورد. فصلِ ۳، هم‌نهادی که دروازه را مُهر می‌کند.",
    ganchoEn: "One redemption ascends, the other descends. Which is the true one? Both at once — and the proof can be touched: the Third Temple. Man raises the walls; God brings the fire from Above. Chapter 3, the Synthesis that seals the Gate.",
    serie: "mashiaj",
    color: "#cf8c52",
    orden: 0.04,
  },
  {
    // Puerta de las luces dentro de la serie del Mashíaj. Verificado por el
    // Sofer (scratchpad/estudio-cinco-luces.md). Los campos Fa replican el
    // español a propósito hasta que llegue la traducción verificada.
    slug: "cinco-luces-mashiaj",
    fecha: "2026-08-23",
    numero: "207",
    he: "אוֹר",
    titulo: "Las Cinco Luces y su revelación en el Mashíaj",
    tituloFa: "Las Cinco Luces y su revelación en el Mashíaj",
    tituloEn: "The Five Lights and Their Revelation in Mashiach",
    gancho:
      "La luz del primer día no es la del sol — el sol recién aparece en el cuarto día. La palabra «luz» suena cinco veces en ese día, y la tradición la nombra de cinco maneras: directa, retornante, interior, circundante, guardada. Un midrash dice para quién quedó guardada. Or = Raz = Ein Sof = 207.",
    ganchoFa:
      "La luz del primer día no es la del sol — el sol recién aparece en el cuarto día. La palabra «luz» suena cinco veces en ese día, y la tradición la nombra de cinco maneras: directa, retornante, interior, circundante, guardada. Un midrash dice para quién quedó guardada. Or = Raz = Ein Sof = 207.",
    ganchoEn:
      "The light of the first day is not the sun's — the sun only appears on day four. The word “light” sounds five times on that day, and tradition names it in five ways: direct, returning, inner, surrounding, hidden. One midrash says for whom it was stored away. Or = Raz = Ein Sof = 207.",
    serie: "mashiaj",
    color: "#e8c96a",
    orden: 0.045,
  },
  {
    slug: "simiente-mesianica",
    fecha: "2026-06-15",
    he: "הַזֶּרַע הַמְּשִׁיחִי",
    titulo: "La Simiente Mesiánica",
    tituloFa: "بذرِ ماشیحی",
    tituloEn: "The Messianic Seed",
    gancho: "Una simiente —una zéra— atraviesa toda la historia como si tuviera voluntad propia: un hilo fino de descendencia que sobrevive a cada intento de cortarlo y avanza por los caminos más improbables hasta el rey que repara la fractura del Edén. El Midrash la llama «la simiente que viene de otro lugar».",
    ganchoFa: "بذری —یک زِرَع— گویی با ارادهٔ خود از سراسرِ تاریخ می‌گذرد: رشته‌ای باریک از نسل که از هر کوششی برای بریدنش جان به‌در می‌برد و از ناممکن‌ترین راه‌ها تا پادشاهی که شکافِ عدن را ترمیم می‌کند پیش می‌رود. میدراش آن را «بذری که از جای دیگر می‌آید» می‌نامد.",
    ganchoEn: "One seed —one zera— crosses all of history as if it had a will of its own: a thin thread of descent that survives every attempt to cut it and advances along the most improbable paths to the king who repairs the fracture of Eden. The Midrash calls it “the seed that comes from another place.”",
    serie: "mashiaj",
    color: "#d8a24a",
    orden: 0.05,
  },
  {
    slug: "ajarit-hayamim",
    fecha: "2026-06-15",
    he: "אַחֲרִית הַיָּמִים",
    titulo: "¿Qué es Ajarít HaYamim?",
    tituloFa: "آخریتِ روزها چیست؟",
    tituloEn: "What Is Acharit HaYamim?",
    gancho: "«Ajarít hayamim» no significa el final del mundo. Significa el mundo llegando a ser lo que siempre debió ser. Cuatro términos que el público confunde —Gueulá, Yemot HaMashíaj, Tejiyat HaMetim, Olam HaBa— son grados de un solo ascenso.",
    ganchoFa: "«آخریتِ روزها» پایانِ جهان نیست. یعنی جهانی که سرانجام همان می‌شود که همیشه باید می‌بود — کمالِ زمان، نه پایانِ آن.",
    ganchoEn: "“Acharit hayamim” does not mean the end of the world. It means the world becoming what it was always meant to be. Four terms the public confuses —Geulah, Yemot HaMashiach, Techiyat HaMetim, Olam HaBa— are degrees of a single ascent.",
    serie: "mashiaj",
    color: "#caa23f",
    orden: 0.1,
  },
  {
    slug: "finalidad-creacion",
    fecha: "2026-06-15",
    numero: "45",
    he: "תַּכְלִית הַבְּרִיאָה",
    titulo: "La Finalidad de la Creación",
    tituloFa: "غایتِ آفرینش",
    tituloEn: "The Purpose of Creation",
    gancho: "Dios no creó el mundo y luego decidió redimirlo. Lo creó porque quería una casa aquí abajo. La redención es la mudanza. Gueulá = Adam = 45.",
    ganchoFa: "خدا جهان را نیافرید و سپس به رستگاری‌اش بیندیشد. آفرید چون خانه‌ای در پایین می‌خواست. رستگاری همان اسباب‌کشی است. گئولا = آدام = ۴۵.",
    ganchoEn: "God did not create the world and then decide to redeem it. He created it because He wanted a home down here. Redemption is the moving-in. Geulah = Adam = 45.",
    serie: "mashiaj",
    color: "#cf8c52",
    orden: 0.2,
  },
  {
    slug: "exilio-redencion",
    fecha: "2026-06-15",
    numero: "44→45",
    he: "גָּלוּת וּגְאוּלָּה",
    titulo: "Exilio y Redención en los Profetas",
    tituloFa: "تبعید و رستگاری در پیامبران",
    tituloEn: "Exile and Redemption in the Prophets",
    gancho: "Golá (exilio) = 44; Gueulá (redención) = 45. Entre el exilio y la redención hay una sola letra: la א, el Alef — Dios mismo entrando en la palabra. La redención empieza en el corazón, no en la política.",
    ganchoFa: "گولا (تبعید) = ۴۴؛ گئولا (رستگاری) = ۴۵. میانِ تبعید و رستگاری تنها یک حرف است: الف — خودِ خدا. رستگاری از دل آغاز می‌شود، نه از سیاست.",
    ganchoEn: "Golah (exile) = 44; Geulah (redemption) = 45. Between exile and redemption there is a single letter: the א, the Alef — God Himself entering the word. Redemption begins in the heart, not in politics.",
    serie: "mashiaj",
    color: "#d8a24a",
    orden: 0.3,
  },
  {
    slug: "mashiaj-jazal",
    fecha: "2026-06-15",
    numero: "138",
    he: "הַמָּשִׁיחַ בְּדִבְרֵי חֲזַ״ל",
    titulo: "El Mashíaj en la Literatura Rabínica",
    tituloFa: "ماشیح در ادبیاتِ ربانی",
    tituloEn: "Mashiach in Rabbinic Literature",
    gancho: "El Talmud no se pone de acuerdo en el nombre del Mashíaj: ¿Shiló? ¿Yinón? ¿Janiná? ¿Menajem? Y tiene razón en todos. Menajem (el Consolador) = Tzémaj (el Retoño) = 138: consolar es hacer retoñar.",
    ganchoFa: "تلمود بر نامِ ماشیح اتفاق ندارد: شیلو؟ یینون؟ حنینا؟ مناحم؟ و در همه حق دارد. مناحم (تسلی‌دهنده) = تسماخ (جوانه) = ۱۳۸: تسلی‌دادن یعنی جوانه‌زدن.",
    ganchoEn: "The Talmud cannot agree on the name of Mashiach: Shiloh? Yinnon? Chaninah? Menachem? And it is right about all of them. Menachem (the Comforter) = Tzemach (the Sprout) = 138: to comfort is to make sprout.",
    serie: "mashiaj",
    color: "#dcae46",
    orden: 0.4,
  },
  {
    slug: "daniel-apocaliptica",
    fecha: "2026-06-15",
    he: "דָּנִיֵּאל וְהַחֲזוֹן",
    titulo: "Daniel y la Apocalíptica",
    tituloFa: "دانیال و مکاشفه",
    tituloEn: "Daniel and Apocalyptic Literature",
    gancho: "La primera vez que la Biblia promete que los muertos despertarán está escondida en un libro «sellado hasta el fin». Las cuatro bestias, el fin de los imperios y la resurrección, en clave.",
    ganchoFa: "نخستین باری که کتاب مقدس وعده می‌دهد مردگان بیدار خواهند شد، در کتابی «مُهرشده تا پایان» پنهان است. چهار جانور، پایانِ امپراتوری‌ها و رستاخیز، در رمز.",
    ganchoEn: "The first time the Bible promises that the dead will awaken is hidden in a book “sealed until the end.” The four beasts, the end of the empires and the resurrection, in code.",
    serie: "mashiaj",
    color: "#b89a4e",
    orden: 0.5,
  },
  {
    slug: "gog-umagog",
    fecha: "2026-06-15",
    numero: "26",
    he: "גּוֹג וּמָגוֹג",
    titulo: "Gog uMagog",
    tituloFa: "جوج و ماجوج",
    tituloEn: "Gog and Magog",
    gancho: "Toda la profecía de la guerra final desemboca en cinco palabras: «YHVH será Uno y Su Nombre Uno» (Zejaryá 14:9). Los dos «Uno» suman 13+13 = 26 = YHVH. La guerra es el parto de la Unidad.",
    ganchoFa: "تمامِ نبوتِ جنگِ پایانی به پنج واژه می‌رسد: «خداوند یکی است و نامش یکی» (زخریا ۱۴:۹). دو «یک» جمعاً ۱۳+۱۳ = ۲۶ = یهوه. جنگ، زایمانِ یگانگی است.",
    ganchoEn: "The whole prophecy of the final war flows into five words: “YHVH will be One and His Name One” (Zechariah 14:9). The two “One”s add up to 13+13 = 26 = YHVH. The war is the birth-pangs of Oneness.",
    serie: "mashiaj",
    color: "#9a6a8e",
    orden: 0.6,
  },
  {
    slug: "zohar-redencion",
    fecha: "2026-06-15",
    he: "הַזֹּהַר וְהַגְּאוּלָּה",
    titulo: "El Zóhar y la Redención",
    tituloFa: "زوهر و رستگاری",
    tituloEn: "The Zohar and Redemption",
    gancho: "El Zóhar dice algo escandaloso: cuando Israel está en el exilio, Dios también lo está. La Shejiná baja con el pueblo, y la redención se teje a dos voces — el despertar de abajo y el de arriba.",
    ganchoFa: "زوهر چیزی شگفت می‌گوید: وقتی اسرائیل در تبعید است، خدا نیز هست. شخینا با قوم فرود می‌آید، و رستگاری به دو صدا بافته می‌شود — بیداری از پایین و از بالا.",
    ganchoEn: "The Zohar says something scandalous: when Israel is in exile, God is too. The Shechinah descends with the people, and redemption is woven in two voices — the awakening from below and the one from above.",
    serie: "mashiaj",
    color: "#7855bb",
    orden: 0.7,
  },
  {
    slug: "tikunei-zohar",
    fecha: "2026-06-15",
    numero: "913",
    he: "תִּקּוּנֵי הַזֹּהַר",
    titulo: "Tikunei HaZóhar y los Procesos Finales",
    tituloFa: "تیکونِی زوهر و فرایندهای پایانی",
    tituloEn: "Tikkunei HaZohar and the Final Processes",
    gancho: "Bereshit = 913. De esa sola palabra el Tikunei HaZóhar saca 70 explicaciones. El comienzo del mundo contenía, plegado, todo su final — y el mundo está hecho de letras divinas que el tikún reordena.",
    ganchoFa: "برئشیت = ۹۱۳. تیکونِی زوهر از همین یک واژه ۷۰ توضیح برمی‌آورد. آغازِ جهان، پایانِ آن را در خود تا کرده بود — و جهان از حروفِ الهی ساخته شده که تیکون آن‌ها را بازمی‌چیند.",
    ganchoEn: "Bereshit = 913. From that single word the Tikkunei HaZohar draws seventy explanations. The beginning of the world contained, folded within it, its entire end — and the world is made of divine letters that the tikkun rearranges.",
    serie: "mashiaj",
    color: "#b5557a",
    orden: 0.8,
  },
  {
    slug: "el-ari",
    fecha: "2026-06-15",
    numero: "45",
    he: "הָאֲרִ״י וּמִבְנֵה הַבְּרִיאָה",
    titulo: "El Arí y la Estructura Cósmica",
    tituloFa: "آری و ساختارِ آفرینش",
    tituloEn: "The Ari and the Cosmic Structure",
    gancho: "El sistema luriano completo —Tzimtzum, Shevirat HaKelim, Birur y Tikún—: la «física» de toda la serie. El mundo nació roto a propósito. Adam = Gueulá = Mah = 45: somos el instrumento del tikún.",
    ganchoFa: "نظامِ کاملِ لوریانی —تسیمتسوم، شکستِ ظرف‌ها، بیرور و تیکون—: «فیزیکِ» تمامِ سری. جهان عمداً شکسته زاده شد. آدام = گئولا = مَه = ۴۵: ما ابزارِ تیکونیم.",
    ganchoEn: "The complete Lurianic system —Tzimtzum, Shevirat HaKelim, Birur and Tikkun—: the “physics” of the whole series. The world was born broken on purpose. Adam = Geulah = Mah = 45: we are the instrument of the tikkun.",
    serie: "mashiaj",
    color: "#6cd4e0",
    orden: 0.9,
  },
  {
    slug: "shaar-hagilgulim",
    fecha: "2026-06-15",
    numero: "37",
    he: "שַׁעַר הַגִּלְגּוּלִים",
    titulo: "Shaar HaGilgulim y la Rectificación de las Almas",
    tituloFa: "شَعَر هَگیلگولیم و اصلاحِ جان‌ها",
    tituloEn: "Sha'ar HaGilgulim and the Rectification of Souls",
    gancho: "Yejidá = Hével = 37. El punto más alto de tu alma carga la memoria del primer hijo que murió. La reencarnación es el mecanismo del tikún personal: cada vez que te corriges, reparas algo del Edén.",
    ganchoFa: "یِحیدا = هِوِل = ۳۷. بلندترین نقطهٔ جانِ تو، یادِ نخستین فرزندی را که مُرد در خود دارد. تناسخ سازوکارِ تیکونِ شخصی است: هر بار که خود را اصلاح می‌کنی، چیزی از عدن را ترمیم می‌کنی.",
    ganchoEn: "Yechidah = Hevel = 37. The highest point of your soul carries the memory of the first son who died. Reincarnation is the mechanism of personal tikkun: every time you correct yourself, you repair something of Eden.",
    serie: "mashiaj",
    color: "#3fa68a",
    orden: 0.95,
  },
  {
    slug: "jasidut-redencion",
    fecha: "2026-06-15",
    numero: "26",
    he: "חֲסִידוּת וְהַגְּאוּלָּה הַפְּנִימִית",
    titulo: "Jasidut y la Redención Interior",
    tituloFa: "حَسیدوت و رستگاریِ درونی",
    tituloEn: "Chasidut and the Inner Redemption",
    gancho: "Ahavá (amor) = 13 y Ejad (uno) = 13. Súmalos: 26 = YHVH. Cuando dos amores se vuelven uno, aparece el Nombre. La Gueulá empieza dentro: la redención del mundo empieza en cómo amas hoy.",
    ganchoFa: "اَهاوا (عشق) = ۱۳ و اِچاد (یک) = ۱۳. جمع‌شان: ۲۶ = یهوه. وقتی دو عشق یکی می‌شوند، نام پدیدار می‌گردد. رستگاری از درون آغاز می‌شود: از این‌که امروز چگونه عشق می‌ورزی.",
    ganchoEn: "Ahavah (love) = 13 and Echad (one) = 13. Add them: 26 = YHVH. When two loves become one, the Name appears. Geulah begins within: the redemption of the world begins in how you love today.",
    serie: "mashiaj",
    color: "#5b8fd6",
    orden: 0.97,
  },
  {
    slug: "olam-haba",
    fecha: "2026-06-15",
    numero: "358",
    he: "עוֹלָם הַבָּא וְהַתַּכְלִית",
    titulo: "Olam HaBa y la Consumación Final",
    tituloFa: "عولام هَبا و غایتِ نهایی",
    tituloEn: "Olam HaBa and the Final Consummation",
    gancho: "El cierre del arco: la serie empezó con un enigma —«¿qué es el Mashíaj?»— y termina con cinco palabras: «YHVH Uno, Su Nombre Uno». Mashíaj = Najash = 358: el Mashíaj nunca fue una persona que llega; es el mundo volviéndose Uno.",
    ganchoFa: "بستنِ کمان: سری با معمایی آغاز شد —«ماشیح چیست؟»— و با پنج واژه پایان می‌یابد: «خداوند یکی، نامش یکی». ماشیح = ناحاش = ۳۵۸: ماشیح هرگز شخصی نبود که می‌آید؛ جهان است که یکی می‌شود.",
    ganchoEn: "The closing of the arc: the series began with an enigma —“what is Mashiach?”— and ends with five words: “YHVH One, His Name One.” Mashiach = Nachash = 358: Mashiach was never a person who arrives; it is the world becoming One.",
    serie: "mashiaj",
    color: "#b06a3c",
    orden: 0.99,
  },

  // ── SERIE "CIENCIA" — Cabalá y física (libro «137: The Riddle of Creation») ──
  {
    slug: "cuatro-fuerzas",
    fecha: "2026-06-17",
    numero: "4→1",
    he: "יהוה · ד׳ כֹּחוֹת",
    titulo: "Las cuatro fuerzas y el Nombre de Dios",
    tituloFa: "چهار نیرو و نامِ خدا",
    tituloEn: "The Four Forces and the Name of God",
    gancho:
      "La física tardó un siglo en hallar que solo cuatro fuerzas gobiernan todo el universo: gravedad, electromagnetismo y las fuerzas nucleares fuerte y débil. La Cabalá ya lo decía: son las cuatro letras del Nombre יהוה y los cuatro Mundos. Y antes del Big Bang, las cuatro eran Una.",
    ganchoFa:
      "فیزیک یک قرن زمان برد تا دریابد تنها چهار نیرو بر تمامِ جهان حکم می‌رانند: گرانش، الکترومغناطیس و دو نیرویِ هسته‌ایِ قوی و ضعیف. کابالا از پیش گفته بود: این‌ها چهار حرفِ نامِ یهوه و چهار جهان‌اند. و پیش از مِهبانگ، هر چهار یکی بودند.",
    ganchoEn:
      "It took physics a century to find that just four forces govern the whole universe: gravity, electromagnetism, and the strong and weak nuclear forces. Kabbalah had already said it: they are the four letters of the Name יהוה and the four Worlds. And before the Big Bang, all four were One.",
    serie: "ciencia",
    color: "#48b8f0",
    orden: 14,
  },
  {
    slug: "abrazo-cosmico",
    fecha: "2026-06-17",
    numero: "496",
    he: "מַלְכוּת",
    titulo: "El abrazo cósmico",
    tituloFa: "آغوشِ کیهانی",
    tituloEn: "The Cosmic Embrace",
    gancho:
      "El universo entero se separa: cada galaxia huye de las demás, y cada vez más rápido. Y sin embargo no se deshace. Una fuerza invisible —que la ciencia aún no logra explicar, el 95 % oscuro del cosmos— lo abraza desde afuera. La Cabalá la llamó Maljut. Su número, 496, es exactamente la dimensión que la teoría de cuerdas necesita para que el universo sea posible.",
    ganchoFa:
      "تمامِ جهان از هم می‌گسلد: هر کهکشان از دیگران می‌گریزد، و هر دم تندتر. و با این همه از هم نمی‌پاشد. نیرویی نادیدنی —که علم هنوز نمی‌تواند توضیحش دهد، ۹۵٪ تاریکِ کیهان— آن را از بیرون در آغوش می‌گیرد. کابالا آن را مَلخوت نامید. عددش، ۴۹۶، دقیقاً همان بُعدی است که نظریهٔ ریسمان برای ممکن‌شدنِ جهان نیاز دارد.",
    ganchoEn:
      "The whole universe is flying apart: every galaxy fleeing the others, faster and faster. And yet it does not come undone. An invisible force —which science still cannot explain, the dark 95 % of the cosmos— embraces it from the outside. Kabbalah called it Malchut. Its number, 496, is exactly the dimension string theory needs for a universe to be possible.",
    serie: "ciencia",
    color: "#6d7bf0",
    orden: 15,
  },
  {
    slug: "137-y-la-edad",
    fecha: "2026-06-18",
    numero: "137",
    he: "מַה־טּוֹב לָאָדָם",
    titulo: "137 — el número entre la vida y la muerte",
    tituloFa: "۱۳۷ — عددِ میانِ زندگی و مرگ",
    tituloEn: "137 — The Number Between Life and Death",
    gancho:
      "El mismo 137 que gobierna la luz mide la vida humana: Ismael, Leví y Amram vivieron exactamente 137 años, y Abraham tenía 137 cuando murió Sará. Y en física, 137 decide cuánto vive una partícula —y si el gato de Schrödinger está vivo o muerto. El número del umbral entre el ser y el no-ser.",
    ganchoFa:
      "همان ۱۳۷ که بر نور حکم می‌راند، زندگیِ انسان را اندازه می‌گیرد: اسماعیل، لاوی و عَمرام دقیقاً ۱۳۷ سال زیستند، و ابراهیم هنگامِ مرگِ سارا ۱۳۷ ساله بود. و در فیزیک، ۱۳۷ تعیین می‌کند یک ذرّه چقدر زنده می‌مانَد — و آیا گربهٔ شرودینگر زنده است یا مرده. عددِ آستانهٔ میانِ بودن و نبودن.",
    ganchoEn:
      "The same 137 that governs light measures human life: Ishmael, Levi and Amram each lived exactly 137 years, and Abraham was 137 when Sarah died. And in physics, 137 decides how long a particle lives —and whether Schrödinger's cat is alive or dead. The number of the threshold between being and non-being.",
    serie: "ciencia",
    color: "#34c5d6",
    orden: 15.5,
  },
  {
    slug: "casamentero",
    fecha: "2026-07-03",
    numero: "137",
    he: "מוֹצֵא אִשָּׁה",
    titulo: "137 — El Casamentero Divino",
    tituloFa: "۱۳۷ — واسطهٔ آسمانی",
    tituloEn: "137 — The Divine Matchmaker",
    gancho:
      "En física, 137 es la constante que acopla la luz con la materia: enlaza el fotón sin masa con el electrón, la energía con la sustancia. En hebreo, «el que halla» (מוֹצֵא) esposa vale 137 —igual que «Cabalá»— y los sabios enseñan que cada pareja se decide en el Cielo. El número del matrimonio cósmico: donde la energía se vuelve materia y dos almas se reencuentran.",
    ganchoFa:
      "در فیزیک، ۱۳۷ ثابتی است که نور را به ماده می‌پیوندد: فوتونِ بی‌جرم را به الکترون جفت می‌کند، انرژی را به مادّه. در عبری، «آن‌که می‌یابد» (מוֹצֵא) همسری برابرِ ۱۳۷ است — درست مانندِ «کابالا» — و حکیمان می‌آموزند که هر جفت در آسمان تعیین می‌شود. عددِ ازدواجِ کیهانی: جایی که انرژی مادّه می‌شود و دو جان بازیکدیگر را می‌یابند.",
    ganchoEn:
      "In physics, 137 is the constant that couples light to matter: it binds the massless photon to the electron, energy to substance. In Hebrew, “the one who finds” (מוֹצֵא) a wife equals 137 — just like “Kabbalah” — and the sages teach that every match is made in Heaven. The number of the cosmic marriage: where energy becomes matter and two souls find each other again.",
    serie: "ciencia",
    color: "#c77dd0",
    orden: 15.7,
  },
  {
    slug: "complementariedad",
    fecha: "2026-07-10",
    numero: "2",
    he: "בֵּית",
    titulo: "Complementariedad — la luz que no se deja ver entera",
    tituloFa: "مکملیت — نوری که یکجا دیده نمی‌شود",
    tituloEn: "Complementarity — The Light You Cannot See Whole",
    gancho:
      "La física descubrió que la luz es onda y partícula a la vez, pero jamás en la misma mirada; y que es imposible conocerlo todo de una sola vez (Heisenberg). La Cabalá lo dijo antes: la Torá no empieza en el Uno (א = 1) sino en el Dos (ב = 2), y su primera letra está sellada por tres lados. El principio de incertidumbre, escrito en la primera letra de la creación.",
    ganchoFa:
      "فیزیک دریافت که نور هم موج است و هم ذرّه، اما هرگز در یک نگاه؛ و ناممکن است همه‌چیز را یکجا دانست (هایزنبرگ). کابالا پیش‌تر گفته بود: تورات نه از یک (א = ۱) بلکه از دو (ב = ۲) آغاز می‌شود، و نخستین حرفش از سه سو بسته است. اصلِ عدمِ قطعیت، نوشته بر نخستین حرفِ آفرینش.",
    ganchoEn:
      "Physics discovered that light is both wave and particle, yet never in the same glance; and that it is impossible to know everything at once (Heisenberg). Kabbalah said it first: the Torah does not begin with the One (א = 1) but with the Two (ב = 2), and its first letter is sealed on three sides. The uncertainty principle, written into the first letter of creation.",
    serie: "ciencia",
    color: "#4fb0c6",
    orden: 15.8,
  },
  {
    slug: "simetria-cpt",
    fecha: "2026-07-10",
    numero: "137",
    he: "עוֹלָם · שָׁנָה · נֶפֶשׁ",
    titulo: "Simetría CPT — cuando el tiempo corre hacia atrás",
    tituloFa: "تقارنِ CPT — آنگاه که زمان به عقب می‌رود",
    tituloEn: "CPT Symmetry — When Time Runs Backwards",
    gancho:
      "La física halló una ley que el universo jamás rompe: invierte a la vez la carga, el espacio y el tiempo (CPT) y todo queda idéntico. La Cabalá ya lo había escrito —mundo, año y alma son las tres dimensiones de la creación (Séfer Yetzirá)— y en las letras de sus tres meses esconde el número 137. Y la teshuvá resulta ser la simetría del tiempo: volver atrás y reescribir el pasado.",
    ganchoFa:
      "فیزیک قانونی یافت که جهان هرگز آن را نمی‌شکند: بار، فضا و زمان را همزمان وارونه کن (CPT) و همه‌چیز یکسان می‌مانَد. کابالا از پیش نوشته بود —جهان، سال و جان سه بُعدِ آفرینش‌اند (سِفِر یِتسیرا)— و در حروفِ سه ماهِ خود عددِ ۱۳۷ را پنهان کرده است. و تشووا همان تقارنِ زمان است: بازگشت به گذشته و بازنویسیِ آن.",
    ganchoEn:
      "Physics found a law the universe never breaks: reverse charge, space and time all at once (CPT) and everything stays identical. Kabbalah had already written it —world, year and soul are the three dimensions of creation (Sefer Yetzirah)— and in the letters of its three months it hides the number 137. And teshuvah turns out to be the symmetry of time: going back to rewrite the past.",
    serie: "ciencia",
    color: "#5ad1a0",
    orden: 15.9,
  },
  {
    slug: "musica-de-la-creacion",
    fecha: "2026-07-13",
    numero: "137/60",
    he: "שִׁיר חָדָשׁ",
    titulo: "La música de la creación",
    tituloFa: "موسیقیِ آفرینش",
    tituloEn: "The Music of Creation",
    gancho:
      "Pulsa una sola cuerda y no suena un tono, sino muchos a la vez: mitades, tercios, cuartos, quintos —una escalera oculta de armónicos. Suma los cinco primeros y da exactamente 137/60: Cabalá (137) sobre halajá (60). Y la física lo reencontró: en la teoría de cuerdas, todo el universo está hecho de cuerdas que vibran. El cosmos es música.",
    ganchoFa:
      "یک تار را بنواز و یک نوا نمی‌شنوی، بلکه بسیاری با هم: نیم‌ها، ثلث‌ها، ربع‌ها، خمس‌ها — نردبانی پنهان از هماهنگ‌ها. پنج تای نخست را جمع کن، دقیقاً ۱۳۷/۶۰ می‌شود: کابالا (۱۳۷) بر هلاخا (۶۰). و فیزیک همان را بازیافت: در نظریهٔ ریسمان، تمامِ جهان از ریسمان‌هایی ساخته شده که می‌لرزند. کیهان، موسیقی است.",
    ganchoEn:
      "Pluck a single string and you don't hear one tone but many at once: halves, thirds, quarters, fifths —a hidden ladder of overtones. Add the first five and you get exactly 137/60: Kabbalah (137) over halachah (60). And physics rediscovered it: in string theory, the whole universe is made of vibrating strings. The cosmos is music.",
    serie: "ciencia",
    color: "#e8b84a",
    orden: 15.95,
  },
  {
    slug: "observador",
    fecha: "2026-07-14",
    numero: "48+89",
    he: "מֹחַ · גּוּף",
    titulo: "El observador — la conciencia que enciende la realidad",
    tituloFa: "ناظر — آگاهی‌ای که واقعیت را روشن می‌کند",
    tituloEn: "The Observer — The Consciousness That Lights Up Reality",
    gancho:
      "La física cuántica descubrió algo perturbador: una partícula existe en todos sus estados a la vez —hasta que alguien la observa. El observador consciente fija la realidad. La Cabalá lo dijo antes: nada existe sin conciencia. Y en hebreo, mente (מֹחַ, 48) + cuerpo (גּוּף, 89) = 137 = Cabalá: el mismo número que gobierna la luz une la mente con la materia.",
    ganchoFa:
      "فیزیکِ کوانتومی چیزی نگران‌کننده یافت: یک ذرّه هم‌زمان در همهٔ حالاتش هست — تا آنکه کسی آن را ببیند. ناظرِ آگاه واقعیت را قطعی می‌کند. کابالا پیش‌تر گفته بود: هیچ‌چیز بی‌آگاهی وجود ندارد. و در عبری، ذهن (מֹחַ، ۴۸) + تن (גּוּף، ۸۹) = ۱۳۷ = کابالا: همان عددی که بر نور حکم می‌راند، ذهن را به مادّه می‌پیوندد.",
    ganchoEn:
      "Quantum physics found something unsettling: a particle exists in all its states at once —until someone observes it. The conscious observer fixes reality. Kabbalah said it first: nothing exists without consciousness. And in Hebrew, mind (מֹחַ, 48) + body (גּוּף, 89) = 137 = Kabbalah: the same number that governs light unites mind with matter.",
    serie: "ciencia",
    color: "#8a7bf0",
    orden: 15.85,
  },
  {
    slug: "411",
    fecha: "2026-07-17",
    numero: "411",
    he: "תֹהוּ = יֵשׁ מֵאַיִן",
    titulo: "411 — El cero y el uno de la creación",
    tituloFa: "۴۱۱ — صفر و یکِ آفرینش",
    tituloEn: "411 — The Zero and the One of Creation",
    gancho:
      "Toda la realidad se reduce a dos estados: 0 y 1, apagado y encendido, la nada y el ser. Cuando Leibniz inventó el sistema binario lo llamó «imagen de la creación»: el 1 es el ser, el 0 es la nada. La Cabalá lo dijo antes: crear es yesh me'ayin —sacar algo (1) de la nada (0)—. Y el vacío primordial de la Torá, tohu (Génesis 1:2), vale 411 = 3 × 137: el número de la luz, tres veces, escrito en el cero y el uno de la creación.",
    ganchoFa:
      "تمامِ واقعیت به دو حالت فرومی‌کاهد: ۰ و ۱، خاموش و روشن، نیستی و هستی. لایبنیتس چون نظامِ دوتایی را ابداع کرد، آن را «تصویرِ آفرینش» نامید: ۱ هستی است، ۰ نیستی. کابالا پیش‌تر گفته بود: آفریدن یعنی یِش مِآیین — برآوردنِ چیزی (۱) از هیچ (۰). و تُهوی نخستین، تهیِ آغازینِ تورات (پیدایش ۱:۲)، برابرِ ۴۱۱ = ۳ × ۱۳۷ است: عددِ نور، سه بار، نوشته در صفر و یکِ آفرینش.",
    ganchoEn:
      "All of reality reduces to two states: 0 and 1, off and on, nothing and being. When Leibniz invented the binary system he called it an “image of creation”: 1 is being, 0 is nothing. Kabbalah said it first: to create is yesh me'ayin —drawing something (1) out of nothing (0). And the primordial void of the Torah, tohu (Genesis 1:2), equals 411 = 3 × 137: the number of light, three times, written into the zero and the one of creation.",
    serie: "ciencia",
    color: "#3fd0b0",
    orden: 15.97,
  },
  {
    slug: "salmo-15",
    fecha: "2026-07-28",
    numero: "11",
    he: "מִי יָגוּר בְּאָהֳלֶךָ",
    titulo: "Las once puertas del Salmo 15",
    tituloFa: "یازده دروازهٔ مزمور ۱۵",
    tituloEn: "The Eleven Gates of Psalm 15",
    gancho:
      "El rey David preguntó: «¿Quién podrá habitar en Tu tienda?» y respondió con once condiciones. Ahora cuenta las letras: la pregunta tiene 37, las once condiciones exactamente 137 —el número de la Cabalá y de la luz— y el sello final 17. Y esos tres números son las edades de Abraham, Itzjak y Yaakov en sus pruebas más duras. Un salmo que se mide letra por letra.",
    ganchoFa:
      "داوودِ پادشاه پرسید: «چه کسی می‌تواند در خیمهٔ تو ساکن شود؟» و با یازده شرط پاسخ داد. حال حروف را بشمار: پرسش ۳۷ حرف دارد، یازده شرط دقیقاً ۱۳۷ — عددِ کابالا و عددِ نور — و مُهرِ پایانی ۱۷. و این سه عدد، سنِ ابراهیم، اسحاق و یعقوب در سخت‌ترین آزمون‌هایشان است. مزموری که حرف‌به‌حرف اندازه‌گیری می‌شود.",
    ganchoEn:
      "King David asked: “Who may dwell in Your tent?” and answered with eleven conditions. Now count the letters: the question has 37, the eleven conditions exactly 137 —the number of Kabbalah and of light— and the closing seal 17. And those three numbers are the ages of Abraham, Isaac and Jacob at their hardest trials. A psalm measured letter by letter.",
    serie: "ciencia",
    color: "#d96f8f",
    orden: 15.98,
  },
  {
    slug: "numero-femenino",
    fecha: "2026-07-30",
    numero: "137",
    he: "אַיֵּה · הִיא",
    titulo: "137 — el número femenino",
    tituloFa: "۱۳۷ — عددِ مؤنث",
    tituloEn: "137 — The Feminine Number",
    gancho:
      "La primera frase de la Torá esconde una pregunta. Las letras א, ה e י aparecen allí por primera vez en el orden א-י-ה: «¿dónde?». Y esas mismas tres letras, escritas con su nombre completo, suman 137. Cuando Dios crea la luz vuelven a aparecer juntas —al revés— y se leen הִיא: «Ella». En física, 137 es la constante que acopla la luz con la materia: lo que da y lo que recibe. Y recibir, en hebreo, se llama Cabalá.",
    ganchoFa:
      "نخستین جملهٔ تورات پرسشی را پنهان کرده است. حروفِ א، ה و י نخستین بار در آنجا به ترتیبِ א-י-ה پدیدار می‌شوند: «کجا؟». و همین سه حرف، چون با نامِ کاملشان نوشته شوند، ۱۳۷ می‌شوند. آنگاه که خدا نور را می‌آفریند، باز کنارِ هم می‌آیند — وارونه — و הִיא خوانده می‌شوند: «او (زن)». در فیزیک، ۱۳۷ همان ثابتی است که نور را به مادّه می‌پیوندد: آنچه می‌بخشد و آنچه می‌پذیرد. و پذیرفتن، در عبری، کابالا نام دارد.",
    ganchoEn:
      "The Torah's first sentence hides a question. The letters א, ה and י first appear there in the order א-י-ה: “where?” And those same three letters, written out by their full names, add up to 137. When God creates light they appear together again —reversed— and read הִיא: “She.” In physics, 137 is the constant that couples light to matter: the giver and the receiver. And to receive, in Hebrew, is called Kabbalah.",
    serie: "ciencia",
    color: "#cf6fa8",
    orden: 15.99,
  },
  {
    slug: "numero-pi",
    fecha: "2026-07-31",
    numero: "π",
    he: "יוֹם · שָׁנָה",
    titulo: "π — el número escondido entre el día y el año",
    tituloFa: "π — عددی پنهان میانِ روز و سال",
    tituloEn: "π — The Number Hidden Between the Day and the Year",
    gancho:
      "«Año» (שָׁנָה) vale 355. «Un día» escrito en su plenitud vale 113. Divide uno entre el otro: 355/113 = 3,141592… — el número π, exacto hasta el sexto decimal. Es la mejor fracción de π con números menores que mil, y a Occidente le tomó hasta el siglo XVI encontrarla. En la Torá, el año es el círculo que gira y el día es la línea que no cambia. π es la razón entre los dos: entre el tiempo que pasa y el tiempo que permanece.",
    ganchoFa:
      "«سال» (שָׁנָה) برابرِ ۳۵۵ است. «یک روز»، چون در پُری‌اش نوشته شود، برابرِ ۱۱۳. یکی را بر دیگری تقسیم کن: ۳۵۵/۱۱۳ = ۳٫۱۴۱۵۹۲… — همان عددِ π، درست تا ششمین رقمِ اعشار. این بهترین کسرِ π با عددهای کمتر از هزار است، و غرب تا سدهٔ شانزدهم آن را نیافت. در تورات، سال دایره‌ای است که می‌گردد و روز خطی که دگرگون نمی‌شود. π نسبتِ میانِ این دو است: میانِ زمانی که می‌گذرد و زمانی که می‌مانَد.",
    ganchoEn:
      "“Year” (שָׁנָה) equals 355. “One day,” written out in full, equals 113. Divide one by the other: 355/113 = 3.141592… — the number π, exact to six decimal places. It is the best fraction for π using numbers under a thousand, and the West did not find it until the 16th century. In the Torah the year is the circle that turns and the day is the line that does not change. π is the ratio between the two: between the time that passes and the time that remains.",
    serie: "ciencia",
    color: "#f0913f",
    orden: 16,
  },

  {
    slug: "salmo-137",
    fecha: "2026-08-26",
    numero: "13.700",
    he: "עַל נַהֲרוֹת בָּבֶל",
    titulo: "Junto a los ríos de Babilonia",
    tituloFa: "بر کناره‌های رودهای بابل",
    tituloEn: "By the Rivers of Babylon",
    gancho:
      "Es el salmo del destierro: «Junto a los ríos de Babilonia nos sentamos y lloramos». Tiene exactamente 84 palabras y se parte justo por la mitad —en la palabra «mi lengua»—. Suma las 42 primeras: 13.700, cien veces 137. Tiene exactamente 317 letras. Y su último versículo vale 1.820: las veces exactas que el Nombre de Dios aparece en toda la Torá.",
    ganchoFa:
      "این مزمورِ تبعید است: «بر کناره‌های رودهای بابل نشستیم و گریستیم». دقیقاً ۸۴ واژه دارد و درست از میانه دو نیم می‌شود — بر واژهٔ «زبانِ من». چهل‌و‌دو واژهٔ نخست را جمع کن: ۱۳٬۷۰۰، صد برابرِ ۱۳۷. دقیقاً ۳۱۷ حرف دارد. و آخرین آیه‌اش برابرِ ۱۸۲۰ است: دقیقاً همان‌قدر که نامِ خدا در سراسرِ تورات می‌آید.",
    ganchoEn:
      "It is the psalm of exile: “By the rivers of Babylon we sat down and wept.” It has exactly 84 words and splits precisely in half —on the word “my tongue.” Add the first 42: 13,700, one hundred times 137. It has exactly 317 letters. And its final verse equals 1,820: the exact number of times God's Name appears in the whole Torah.",
    serie: "ciencia",
    color: "#6fa8d6",
    orden: 16.05,
  },

  // ── SERIE "PARASHA" — Estudios completos de parashá con PaRDeS ───────────────
  // Cada entrada de parashá es el ÍNDICE de enseñanzas en /misterio/{slug}.
  // Las sub-enseñanzas viven en /misterio/{slug}/{enseñanza}/page.tsx.
  {
    slug: "parashat-korach",
    fecha: "2026-06-17",
    numero: "308",
    he: "פָּרָשַׁת קֹרַח",
    titulo: "Parashat Korach",
    tituloFa: "پاراشات قورَح",
    tituloEn: "Parashat Korach",
    gancho: "Korach tenía razón en el diagnóstico. Se equivocó en la prescripción.",
    ganchoFa: "قورَح در تشخیص درست بود. در نسخه اشتباه کرد.",
    ganchoEn: "Korach was right about the diagnosis. He was wrong about the prescription.",
    serie: "parasha",
    color: "#8b3a3a",
    orden: 16,
  },
  {
    slug: "vaiejal-moshe",
    fecha: "2026-07-10",
    he: "וַיְחַל מֹשֶׁה",
    titulo: "El juramento que Dios necesitaba que alguien anulara",
    tituloFa: "سوگندی که خدا نیاز داشت کسی باطلش کند",
    tituloEn: "The Oath God Needed Someone to Annul",
    gancho: "Dios jura destruir a Israel. Una palabra rara en el texto —vaiéjal— dice que Moisés hizo algo mucho más audaz que rogar: anuló el juramento de Dios. Y el Talmud dice que Dios se lo permitió a propósito.",
    ganchoFa: "خدا سوگند می‌خورد اسرائیل را نابود کند. واژه‌ای کمیاب در متن — وَیِّخَل — می‌گوید موسی کاری بسی جسورانه‌تر از التماس کرد: سوگندِ خدا را باطل کرد. و تلمود می‌گوید خدا عمداً چنین اجازه‌ای به او داد.",
    ganchoEn: "God swears to destroy Israel. A rare word in the text —vayechal— says Moses did something far bolder than pleading: he annulled God's oath. And the Talmud says God allowed it on purpose.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.5,
  },
  {
    slug: "likutei-moharan-i-1",
    fecha: "2026-06-19",
    he: "אַשְׁרֵי תְמִימֵי דָרֶךְ",
    titulo: "El jen que hace que tu oración sea escuchada",
    tituloFa: "حنی که دعایت را می‌شنواند",
    tituloEn: "The Grace That Makes Your Prayer Heard",
    gancho: "La luna no tiene luz propia. Tú tampoco — todavía. Rebbe Najman revela el secreto del jen.",
    ganchoFa: "ماه نور ذاتی ندارد. تو هم — هنوز. ربه نجمن راز חֵן را آشکار می‌کند.",
    ganchoEn: "The moon has no light of its own. Neither do you — yet. Rebbe Nachman reveals the secret of chen.",
    serie: "shabat",
    color: "#e8945a",
    orden: 17,
  },
  {
    slug: "likutei-moharan-i-2",
    fecha: "2026-06-27",
    he: "וּתְהִלָּתִי אֶחֱטָם לָךְ",
    titulo: "El arma secreta del Mashíaj",
    tituloFa: "سلاحِ پنهانِ ماشیَح",
    tituloEn: "The Secret Weapon of Mashiach",
    gancho: "No es la espada, es el aliento: por qué la oración es el arma más poderosa que existe.",
    ganchoFa: "نه شمشیر، بلکه نَفَس — چرا دعا قدرتمندترین سلاحی است که وجود دارد.",
    ganchoEn: "Not the sword, but the breath — why prayer is the most powerful weapon there is.",
    serie: "shabat",
    color: "#e8945a",
    orden: 17.5,
  },
  {
    slug: "likutei-moharan-i-3",
    fecha: "2026-07-03",
    he: "קוֹל הַנְּגִינָה",
    titulo: "La voz del canto: por qué una melodía te salva o te enreda",
    tituloFa: "آوازِ نغمه: چرا یک ملودی نجاتت می‌دهد یا به دام می‌اندازد",
    tituloEn: "The Voice of Song: Why a Melody Can Save You or Ensnare You",
    gancho: "No hay música inocente: cada melodía que oyes mama de una fuente — y te ata a ella.",
    ganchoFa: "هیچ موسیقیِ بی‌گناهی نیست: هر نغمه‌ای که می‌شنوی از سرچشمه‌ای شیر می‌خورد — و تو را به آن می‌بندد.",
    ganchoEn: "No song is innocent: every melody you hear nurses from a source — and binds you to it.",
    serie: "shabat",
    color: "#e8945a",
    orden: 18,
  },
  {
    slug: "likutei-moharan-i-4",
    fecha: "2026-07-10",
    he: "אָנֹכִי ה' אֱלֹהֶיךָ",
    titulo: "Todo lo que te sucede es para tu bien",
    tituloFa: "هر آنچه بر تو می‌گذرد، به سودِ توست",
    tituloEn: "Everything That Happens to You Is for Your Good",
    gancho: "Saber que todo lo que te pasa es para tu bien: un anticipo del Paraíso.",
    ganchoFa: "بدانی هر چه پیش می‌آید به سودِ توست — چشیدنِ طعمِ عالَمِ آینده.",
    ganchoEn: "To know that all that befalls you is for your good — a foretaste of the World to Come.",
    serie: "shabat",
    color: "#e8945a",
    orden: 18.5,
  },
  {
    slug: "likutei-moharan-i-5",
    fecha: "2026-07-17",
    he: "בַּחֲצֹצְרוֹת וְקוֹל שׁוֹפָר",
    titulo: "La voz que se vuelve trueno y quiebra el decreto",
    tituloFa: "صدایی که رعد می‌شود و حکم را درهم می‌شکند",
    tituloEn: "The Voice That Becomes Thunder and Breaks the Decree",
    gancho: "Tu plegaria, dicha con fuerza pura, se vuelve trueno que endereza el corazón.",
    ganchoFa: "دعایی که با نیرویی پاک گفته شود، رعدی می‌شود که قلب را راست می‌کند.",
    ganchoEn: "Prayer spoken with pure force becomes thunder that straightens the heart.",
    serie: "shabat",
    color: "#e8945a",
    orden: 19,
  },
  {
    slug: "likutei-moharan-i-6",
    fecha: "2026-07-26",
    he: "דּוֹם לַה׳",
    titulo: "La corona del que calla",
    tituloFa: "تاجِ آن‌که خاموش می‌مانَد",
    tituloEn: "The Crown of the One Who Keeps Silent",
    gancho: "Te insultan. No respondes. En ese silencio nace una letra que te corona.",
    ganchoFa: "به تو توهین می‌کنند و پاسخ نمی‌دهی؛ در آن سکوت حرفی زاده می‌شود که تاجِ توست.",
    ganchoEn: "They insult you. You don't answer. In that silence a letter is born that crowns you.",
    serie: "shabat",
    color: "#e8945a",
    orden: 19.5,
  },
  {
    slug: "eikev-talon",
    fecha: "2026-08-01",
    he: "עֵקֶב",
    titulo: "El talón: lo que pisamos sin mirar",
    tituloFa: "پاشنه: آنچه بی‌آنکه بنگریم لگد می‌کنیم",
    tituloEn: "The Heel: What We Trample Without Looking",
    gancho: "El Ramban: la cabeza es el comienzo, el talón es el final. Rashi: las mitzvot livianas son las que pisamos con el talón. Justo donde muerde la serpiente.",
    ganchoFa: "رامبان: سر آغاز است و پاشنه پایان. راشی: میتزوت‌های سبک همان‌هایند که با پاشنه لگد می‌کنیم. دقیقاً همان‌جا که مار می‌گزد.",
    ganchoEn: "Ramban: the head is the beginning, the heel is the end. Rashi: the light mitzvot are the ones we trample with our heels. Exactly where the serpent bites.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.7,
  },
  {
    // Re'eh sigue a Eikev en el orden de lectura de Devarim.
    // tituloFa/ganchoFa replican el español a propósito: el estudio está solo
    // en español y el Sofer aún no lo tradujo. NO se generó farsi automático.
    slug: "reeh-ojo-doble",
    fecha: "2026-08-08",
    he: "רְאֵה",
    titulo: "El ojo que ve doble",
    tituloFa: "El ojo que ve doble",
    tituloEn: "The Eye That Sees Double",
    gancho: "La parashá se llama «Mira». Prohíbe una manera de ver —«cada uno lo recto a sus propios ojos»— y la reemplaza por otra: «lo recto a los ojos de HaShem». Misma palabra; lo único que cambia es de quién son los ojos.",
    ganchoFa: "La parashá se llama «Mira». Prohíbe una manera de ver —«cada uno lo recto a sus propios ojos»— y la reemplaza por otra: «lo recto a los ojos de HaShem». Misma palabra; lo único que cambia es de quién son los ojos.",
    ganchoEn: "The parashah is called “Look.” It forbids one way of seeing —“each man what is right in his own eyes”— and replaces it with another: “what is right in the eyes of HaShem.” Same word; all that changes is whose eyes they are.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.8,
  },
  {
    // Ki Tetzé sigue a Re'eh y Shoftim en el orden de lectura de Devarim.
    // tituloFa/ganchoFa replican el español a propósito: el estudio está solo
    // en español y el Sofer aún no lo tradujo. NO se generó farsi automático.
    slug: "buey-y-burro",
    fecha: "2026-08-17",
    he: "נָחָשׁ",
    titulo: "El buey y el burro dentro de la serpiente",
    tituloFa: "El buey y el burro dentro de la serpiente",
    tituloEn: "The Ox and the Donkey Inside the Serpent",
    gancho:
      "Dentro de la palabra hebrea para serpiente hay dos animales escondidos — y la Torá manda que nunca se junten: «no ararás con buey y burro juntos». El Megalé Amukot (al Vaetjanán, Ofán 71) revela dónde viven: clavados en las letras mismas de נחש.",
    ganchoFa:
      "Dentro de la palabra hebrea para serpiente hay dos animales escondidos — y la Torá manda que nunca se junten: «no ararás con buey y burro juntos». El Megalé Amukot (al Vaetjanán, Ofán 71) revela dónde viven: clavados en las letras mismas de נחש.",
    ganchoEn:
      "Inside the Hebrew word for serpent two animals are hidden — and the Torah commands that they never be joined: “you shall not plow with an ox and a donkey together.” The Megaleh Amukot (on Va'etchanan, Ofan 71) reveals where they live: fixed in the very letters of נחש.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.9,
  },
  {
    // Ki Tavó sigue a Ki Tetzé en el orden de lectura de Devarim.
    // tituloFa/ganchoFa replican el español a propósito: el estudio está solo
    // en español y el Sofer aún no lo tradujo. NO se generó farsi automático.
    slug: "bendicion-invertida",
    fecha: "2026-08-25",
    he: "שִׂמְחָה",
    titulo: "La bendición que se invierte",
    tituloFa: "La bendición que se invierte",
    tituloEn: "The Blessing That Inverts",
    gancho:
      "Las 98 maldiciones de la Tojajá no caen sobre quien dejó de servir: caen sobre quien siguió sirviendo — sin alegría. Y el versículo dice dónde nacen: «por la abundancia de todo» (Devarim 28:47). La misma abundancia, invertida por la vasija que la recibe.",
    ganchoFa:
      "Las 98 maldiciones de la Tojajá no caen sobre quien dejó de servir: caen sobre quien siguió sirviendo — sin alegría. Y el versículo dice dónde nacen: «por la abundancia de todo» (Devarim 28:47). La misma abundancia, invertida por la vasija que la recibe.",
    ganchoEn:
      "The 98 curses of the Tochachah do not fall on the one who stopped serving: they fall on the one who kept serving — without joy. And the verse says where they are born: “out of the abundance of everything” (Devarim 28:47). The same abundance, inverted by the vessel that receives it.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.95,
  },
  {
    // Haazinú cierra la cadena de lectura de Devarim (Eikev → Re'é → Ki Tetzé →
    // Ki Tavó → Haazinú). Se lee el Shabat 19 sep 2026 = Shabat Shuvá, víspera
    // de Yom Kipur; ese ángulo vive en el hero del estudio y en su umbral, que
    // enlaza con /misterio/kol-nidrei y /misterio/yom-kipur.
    // tituloFa/ganchoFa replican el español a propósito: el estudio está solo
    // en español y el Sofer aún no lo tradujo. NO se generó farsi automático.
    slug: "hester-panim",
    fecha: "2026-09-18",
    he: "הַסְתֵּר אַסְתִּיר",
    titulo: "El ocultamiento del rostro",
    tituloFa: "El ocultamiento del rostro",
    tituloEn: "The Hiding of the Face",
    gancho:
      "Si rezaste y no sentiste respuesta, la Torá tiene una palabra técnica para eso. Y el versículo no termina ahí: termina en «veré cuál será su fin» — que Ibn Ezra traduce «HASTA que vea». El canto donde está escrito se copia, por ley, con un hueco en el medio de cada renglón.",
    ganchoFa:
      "Si rezaste y no sentiste respuesta, la Torá tiene una palabra técnica para eso. Y el versículo no termina ahí: termina en «veré cuál será su fin» — que Ibn Ezra traduce «HASTA que vea». El canto donde está escrito se copia, por ley, con un hueco en el medio de cada renglón.",
    ganchoEn:
      "If you have prayed and felt no answer, the Torah has a technical word for that. And the verse does not end there: it ends with “I will see what their end will be” — which Ibn Ezra reads as “UNTIL I see.” The song in which it is written is copied, by law, with a gap in the middle of every line.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.97,
  },
  {
    // Toldot sigue a Haazinú en el orden de publicación de la serie (y abre
    // Bereshit en el ciclo de lectura). Se lee el Shabat 14 nov 2026 = 4 Kislev
    // 5787, y Génesis 25:19 es el PRIMER versículo de la parashá: el estudio
    // entero cuelga de la primera frase que se lee ese sábado.
    // Contenido escrito y verificado por el Sofer (2026-11-08).
    slug: "rostro-isaac",
    fecha: "2026-11-08",
    he: "קְלַסְתֵּר פָּנִים",
    titulo: "El rostro que la burla no pudo borrar",
    tituloFa: "چهره‌ای که ریشخند نتوانست پاکش کند",
    tituloEn: "The Face That Mockery Could Not Erase",
    gancho:
      "Isaac, el cincel de la oposición y la redundancia de Génesis 25:19. El primer versículo de Toldot dice lo mismo dos veces, y la Torá no gasta palabras. La tradición explica ese tartamudeo con un rostro — y de ese milagro hay tres versiones que no dicen lo mismo.",
    ganchoFa:
      "اسحاق، قلمِ مخالفت و تکرارِ پیدایش ۲۵:۱۹. نخستین آیهٔ تولدوت یک چیز را دو بار می‌گوید، و تورات واژه هدر نمی‌دهد. سنّت این لکنت را با یک چهره توضیح می‌دهد — و از آن معجزه سه روایت هست که یک چیز نمی‌گویند.",
    ganchoEn:
      "Isaac, the chisel of opposition, and the redundancy of Genesis 25:19. The opening verse of Toldot says the same thing twice, and the Torah wastes no words. Tradition explains that stammer with a face — and of that miracle there are three versions that do not agree.",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.98,
  },
  {
    // Segundo estudio del mismo Shabat (14 nov 2026, parashat Toldot): este NO
    // es la parashá como narración, es la PALABRA תּוֹלְדֹת. Por eso el slug es
    // "toldot-palabra" y no "toldot" a secas.
    // tituloFa/ganchoFa van VACÍOS a propósito —igual que sefer-yetzira—: el
    // estudio está solo en español y el Sofer aún no lo tradujo, así que tri()
    // muestra el español marcado como traducción pendiente. NO se generó farsi
    // automático. Inglés: omitido por la misma razón.
    slug: "toldot-palabra",
    fecha: "2026-11-11",
    numero: "840",
    he: "תּוֹלְדֹת",
    titulo: "La vav que se perdió",
    tituloFa: "",
    gancho:
      "Una palabra aparece 39 veces en el Tanaj, y trece de esas veces encabeza una genealogía: «estas son las toldot de…». De esos trece encabezados, dos están escritos completos. Uno está escrito vacío. A los otros diez les falta una letra. La tradición no trató eso como un detalle de escribas. Lo trató como una herida.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.99,
  },
  {
    // Estudio que vive ENTRE dos parashiot: la bendición es de Toldot (Gn 27) y
    // la huida es de Vayetzé (Gn 28:10 en adelante). El corazón es un jidush
    // original de Mardan Kadivar (el grano de trigo que debe enterrarse);
    // la cadena de letras jet–nun–tav es de Likutei Moharán, Torá 1.
    // tituloFa/ganchoFa van VACÍOS a propósito —igual que toldot-palabra—: el
    // estudio está solo en español y el Sofer aún no lo tradujo, así que tri()
    // muestra el español marcado como traducción pendiente. NO se generó farsi
    // automático. Inglés: omitido por la misma razón.
    slug: "grano-de-trigo",
    fecha: "2026-11-13",
    numero: "58",
    he: "חֵן",
    titulo: "La bendición que tuvo que enterrarse",
    tituloFa: "",
    gancho:
      "Yaakov recibió la bendición más grande de la Torá y tuvo que huir de su casa. Según el Talmud, estuvo treinta y seis años lejos de su padre, y se le cuentan veintidós.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.995,
  },
  {
    // Vayishlaj (Gn 32:4–36:43), Shabat 18 de Kislev 5787 = 28 nov 2026. El
    // estudio rastrea las OCHO tomas de Yaakov sobre la porción de Esav y
    // muestra que el expediente no se cierra tomando: se cierra en Vayishlaj.
    // Contenido escrito y verificado por el Sofer (23-nov-2026) y cotejado por
    // la gerencia; montado desde el markdown verificado (líneas 1–1062).
    // tituloFa/ganchoFa van VACÍOS a propósito —igual que toldot-palabra y
    // grano-de-trigo—: el estudio está solo en español y el Sofer aún no lo
    // tradujo, así que tri() muestra el español marcado como traducción
    // pendiente. NO se generó farsi automático. Inglés: omitido por lo mismo.
    slug: "porcion-de-esav",
    fecha: "2026-11-23",
    numero: "227",
    he: "בְּכֹרָה · בְּרָכָה",
    titulo: "El hermano que tomó ocho veces",
    tituloFa: "",
    gancho:
      "Yaakov siempre se queda con lo de su hermano: la primogenitura, la bendición, las ropas, la mujer, la tierra, el nombre, la tumba, la realeza. Una vez es una historia. Ocho veces es un patrón, y un patrón pide explicación.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.996,
  },
  {
    // Vayeshev (Gn 37:1–40:23), Shabat 25 de Kislev 5787 = 5 dic 2026. Sigue a
    // Vayishlaj en el orden de lectura. tituloFa/ganchoFa vacíos: solo español,
    // y tri() marca la traducción pendiente.
    slug: "palabra-22-canales",
    fecha: "2026-11-30",
    numero: "22",
    he: "וַיֵּשֶׁב",
    titulo: "La palabra que pasó por 22 canales para ser realizada",
    tituloFa: "",
    gancho:
      "Yaakov le pidió a su hijo Yosef una sola cosa: «tráeme de vuelta palabra». La palabra tardó veintidós años en volver, y en hebreo hay veintidós letras para decirla. Esta es la historia de lo que la retuvo y de lo que la dejó pasar.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.997,
  },
  {
    // Vayeshev (Gn 37:1–40:23), Shabat 25 de Kislev 5787 = 5 dic 2026. Segundo
    // estudio de la parashá: va justo después de palabra-22-canales. El 318 es
    // la cuenta de וישב y de אליעזר. tituloFa/ganchoFa vacíos: solo español,
    // y tri() marca la traducción pendiente.
    slug: "pena-y-rescate",
    fecha: "2026-12-02",
    numero: "318",
    he: "וישב",
    titulo: "La palabra que guarda una pena y un rescate",
    tituloFa: "",
    gancho:
      "La parashá empieza con «se asentó Yaakov». En el rollo, que no lleva vocales, las cuatro letras de «se asentó» también pueden decir «volvió» y «hizo volver». Están en la casa de Yaakov, en el regreso de Reuven al pozo y en el versículo del rescate de Lot.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.998,
  },
  {
    // Vayigash (Gn 44:18–47:27), Shabat 9 de Tevet 5787 = 19 dic 2026, víspera
    // del ayuno del 10 de Tevet. Va después de Miketz (fin-de-la-oscuridad,
    // orden 16.999 en su propia rama): 16.9995 no choca con él. Sin número: el
    // estudio no usa gematría. tituloFa/ganchoFa vacíos: solo español, y tri()
    // marca la traducción pendiente. La fecha es la del montaje; si se publica
    // otro día, se cambia al publicar.
    slug: "rostro-con-rostro",
    fecha: "2026-12-10",
    he: "פָּנִים בְּפָנִים",
    titulo: "De espaldas a rostro con rostro",
    tituloFa: "",
    gancho:
      "Antes de darse a conocer, Yosef llora tres veces: la primera, dándoles la espalda a sus hermanos; la segunda, encerrado en un cuarto; la tercera, sin poder contenerse, tan fuerte que lo oye todo Egipto. Vayigash es la parashá del encuentro cara a cara. El Zóhar ve en ella a dos reyes que se acercan, y la Cabalá del Arí enseña que lo que estuvo de espaldas se separa con bondad para poder mirarse rostro con rostro.",
    ganchoFa: "",
    serie: "parasha",
    color: "#8b6a3a",
    orden: 16.9995,
  },
  {
    // Estudio propio de קָטֹנְתִּי, nacido del de Vayishlaj y encargado por
    // Mardan el 24-nov-2026: la pequeñez leída como MEDICIÓN de una conciencia
    // contra lo Infinito. Cierra el enlace {{study:katonti}} que el estudio
    // padre publicaba sin página detrás. Escrito y verificado por el Sofer;
    // las cuatro conjugaciones del verbo y las citas nuevas, recontadas por la
    // gerencia antes de montar. Primer estudio escrito ya con la regla de voz
    // del 24-nov-2026 (ver CLAUDE.md): sin rótulos de grado y con todo el
    // hebreo glosado. tituloFa/ganchoFa vacíos a propósito: solo español.
    slug: "katonti",
    fecha: "2026-11-24",
    numero: "4",
    he: "קָטֹנְתִּי",
    titulo: "Me he vuelto pequeño",
    tituloFa: "",
    gancho:
      "En toda la Biblia hebrea el verbo «hacerse pequeño» se conjuga cuatro veces. Una sola vez lo dice un hombre de sí mismo, y es Yaakov en la orilla del río. Las otras tres no hablan de ningún hombre: dos dicen que lo que Dios regaló era poca cosa a los ojos de Dios, y la cuarta describe a un comerciante que achica la medida para robar.",
    ganchoFa: "",
    serie: "dos-filos",
    color: "#c9a43e",
    orden: 6.7,
  },
  {
    // בְּדִיקַת הַסַּכִּין — el tratado Julín, «lo común», y la melladura del
    // cuchillo de un carnicero medida con la vara del altar. Misma veta que
    // porcion-de-esav y katonti (los tres se cruzan en la noche del Yabok), y
    // va en la serie «Dos Filos» porque es exactamente su hilo: el mismo filo
    // corta o rasga, y la misma palabra verdadera cura o desgarra. No va en
    // "parasha" porque no es una parashá: es un tratado del Talmud, sin fecha
    // de Shabat. Escrito y verificado por el Sofer; montado desde el markdown
    // verificado (líneas 1–1164), sin tocar la sección de trabajo.
    // tituloFa/ganchoFa vacíos a propósito: solo español.
    slug: "inspeccion-del-cuchillo",
    fecha: "2026-11-25",
    numero: "12",
    he: "בְּדִיקַת הַסַּכִּין",
    titulo: "El filo que se prueba contra la carne",
    tituloFa: "",
    gancho:
      "Hay un tratado entero del Talmud —doce capítulos, del folio 2 al 142— dedicado a la carne que nunca va a subir a ningún altar. En su primer capítulo la ley dice que la melladura que invalida el cuchillo de un carnicero se mide exactamente igual que la melladura que invalida el altar del Templo: por lo que alcance a engancharse una uña. Y entonces hace la pregunta que nadie espera de un libro sobre comida, la hace dos veces y las dos veces se queda sin respuesta: ¿quién revisa a quien revisa?",
    ganchoFa: "",
    serie: "dos-filos",
    color: "#c9a43e",
    orden: 6.8,
  },
  // ── HUB de la serie "SHABAT" — índice de enseñanzas de Likutei Moharan ───────
  // La página /misterio/shabat es el índice; las enseñanzas viven en
  // /misterio/{slug} (p. ej. likutei-moharan-i-1) con serie "shabat".
  {
    slug: "shabat",
    fecha: "2026-06-19",
    he: "שַׁבָּת",
    titulo: "Shabbat — Enseñanzas de Likutei Moharan",
    tituloFa: "شبات — آموزش‌های لیکوتی موهاران",
    tituloEn: "Shabbat — Teachings of Likutei Moharan",
    gancho: "Cada viernes, una enseñanza del Rebbe Najman destilada para la entrada del Shabbat.",
    ganchoFa: "هر جمعه، یکی از آموزش‌های ربه نجمن برای ورودِ شبات.",
    ganchoEn: "Every Friday, one teaching of Rebbe Nachman distilled for the entrance of Shabbat.",
    serie: "shabat",
    color: "#e8945a",
    orden: 18,
  },
  // ── Serie "TIEMPOS SAGRADOS" (moadim) — el calendario del alma ──────────────
  {
    slug: "elul",
    fecha: "2026-08-28",
    he: "אֲנִי לְדוֹדִי וְדוֹדִי לִי",
    titulo: "Elul — Yo soy de mi Amado",
    tituloFa: "الول — من از آنِ محبوبم",
    tituloEn: "Elul — I Am My Beloved's",
    gancho:
      "El nombre del mes está escondido en un verso de amor: אֱלוּל son las iniciales de «Yo soy de mi Amado y mi Amado es mío». El mismo Cantar lo dice también al revés — y el orden decide quién da el primer paso.",
    ganchoFa:
      "نامِ این ماه در آیه‌ای عاشقانه پنهان است: אלול سرحرفِ «من از آنِ محبوبم و محبوبم از آنِ من» است. همان غزل، وارونه‌اش را هم می‌گوید — و ترتیب تعیین می‌کند چه کسی گامِ نخست را برمی‌دارد.",
    ganchoEn:
      "The name of the month is hidden inside a love verse: אֱלוּל is the acronym of “I am my beloved's and my beloved is mine.” The same Song also says it in reverse — and the order decides who takes the first step.",
    serie: "moadim",
    color: "#c9a43e",
    orden: 19,
  },
  {
    slug: "rincon-del-campo",
    fecha: "2026-10-28",
    he: "לֹא תְכַלֶּה פְּאַת שָׂדְךָ",
    titulo: "El rincón del campo — la ley que interrumpe las fiestas",
    tituloFa: "گوشهٔ کشتزار — قانونی که جشن‌ها را قطع می‌کند",
    tituloEn: "The Corner of the Field — The Law That Interrupts the Feasts",
    gancho:
      "La Torá enumera las fiestas del año en orden. Y de golpe, entre Shavuot y Rosh Hashaná, se detiene para hablar de un hombre con hambre. Rashi vio el corte hace novecientos años y preguntó por él; Kli Yakar le respondió que su respuesta no cierra.",
    ganchoFa:
      "تورات جشن‌های سال را به ترتیب برمی‌شمارد. و ناگهان، میان شاووعوت و روش هشانا، می‌ایستد تا از مردی گرسنه سخن بگوید. راشی نهصد سال پیش این گسست را دید و از آن پرسید؛ کلی یقار پاسخ داد که پاسخِ او کافی نیست.",
    ganchoEn:
      "The Torah lists the feasts of the year in order. Then, between Shavuot and Rosh Hashanah, it stops to speak of a hungry man. Rashi saw the break nine hundred years ago and asked about it; the Kli Yakar replied that his answer does not hold.",
    serie: "moadim",
    color: "#d9b26a",
    orden: 19.05,
  },
  {
    slug: "rosh-hashana",
    fecha: "2026-08-28",
    he: "הַיּוֹם הֲרַת עוֹלָם",
    titulo: "Rosh Hashaná — el juicio vestido de blanco",
    tituloFa: "روش هشانا — داوری در جامهٔ سپید",
    tituloEn: "Rosh Hashanah — The Judgment Dressed in White",
    gancho:
      "Todo acusado que sabe que hoy lo juzgan se viste de negro. Este pueblo hace lo contrario: se viste de blanco y come manjares. No es inconsciencia — es confianza.",
    ganchoFa:
      "هر متهمی که بداند امروز محاکمه می‌شود سیاه می‌پوشد. این قوم عکسِ آن می‌کند: سپید می‌پوشد و خوراکِ چرب می‌خورد. این بی‌خبری نیست — اعتماد است.",
    ganchoEn:
      "Anyone who knows they are being judged today dresses in black. This people does the opposite: it dresses in white and eats rich food. That is not obliviousness — it is trust.",
    serie: "moadim",
    color: "#e8c063",
    orden: 19.1,
  },
  {
    slug: "yom-kipur",
    fecha: "2026-08-28",
    he: "כִּי בַיּוֹם הַזֶּה יְכַפֵּר",
    titulo: "Yom Kipur — el día que ya perdona",
    tituloFa: "یوم کیپور — روزی که از پیش می‌بخشد",
    tituloEn: "Yom Kippur — The Day That Already Forgives",
    gancho:
      "El versículo no dice «por su ayuno se expiará»: dice «en ESTE DÍA». El ayuno no es el precio, es la consecuencia. Y hay algo que el día no cubre: lo que le debes a otra persona.",
    ganchoFa:
      "آیه نمی‌گوید «به سببِ روزهٔ شما»، می‌گوید «در این روز». روزه بها نیست، نتیجه است. و چیزی هست که این روز نمی‌پوشانَد: آنچه به دیگری بدهکاری.",
    ganchoEn:
      "The verse does not say “by your fast you shall be atoned”: it says “on THIS DAY.” The fast is not the price, it is the consequence. And there is one thing the day does not cover: what you owe another person.",
    serie: "moadim",
    color: "#dcdcdc",
    orden: 19.2,
  },
  {
    slug: "kol-nidrei",
    fecha: "2026-09-18",
    he: "כָּל נִדְרֵי",
    titulo: "Kol Nidrei — las palabras que se desatan",
    tituloFa: "کُل نیدره‌ی — کلماتی که گشوده می‌شوند",
    tituloEn: "Kol Nidrei — The Words That Are Untied",
    gancho:
      "El día más solemne del año no empieza rezando: empieza con un tribunal. Desata las promesas que te hiciste a ti mismo — y deja intacto, exactamente donde estaba, todo lo que le debes a otra persona.",
    ganchoFa:
      "سنگین‌ترین روزِ سال با دعا آغاز نمی‌شود: با یک دادگاه آغاز می‌شود. نذرهایی را که با خودت بسته‌ای می‌گشاید — و آنچه را به دیگری بدهکاری، دست‌نخورده و دقیقاً همان‌جا که بود، باقی می‌گذارد.",
    ganchoEn:
      "The most solemn day of the year does not open with a prayer: it opens with a court. It unties the promises you made to yourself — and leaves untouched, exactly where it was, everything you owe another person.",
    serie: "moadim",
    color: "#b8c7dc",
    orden: 19.25,
  },
  {
    slug: "sucot",
    fecha: "2026-08-28",
    he: "בַּסֻּכֹּת תֵּשְׁבוּ",
    titulo: "Sucot — el techo que deja ver las estrellas",
    tituloFa: "سوکوت — سقفی که ستارگان از آن پیداست",
    tituloEn: "Sukkot — The Roof That Lets You See the Stars",
    gancho:
      "Cuatro días después del día más solemne del año, la Torá manda salir de casa y vivir en una choza con el techo agujereado. El Arizal lo dice sin rodeos: esa luz que rodea es el abrazo.",
    ganchoFa:
      "چهار روز پس از سنگین‌ترین روزِ سال، تورات فرمان می‌دهد از خانه بیرون بیا و در کلبه‌ای با سقفِ سوراخ زندگی کن. آری‌زال بی‌پرده می‌گوید: آن نورِ گرداگرد، همان آغوش است.",
    ganchoEn:
      "Four days after the most solemn day of the year, the Torah commands you to leave your house and live in a hut with holes in the roof. The Arizal says it plainly: that surrounding light is the embrace.",
    serie: "moadim",
    color: "#8fbf7a",
    orden: 19.3,
  },
  {
    slug: "shmini-atzeret",
    fecha: "2026-08-28",
    he: "קָשָׁה עָלַי פְּרֵדַתְכֶם",
    titulo: "Shminí Atzéret — quédate un día más",
    tituloFa: "شمینی عصرت — یک روز دیگر بمان",
    tituloEn: "Shemini Atzeret — Stay One More Day",
    gancho:
      "Siete días con setenta toros por las setenta naciones. Después, un octavo día con un solo toro y ninguna mitzvá propia: solo quedarse. «Me es difícil despedirme de ustedes».",
    ganchoFa:
      "هفت روز با هفتاد گاو برای هفتاد ملت. سپس روزی هشتم با یک گاو و بی‌هیچ فرمانِ ویژه: تنها ماندن. «جداییِ شما بر من دشوار است».",
    ganchoEn:
      "Seven days with seventy bulls for the seventy nations. Then an eighth day with a single bull and no commandment of its own: just staying. “Your parting is hard for Me.”",
    serie: "moadim",
    color: "#c98fd0",
    orden: 19.4,
  },
  {
    slug: "januca",
    fecha: "2026-08-28",
    he: "נֵס פַּךְ הַשֶּׁמֶן",
    titulo: "Janucá — el milagro del primer día",
    tituloFa: "حنوکا — معجزهٔ روزِ نخست",
    tituloEn: "Chanukah — The Miracle of the First Day",
    gancho:
      "Había aceite para un día y ardió ocho. Entonces el milagro duró siete, no ocho: el primer día ardió por razones naturales. ¿Por qué la fiesta dura ocho?",
    ganchoFa:
      "روغن یک روز بود و هشت روز سوخت. پس معجزه هفت روز بود، نه هشت: روزِ نخست به دلایلِ طبیعی سوخت. پس چرا عید هشت روز است؟",
    ganchoEn:
      "There was oil for one day and it burned for eight. So the miracle lasted seven, not eight: on the first day it burned for perfectly natural reasons. Why then is the festival eight days long?",
    serie: "moadim",
    color: "#e8b03a",
    orden: 19.5,
  },
  {
    slug: "tu-bishvat",
    fecha: "2026-08-28",
    he: "רֹאשׁ הַשָּׁנָה לָאִילָן",
    titulo: "Tu BiShvat — la savia que sube antes de que se vea nada",
    tituloFa: "تو بیشواط — شیره‌ای که پیش از دیده‌شدن بالا می‌آید",
    tituloEn: "Tu BiShvat — The Sap That Rises Before Anything Shows",
    gancho:
      "La fiesta más humilde del calendario: no es bíblica, no tiene liturgia y empezó siendo un tecnicismo tributario. En pleno invierno, cuando el árbol parece muerto, algo ya empezó por dentro.",
    ganchoFa:
      "فروتن‌ترین عیدِ گاه‌شمار: نه کتابی است، نه دعایی ویژه دارد، و آغازش یک نکتهٔ مالیاتی بود. در دلِ زمستان، آنگاه که درخت مرده می‌نماید، چیزی از درون آغاز شده است.",
    ganchoEn:
      "The humblest festival in the calendar: not biblical, no liturgy of its own, and it began as a tax technicality. In deep winter, when the tree looks dead, something has already begun inside.",
    serie: "moadim",
    color: "#7fb069",
    orden: 19.6,
  },
  {
    slug: "purim",
    fecha: "2026-08-28",
    he: "וְאָנֹכִי הַסְתֵּר אַסְתִּיר",
    titulo: "Purim — el Nombre que no aparece",
    tituloFa: "پوریم — نامی که هرگز نمی‌آید",
    tituloEn: "Purim — The Name That Never Appears",
    gancho:
      "Diez capítulos, ciento sesenta y siete versículos, y ni una sola vez el Nombre de Dios. Es el único libro del Tanaj donde eso ocurre — y no es un descuido: es la tesis del libro.",
    ganchoFa:
      "ده باب، صد و شصت و هفت آیه، و حتی یک بار نامِ خدا نیامده. تنها کتابِ تنخ که چنین است — و این غفلت نیست: همان پیامِ کتاب است.",
    ganchoEn:
      "Ten chapters, one hundred sixty-seven verses, and not once the Name of God. It is the only book in the Tanakh where that happens — and it is no oversight: it is the book's thesis.",
    serie: "moadim",
    color: "#c76b98",
    orden: 19.7,
  },
  {
    // Estudio del goral. Va junto a Purim porque su materia es la suerte de
    // Hamán (Ester 3:7 · 9:24), pero su eje cruza el calendario entero: el mes
    // que rechazó la suerte es Tishrei, por el mérito del Kipur (Ester Rabá
    // 7:11). De ahí que su umbral enlace a la vez con /misterio/purim y con
    // /misterio/yom-kipur.
    // NACE DE UN JIDUSH PROPIO DE MARDAN KADIVAR (la lectura del dado: el
    // complemento a 7 de אגג). El rotulado va VISIBLE en la página — aviso de
    // apertura, párrafo de רֶמֶז y nota de autor tras la חֲתִימָה — y NO en
    // letra chica. Expediente del Sofer: ~/jashmal-produccion/goral-agag-david/
    // FUENTES-VERIFICADAS.md (2026-09-19).
    // NO entra por Vaikrá 16 ni por los machos cabríos (línea roja acatada).
    slug: "goral-agag-david",
    fecha: "2026-09-20",
    he: "הַגּוֹרָל",
    titulo: "El goral — Agag y David",
    tituloFa: "گورال — اَگاگ و داوود",
    tituloEn: "The Goral — Agag and David",
    gancho:
      "El exterminio de un pueblo entero no se decidió en una reunión: se sorteó. Y el que echó esa suerte venía de la casa del único rey de Amalek al que un rey de Israel perdonó la vida. El Talmud lo dice sin rodeos: porque Shaúl no mató a Agag, de él nació Hamán.",
    ganchoFa:
      "نابودیِ یک قوم در جلسه‌ای تصمیم گرفته نشد: قرعه‌کشی شد. و آن که قرعه را انداخت، از خاندانِ تنها پادشاهِ عمالیق بود که پادشاهی از اسرائیل جانش را بخشید. تلمود بی‌پرده می‌گوید: چون شائول اَگاگ را نکشت، هامان از او زاده شد.",
    ganchoEn:
      "The extermination of an entire people was not decided in a meeting: it was drawn by lot. And the man who cast that lot came from the house of the one king of Amalek whom a king of Israel spared. The Talmud says it plainly: because Saul did not kill Agag, Haman was born from him.",
    serie: "moadim",
    color: "#b07840",
    orden: 19.75,
  },
  {
    slug: "pesaj",
    fecha: "2026-08-28",
    he: "דּוֹדִי לִי וַאֲנִי לוֹ",
    titulo: "Pésaj — Mi Amado es mío",
    tituloFa: "پسح — محبوبم از آنِ من است",
    tituloEn: "Passover — My Beloved Is Mine",
    gancho:
      "Elul lleva el nombre del verso en que YO empiezo. Pésaj es su espejo exacto: se sale de noche, a las prisas, con la masa sin fermentar — porque no había mérito que esperar. Aquí empieza Él.",
    ganchoFa:
      "الول نامِ آیه‌ای را دارد که در آن مَن آغاز می‌کنم. پسح آینهٔ دقیقِ آن است: شبانه، شتابان، با خمیری که ور نیامد — چون شایستگی‌ای در کار نبود. اینجا او آغاز می‌کند.",
    ganchoEn:
      "Elul is named for the verse in which I take the first step. Passover is its exact mirror: they leave by night, in haste, with dough that never rose — because there was no merit to wait for. Here He begins.",
    serie: "moadim",
    color: "#d4783a",
    orden: 19.8,
  },
  {
    slug: "lag-baomer",
    fecha: "2026-08-28",
    he: "הִילּוּלָא דְּרִבִּי שִׁמְעוֹן",
    titulo: "Lag BaOmer — la boda del día treinta y tres",
    tituloFa: "لگ بعومر — عروسیِ روزِ سی‌وسوم",
    tituloEn: "Lag BaOmer — The Wedding of the Thirty-Third Day",
    gancho:
      "En medio de siete semanas de duelo hay un día de hogueras y cantos. Y la razón es una muerte: el día en que murió Rabí Shimón bar Yojai se llama «boda», no funeral.",
    ganchoFa:
      "در میانِ هفت هفته سوگ، روزی هست پر از آتش و آواز. و سببش یک مرگ است: روزِ درگذشتِ ربی شیمعون بار یوحای را «عروسی» می‌خوانند، نه سوگ.",
    ganchoEn:
      "In the middle of seven weeks of mourning there is one day of bonfires and singing. And the reason is a death: the day Rabbi Shimon bar Yochai died is called a “wedding,” not a funeral.",
    serie: "moadim",
    color: "#e07a5f",
    orden: 19.9,
  },
  {
    slug: "shavuot",
    fecha: "2026-08-28",
    he: "וּסְפַרְתֶּם לָכֶם",
    titulo: "Shavuot — la fiesta sin fecha",
    tituloFa: "شاووعوت — عیدی بی‌تاریخ",
    tituloEn: "Shavuot — The Festival With No Date",
    gancho:
      "Busca en la Torá el día de Shavuot y no lo encontrarás. A Pésaj, a Yom Kipur y a Sucot les pone fecha. A esta no: dice que la cuentes. Hay que contarla para que exista.",
    ganchoFa:
      "در تورات به دنبالِ تاریخِ شاووعوت بگرد، نمی‌یابی. برای پسح، یوم کیپور و سوکوت تاریخ می‌گذارد. برای این یکی نه: می‌گوید بشمار. باید شمرده شود تا باشد.",
    ganchoEn:
      "Look in the Torah for the date of Shavuot and you will not find it. Passover, Yom Kippur and Sukkot all get a date. This one does not: it says count. You have to count it for it to exist.",
    serie: "moadim",
    color: "#e3c567",
    orden: 19.95,
  },
  {
    slug: "tisha-beav",
    fecha: "2026-08-28",
    he: "אֵיכָה יָשְׁבָה בָדָד",
    titulo: "Tishá BeAv — la ruina y la semilla",
    tituloFa: "تیشعا بِآو — ویرانی و بذر",
    tituloEn: "Tisha B'Av — The Ruin and the Seed",
    gancho:
      "El día más triste del calendario, y no hay manera honesta de suavizarlo. Y sin embargo la tradición pone en esa misma fecha el nacimiento del Mashíaj: no después de la destrucción — el día de la destrucción.",
    ganchoFa:
      "اندوهبارترین روزِ گاه‌شمار، و راهی صادقانه برای سبک‌کردنش نیست. با این حال سنت، تولدِ ماشیح را در همان تاریخ می‌نهد: نه پس از ویرانی — در روزِ ویرانی.",
    ganchoEn:
      "The saddest day in the calendar, and there is no honest way to soften it. And yet tradition places the birth of the Mashiach on that very date: not after the destruction — on the day of the destruction.",
    serie: "moadim",
    color: "#8a8f98",
    orden: 19.96,
  },
];

export function getMisterio(slug: string): Misterio | undefined {
  return MISTERIOS.find((m) => m.slug === slug);
}

export const MISTERIOS_ORDENADOS = [...MISTERIOS].sort((a, b) => a.orden - b.orden);
