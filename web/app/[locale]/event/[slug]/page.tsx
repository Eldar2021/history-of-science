import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/formatYear";
import { formatYear } from "@/lib/i18n/formatYear";
import { getEventDetail } from "@/lib/queries/event";
import { routing } from "@/i18n/routing";
import { absolute, alternates } from "@/lib/site";
import { createAnonClient } from "@/lib/supabase/anon";
import { SiteHeader } from "@/components/SiteHeader";
import { HonestyBand } from "@/components/HonestyBand";
import { Sky } from "@/components/Sky";
import { EventDetail } from "@/components/event/EventDetail";

export const revalidate = 300;
// Published events are prerendered (fast LCP, no server round trip); new slugs render on demand
// and are then cached, and updateTag(event:slug) in the admin drops a stale page.
export const dynamicParams = true;

export async function generateStaticParams() {
  const { data } = await createAnonClient().from("events").select("slug").eq("status", "published").is("deleted_at", null);
  return (data ?? []).flatMap((e) => routing.locales.map((locale) => ({ locale, slug: e.slug })));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = await getEventDetail(slug, locale as Locale);
  if (!event) return {};
  const title = `${formatYear(event.year, event.precision, locale as Locale)} · ${event.title}`;
  return {
    title,
    description: event.summary,
    alternates: alternates(locale as Locale, `/event/${slug}`),
    openGraph: { type: "article", title, description: event.summary, locale, url: absolute(`/${locale}/event/${slug}`) },
  };
}

/** Direct URL (shared link, search): the same detail as the panel, as a full page. */
export default async function EventPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  setRequestLocale(raw);
  const locale = raw as Locale;
  const event = await getEventDetail(slug, locale);
  if (!event) notFound();

  return (
    <>
      {/* The bar said "Timeline" here, back when that was a page to go to. It is the home page
          now, and the wordmark already leads there (ADR-024). */}
      <SiteHeader />
      <main
        id="main"
        className="relative w-full flex-1 pb-20"
        style={event.era ? ({ "--era-hue": `var(--era-${event.era.slug})` } as React.CSSProperties) : undefined}
      >
        <div aria-hidden className="read-progress read-progress-page fixed inset-x-0 top-0 z-20" />
        <div aria-hidden className="event-aura absolute inset-x-0 top-0 h-[34rem]"><Sky /></div>
        <div className="relative mx-auto max-w-[43rem] px-5 pt-12 sm:pt-20">
          <EventDetail event={event} locale={locale} headingLevel="h1" />
        </div>
      </main>
      <HonestyBand event={{ slug: event.slug, year: event.year, precision: event.precision, title: event.title }} />
    </>
  );
}
