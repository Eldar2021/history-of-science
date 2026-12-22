import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/i18n/formatYear";
import { formatYear, formatYearRangeParts } from "@/lib/i18n/formatYear";
import { parseInline } from "@/lib/content/markdown";
import { imageProps, opensWithImage } from "@/lib/media";
import { SparkMark } from "@/components/Sky";
import { Markdown } from "@/components/content/Markdown";
import type { EventDetail as Detail, LinkedEvent } from "@/lib/queries/types";

type Props = {
  event: Detail;
  locale: Locale;
  /** h1 on the full page, h2 inside the panel (the timeline page owns h1 there). */
  headingLevel?: "h1" | "h2";
  /** id for aria-labelledby on the panel dialog. */
  headingId?: string;
};

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) =>
        part.type === "strong" ? <strong key={i}>{part.text}</strong>
        : part.type === "em" ? <em key={i}>{part.text}</em>
        : <span key={i}>{part.text}</span>,
      )}
    </>
  );
}

function LinkedList({ items, locale }: { items: LinkedEvent[]; locale: Locale }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((l) => (
        <li key={l.slug} className="knot">
          {/* replace: hopping between linked events keeps the panel one history entry deep, so Back/Esc closes it. */}
          <Link href={`/event/${l.slug}`} replace className="group block rounded-md border border-line bg-elevated px-4 py-3 transition hover:border-era/60 hover:bg-raised">
            <span className="block font-display text-small tabular text-era">{formatYear(l.year, "exact", locale)}</span>
            <span className="mt-0.5 block font-display text-title text-primary">{l.title}</span>
            {l.note && <span className="mt-1 block text-small text-secondary">{l.note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The event detail: the same component on the full page and inside the panel. */
export async function EventDetail({ event, locale, headingLevel = "h1", headingId }: Props) {
  const [t, tLocales] = await Promise.all([getTranslations("event"), getTranslations("locales")]);
  const Heading = headingLevel;
  // Section headings sit one level under the title (heading order matters for screen readers and Lighthouse).
  const Sub = headingLevel === "h1" ? "h2" : "h3";
  const year = formatYearRangeParts(event.year, event.year_end, event.precision, locale);

  return (
    <article className="text-primary" style={event.era ? ({ "--era-hue": `var(--era-${event.era.slug})` } as React.CSSProperties) : undefined}>
      <header>
        {event.era && <p className="flex items-center gap-2.5 font-display text-small text-era"><span aria-hidden className="h-px w-8 bg-current opacity-70" />{event.era.name}</p>}
        <time title={year.eraNote ?? undefined} className="mt-3 block font-display tabular">
          {year.qualifier && <span className="block text-body italic text-muted">{year.qualifier}</span>}
          <span className={`year-light block leading-[1.1] tracking-tight ${
            headingLevel === "h2" || year.value.length > 9 ? "text-[clamp(2.5rem,9vw,3.5rem)]" : "text-[clamp(3.5rem,15vw,7rem)]"
          }`}>{year.value}</span>
        </time>
        <Heading id={headingId} className={`mt-3 text-balance font-display leading-tight ${headingLevel === "h1" ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{event.title}</Heading>
        <p className="mt-4 text-lg leading-relaxed text-secondary">{event.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {event.disciplines.map((d) => (
            <span key={d.slug} className="inline-flex items-center gap-1.5 rounded-pill bg-raised px-2.5 py-1 text-label uppercase tracking-wider text-secondary">
              <span aria-hidden className="h-[7px] w-[7px] rounded-full" style={{ background: `var(--discipline-${d.slug})` }} />
              {d.name}
            </span>
          ))}
          {event.is_fallback && (
            <span className="rounded-pill border border-line px-2.5 py-1 text-label text-muted">
              {t("notTranslated", { locale: tLocales(locale) })}
            </span>
          )}
          {event.translation_status === "machine" && (
            <span className="rounded-pill border border-line px-2.5 py-1 text-label text-muted">{t("machineTranslated")}</span>
          )}
        </div>
      </header>

      {/* Many bodies open with the cover picture itself; showing it twice in a row reads as a mistake. */}
      {event.image_path && !opensWithImage(event.body, event.image_path) && (
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...imageProps(event.image_path)}
            alt=""
            className="w-full rounded-image"
            fetchPriority="high"
          />
          {event.image_credit && (
            <figcaption className="mt-1.5 text-label text-muted">
              {event.image_source_url ? (
                <a href={event.image_source_url} className="underline underline-offset-2" rel="noopener">
                  {t("imageCredit", { credit: event.image_credit, license: event.image_license ?? "" })}
                </a>
              ) : t("imageCredit", { credit: event.image_credit, license: event.image_license ?? "" })}
            </figcaption>
          )}
        </figure>
      )}

      {event.body && <Markdown source={event.body} headingLevel={Sub} className="story mt-8 space-y-4 text-primary" />}

      {event.why_it_matters && (
        <section className="reveal mt-10 rounded-lg border border-era/30 bg-[color-mix(in_srgb,var(--era-hue)_9%,var(--bg-elevated))] px-5 py-5 sm:px-6">
          <Sub className="text-label uppercase tracking-wider text-era">{t("whyItMatters")}</Sub>
          <p className="mt-2 text-[1.0625rem] leading-relaxed"><Inline text={event.why_it_matters} /></p>
        </section>
      )}
      {event.if_you_were_there && (
        <section className="reveal lantern mt-4 rounded-lg border border-line px-5 py-5 sm:px-6">
          <Sub className="text-label uppercase tracking-wider text-spark">{t("ifYouWereThere")}</Sub>
          <p className="mt-2 font-display text-lg italic leading-relaxed text-secondary"><Inline text={event.if_you_were_there} /></p>
        </section>
      )}

      {/* The chain as a thread: what this stood on, this, and what then stood on it. */}
      {(event.builds_on.length > 0 || event.enabled.length > 0) && (
        <div className="thread mt-12 space-y-6">
          {event.builds_on.length > 0 && (
            <section className="reveal">
              <Sub className="text-label uppercase tracking-wider text-muted">{t("buildsOn")}</Sub>
              <LinkedList items={event.builds_on} locale={locale} />
            </section>
          )}
          <p className="knot knot-lit py-2.5 font-display text-title text-primary">
            <span className="mr-2 text-small text-era">{t("thisEvent")}</span>
            {event.title}
          </p>
          {event.enabled.length > 0 && (
            <section className="reveal">
              <Sub className="text-label uppercase tracking-wider text-muted">{t("enabled")}</Sub>
              <LinkedList items={event.enabled} locale={locale} />
            </section>
          )}
        </div>
      )}

      {event.people.length > 0 && (
        <section className="reveal mt-10">
          <Sub className="text-label uppercase tracking-wider text-muted">{t("people")}</Sub>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-body">
            {event.people.map((p) => (
              <li key={p.slug}>
                <span className="text-primary">{p.name}</span>
                {(p.birth_year || p.death_year) && (
                  <span className="ml-1.5 text-small tabular text-muted">
                    {p.birth_year ? formatYear(p.birth_year, "exact", locale) : t("unknownYear")} - {p.death_year ? formatYear(p.death_year, "exact", locale) : t("unknownYear")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {event.sources.length > 0 && (
        <section className="reveal mt-10">
          <Sub className="text-label uppercase tracking-wider text-muted">{t("sources")}</Sub>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-small text-secondary">
            {event.sources.map((s, i) => (
              <li key={i}>
                {s.url ? <a href={s.url} className="underline decoration-line underline-offset-4 hover:text-primary" rel="noopener">{s.title}</a> : s.title}
              </li>
            ))}
          </ol>
        </section>
      )}

      <p className="mt-8">
        <Link href={`/?event=${event.slug}`} className="inline-flex h-10 items-center gap-2 rounded-pill border border-line px-5 text-sm text-primary transition hover:border-era hover:text-spark">
          <SparkMark className="size-3 text-era" />
          {t("showOnGlobe")}
        </Link>
      </p>
    </article>
  );
}
