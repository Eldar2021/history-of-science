"use client";

import { useTranslations } from "next-intl";

/**
 * Shown the moment an admin link is clicked, while the server renders the next page.
 * A client component so it needs no request data (the layout already provides the messages).
 */
export default function AdminLoading() {
  const t = useTranslations("admin");
  return (
    <div role="status" aria-live="polite" className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-[5.5rem]">
      <span className="sr-only">{t("loading")}</span>
      <div aria-hidden className="animate-pulse space-y-4">
        <div className="h-8 w-1/3 rounded-lg bg-elevated" />
        <div className="h-24 rounded-lg bg-elevated/60" />
        <div className="h-24 rounded-lg bg-elevated/60" />
        <div className="h-24 rounded-lg bg-elevated/40" />
      </div>
    </div>
  );
}
