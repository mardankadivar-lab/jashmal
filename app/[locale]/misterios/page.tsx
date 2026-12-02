"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { MISTERIOS_ORDENADOS, type Misterio } from "@/lib/content/misterios";
import { tri } from "@/lib/i18n/i18nContent";
import type { Locale } from "@/i18n/routing";
import MisterioTutor from "@/components/MisterioTutor";
import MisterioLangToggle from "@/components/MisterioLangToggle";
import TranslationBadge from "@/components/TranslationBadge";

// ── Fechas ──────────────────────────────────────────────────────────────────
// Calendario GREGORIANO en los tres idiomas, a propósito: agrupamos por mes
// gregoriano, y en farsi el calendario persa parte esos meses por la mitad, así
// que el rótulo diría un mes y el grupo sería otro. Los dígitos sí salen en
// persa. Hora UTC fija para que el servidor y el navegador pinten lo mismo.
function tag(locale: Locale) {
  return locale === "fa" ? "fa-u-ca-gregory" : locale;
}
function fmtDia(locale: Locale, iso: string) {
  return new Intl.DateTimeFormat(tag(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
function fmtMes(locale: Locale, ym: string) {
  // Mes corto: los botones van en versalitas con mucho interletrado, y
  // "noviembre de 2026" los parte en cuatro filas en cuanto haya un año entero.
  return new Intl.DateTimeFormat(tag(locale), {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${ym}-01T00:00:00Z`));
}

// Meses que de verdad tienen enseñanzas, del más nuevo al más viejo.
const MESES_VISIBLES = 12;
const MESES = (() => {
  const cuenta = new Map<string, number>();
  for (const m of MISTERIOS_ORDENADOS) {
    const ym = m.fecha.slice(0, 7);
    cuenta.set(ym, (cuenta.get(ym) ?? 0) + 1);
  }
  return [...cuenta.entries()]
    .map(([ym, n]) => ({ ym, n }))
    .sort((a, b) => b.ym.localeCompare(a.ym));
})();
const MESES_CHIP = MESES.slice(0, MESES_VISIBLES);
const MESES_VIEJOS = MESES.slice(MESES_VISIBLES);
const ANTERIORES_N = MESES_VIEJOS.reduce((s, m) => s + m.n, 0);
const CORTE_VIEJO = MESES_CHIP.length ? MESES_CHIP[MESES_CHIP.length - 1].ym : "";

export default function MisteriosPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("misterios");
  const router = useRouter();
  const fa = locale === "fa";

  // "todo" | "AAAA-MM" | "anteriores"
  const [filtro, setFiltro] = useState<string>("todo");

  // Categorías (su rótulo viene del diccionario, no hardcodeado por idioma).
  const cats: { serie: string; key: "mashiaj" | "dosFilos" | "gematria" | "sanidad" | "ciencia" | "parasha" | "shabat" | "moadim"; he: string }[] = [
    { serie: "mashiaj", key: "mashiaj", he: "הַמָּשִׁיחַ" },
    { serie: "dos-filos", key: "dosFilos", he: "שְׁנֵי פִּיּוֹת" },
    { serie: "gematria", key: "gematria", he: "גִּימַטְרִיָּה" },
    { serie: "ciencia", key: "ciencia", he: "תּוֹרָה וּמַדָּע" },
    { serie: "sanidad", key: "sanidad", he: "רְפוּאָה" },
    { serie: "parasha", key: "parasha", he: "פָּרָשָׁה" },
    { serie: "shabat", key: "shabat", he: "שַׁבָּת" },
    { serie: "moadim", key: "moadim", he: "מוֹעֲדִים" },
  ];
  const catDe = new Map(cats.map((c) => [c.serie, c.key]));

  // Lo que se ve con el filtro puesto: del más nuevo al más viejo.
  const porFecha = useMemo(() => {
    if (filtro === "todo") return [];
    const toca = (m: Misterio) =>
      filtro === "anteriores" ? m.fecha.slice(0, 7) < CORTE_VIEJO : m.fecha.slice(0, 7) === filtro;
    return MISTERIOS_ORDENADOS.filter(toca).sort(
      (a, b) => b.fecha.localeCompare(a.fecha) || a.orden - b.orden
    );
  }, [filtro]);

  // Una sola tarjeta. En la vista por fecha lleva además su categoría, porque
  // ahí ya no hay encabezado de sección que lo diga.
  const tarjeta = (m: Misterio, conCategoria = false) => {
    const titulo = tri(locale, m.titulo, m.tituloFa, m.tituloEn);
    const gancho = tri(locale, m.gancho, m.ganchoFa, m.ganchoEn);
    const catKey = conCategoria && m.serie ? catDe.get(m.serie) : undefined;
    return (
      <button
        key={m.slug}
        onClick={() => router.push(`/misterio/${m.slug}`)}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-white/[0.02] p-6 text-start transition-all hover:border-gold/50 hover:bg-gold/[0.04]"
        style={{ minHeight: 200 }}
      >
        {/* Glow de fondo en hover */}
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle, ${m.color}33 0%, transparent 70%)` }}
        />

        {/* Número/gematría destacado */}
        {m.numero && (
          <span
            className="font-cinzel font-black leading-none"
            style={{ fontSize: "44px", color: m.color, textShadow: `0 0 18px ${m.color}66` }}
          >
            {m.numero}
          </span>
        )}

        {/* Hebreo central */}
        <span
          className="hebrew mt-2 text-2xl font-bold leading-tight"
          style={{ color: "#fdf4dd", textShadow: `0 0 14px ${m.color}88` }}
        >
          {m.he}
        </span>

        {/* Título + aviso honesto si aún no está en el idioma activo */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <h3 className="font-cinzel text-base font-bold tracking-wide" style={{ color: m.color }}>
            {titulo.value}
          </h3>
          {titulo.missing && <TranslationBadge available={titulo.available} />}
        </div>

        {/* Gancho */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted/90">
          {gancho.value}
        </p>

        {/* Pie: cuándo se publicó · (categoría) · leer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="flex flex-wrap items-center gap-2 text-xs text-muted/50">
            <time dateTime={m.fecha}>{fmtDia(locale, m.fecha)}</time>
            {catKey && (
              <>
                <span className="text-gold/25">·</span>
                <span className="text-gold/50">{t(`cat.${catKey}`)}</span>
              </>
            )}
          </span>
          <span className="font-cinzel text-xs text-gold/60 transition-colors group-hover:text-gold">
            {t("read")}
          </span>
        </div>
      </button>
    );
  };

  const chip = (activo: boolean) =>
    `rounded-full border px-4 py-1.5 font-cinzel text-xs tracking-wider transition-all ${
      activo
        ? "border-gold bg-gold/15 text-gold"
        : "border-gold/20 text-muted/70 hover:border-gold/50 hover:text-gold"
    }`;

  return (
    <div className="always-dark min-h-screen bg-ink" dir={fa ? "rtl" : "ltr"}>
      {/* Nav: regreso al inicio + acceso al estudio */}
      <nav className="sticky top-0 z-40 border-b border-gold/10 bg-ink/90 px-5 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-cinzel text-sm text-gold/70 transition-colors hover:text-gold"
          >
            <span>{fa ? "→" : "←"}</span>
            <span className="hebrew">חַשְׁמַל</span>
            <span>· Jashmal</span>
          </Link>
          <div className="flex items-center gap-3">
            <MisterioLangToggle />
            <button
              onClick={() => router.push("/estudio")}
              className="rounded-full border border-gold/30 px-4 py-1.5 font-cinzel text-xs uppercase tracking-widest text-gold transition-all hover:border-gold hover:bg-gold/10"
            >
              {t("startStudy")}
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-5 pb-24 pt-12">
      {/* Encabezado */}
      <div className="mb-12 text-center">
        <p className="hebrew mb-2 text-3xl text-gold/80" style={{ filter: "drop-shadow(0 0 10px rgba(201,164,62,0.4))" }}>
          סוֹדוֹת
        </p>
        <h1 className="font-cinzel text-2xl font-bold tracking-wide text-parchment sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {t("intro")}
        </p>
        {/* El hilo que los une: la paradoja — שְׁנֵי פִּיּוֹת */}
        <p className="mx-auto mt-3 max-w-md text-xs italic leading-relaxed text-gold/50">
          {t("thread")}
        </p>
      </div>

      {/* Filtro por fecha de publicación */}
      <div className="mb-12">
        <p className="mb-3 text-center font-cinzel text-[11px] uppercase tracking-[0.3em] text-gold/40">
          {t("filtro.label")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => setFiltro("todo")} className={chip(filtro === "todo")}>
            {t("filtro.todo")}
          </button>
          {MESES_CHIP.map(({ ym, n }) => (
            <button key={ym} onClick={() => setFiltro(ym)} className={chip(filtro === ym)}>
              {fmtMes(locale, ym)}
              <span className="ms-1.5 text-[10px] opacity-60">{n}</span>
            </button>
          ))}
          {ANTERIORES_N > 0 && (
            <button onClick={() => setFiltro("anteriores")} className={chip(filtro === "anteriores")}>
              {t("filtro.anteriores")}
              <span className="ms-1.5 text-[10px] opacity-60">{ANTERIORES_N}</span>
            </button>
          )}
        </div>
        {filtro !== "todo" && (
          <p className="mt-4 text-center text-xs text-muted/60">
            {t("filtro.cuenta", { n: porFecha.length })}
          </p>
        )}
      </div>

      {filtro === "todo" ? (
        /* Vista normal: misterios agrupados por categoría */
        cats.map((cat) => {
          const items = MISTERIOS_ORDENADOS.filter((m) => m.serie === cat.serie);
          if (items.length === 0) return null;
          return (
            <section key={cat.serie} className="mb-14">
              {/* Encabezado de categoría */}
              <div className="mb-5 flex items-center gap-3">
                <span className="hebrew text-lg text-gold/70">{cat.he}</span>
                <h2 className="font-cinzel text-sm font-bold uppercase tracking-[0.3em] text-gold/80">
                  {t(`cat.${cat.key}`)}
                </h2>
                <span className="h-px flex-1 bg-gold/15" />
              </div>

              {/* Rejilla de la categoría */}
              <div className="grid gap-5 sm:grid-cols-2">
                {items.map((m) => tarjeta(m))}
              </div>
            </section>
          );
        })
      ) : porFecha.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted/60">{t("filtro.vacio")}</p>
      ) : (
        /* Vista por fecha: una sola lista, de lo más nuevo a lo más viejo */
        <div className="grid gap-5 sm:grid-cols-2">
          {porFecha.map((m) => tarjeta(m, true))}
        </div>
      )}

      {/* Nota: más por venir */}
      <p className="mt-12 text-center font-cinzel text-xs uppercase tracking-widest text-muted/40">
        {t("more")}
      </p>

      {/* Tutor flotante */}
      <MisterioTutor />
      </main>
    </div>
  );
}
