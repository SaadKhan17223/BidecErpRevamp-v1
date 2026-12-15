import { VisualDefs } from "@/components/visuals/iso";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import "@/styles/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ActionBar } from "@/components/layout/ActionBar";
import { PreviewBar } from "@/components/layout/PreviewBar";
import { fontVariables } from "@/fonts";
import { dirOf, isLocale, LOCALES } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { setRenderLocale } from "@/i18n/render-locale";
import { getGlobal, isPreview } from "@/lib/cms";
import { serverURL } from "@/lib/paths";
import { graph, organizationLd, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollFx } from "@/components/experience/ScrollFx";
import { KitRuntime } from "@/components/kit/KitRuntime";

/**
 * Design kit (tasteskill) wiring. The brand tokens go through the kit's own
 * `start.mjs brand` (the client's colours and Manrope), the fonts stay
 * self-hosted through next/font. Head scripts, in the kit's order:
 *  - m-enter: the hero's words wait for motion.js (700 ms fallback)
 *  - mo-js:   the dealt moments' guard (2.5 s fallback)
 */
const KIT_TOKENS = `:root{--p-bg:#f7f7f2;--p-surface:#ecede8;--p-ink:#202522;--p-muted:#5f6764;--p-accent:#66907c;--p-accent-ink:#111111;--p-action:#66907c;--p-action-ink:#111111;--p-inv-bg:#202522;--p-inv-surface:#2c312e;--p-inv-ink:#f7f7f2;--p-inv-muted:#9ea09c;--p-inv-accent:#729b88;--p-inv-accent-ink:#111111;--p-inv-action:#729b88;--p-inv-action-ink:#111111;--font-display:var(--font-manrope),system-ui,sans-serif;--font-text:var(--font-manrope),system-ui,sans-serif;--font-mono:var(--font-plex-mono),ui-monospace,Menlo,monospace;--display-weight:500;--display-tracking:-0.035em;--display-tracking-xl:-0.045em;--ly-scale:0.97}@media (max-width:639px){:root{--ly-scale:0.86}}:root:lang(ar){--font-display:var(--font-plex-arabic),var(--font-manrope),system-ui,sans-serif;--font-text:var(--font-plex-arabic),var(--font-manrope),system-ui,sans-serif}`;
const HEAD = `document.documentElement.classList.add('m-enter','mo-js');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)`;

// No `dynamicParams = false` here: it also applies to every page below, so content published after a build would 404 until the next build. Unknown locales are refused in the layout (isLocale → notFound).
export const dynamicParams = true;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: "#f7f7f2",
  colorScheme: "light",
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const settings = await getGlobal("site-settings", locale);
  return {
    metadataBase: new URL(serverURL()),
    title: {
      default: settings.siteName,
      template: `%s${settings.defaultSeo?.titleSuffix ?? " | BidecERP"}`,
    },
    description: settings.defaultSeo?.description ?? undefined,
  };
}

/**
 * Root layout for the public site. English is served at the root and Arabic
 * under /ar (proxy.ts rewrites unprefixed paths to /en internally). Arabic is
 * only public once "Publish the Arabic site" is ticked in Site settings.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRenderLocale(locale);
  const [settings, preview] = await Promise.all([
    getGlobal("site-settings", locale),
    isPreview(),
  ]);
  if (locale === "ar" && !settings.arabicPublic && !preview) notFound();
  const t = ui(locale);

  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={fontVariables}
      data-type="software"
      data-radius="soft"
      data-ground="sage"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        {/* the UI fragments' own CSS, so a fragment is drawn before its script runs */}
        <link rel="stylesheet" href="/assets/ui/window/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/checklist/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/notify/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/files/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/toggles/fragment.css" />
        <style dangerouslySetInnerHTML={{ __html: KIT_TOKENS }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD }} />
        {/* the grounds' page tokens before the first paint, as the kit requires (plain, not deferred) */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body>
        <LocaleProvider locale={locale}>
          <VisualDefs />
          <Header locale={locale} />
          {preview && <PreviewBar t={t} />}
          <main id="top">{children}</main>
          <Footer locale={locale} />
          {/* the phone bar: system.js shows it once the hero's button has scrolled away */}
          {settings.closingCta?.link && <ActionBar locale={locale} />}
          <JsonLd
            data={graph(organizationLd(settings), websiteLd(settings, locale))}
          />
          <KitRuntime />
          <ScrollFx />
        </LocaleProvider>
      </body>
    </html>
  );
}
