import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CookieConsentBanner } from "@/components/layout/cookie-consent";
import { Preloader } from "@/components/layout/preloader";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { LocaleSync } from "@/components/layout/locale-sync";
import "../globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const SITE_DESCRIPTION =
  "Estudio de arquitectura, interiorismo y reformas integrales de alta gama en Barcelona, Madrid, Costa Brava, Baleares y Marbella.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "AUREA Habitat — Arquitectura, interiorismo y reformas integrales",
    template: "%s | AUREA Habitat",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: "AUREA Habitat",
    type: "website",
    locale: "es_ES",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    description: SITE_DESCRIPTION,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "AUREA Habitat",
  description: SITE_DESCRIPTION,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  telephone: "+34931842760",
  email: "hola@aureahabitat.es",
  areaServed: ["Barcelona", "Madrid", "Costa Brava", "Maresme", "Sitges", "Ibiza", "Mallorca", "Marbella"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Passeig de Gràcia, 88, 3.º 2.ª",
      addressLocality: "Barcelona",
      postalCode: "08008",
      addressCountry: "ES",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Calle de Velázquez, 34, 2.º",
      addressLocality: "Madrid",
      postalCode: "28001",
      addressCountry: "ES",
    },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* eslint-disable-next-line react/no-danger */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Preloader />
            <LocaleSync />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-charcoal focus:px-4 focus:py-2 focus:text-warm-white"
            >
              Saltar al contenido principal
            </a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
            <CookieConsentBanner />
            <WhatsAppFab />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
