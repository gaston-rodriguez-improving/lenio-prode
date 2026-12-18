"use client";

import { useLocale, useSetLocale } from "@/locale";
import { SUPPORTED_LOCALES } from "@/locale/shared";
import { PlainButton } from "@demo/design-system";
import { className } from "@/utils/classname";

interface LocaleSelectProps {}

// Cookie-based locale switcher. Writes the locale cookie via the LocaleProvider
// and refreshes so server-rendered parts follow. URLs are unchanged.
export function LocaleSelect(props: LocaleSelectProps) {
  const current = useLocale();
  const setLocale = useSetLocale();

  return (
    <div className="mr-auto flex text-white select-none">
      {SUPPORTED_LOCALES.map((locale, i, arr) => (
        <div key={locale}>
          <PlainButton
            className={className(
              "text-white p-1 cursor-pointer",
              locale === current ? "bg-[#00000033]" : "hover:bg-[#00000033]"
            )}
            onClick={() => setLocale(locale)}
          >
            {locale.toLocaleUpperCase()}
          </PlainButton>
          <span className="text-white p-1">{arr.length > i + 1 ? "|" : ""}</span>
        </div>
      ))}
    </div>
  );
}
