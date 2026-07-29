import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { business } from "@/lib/business";
import { services } from "@/modules/content/data/services";
import { NewsletterForm } from "@/components/marketing/newsletter-form";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer className="border-t border-border bg-charcoal text-warm-white">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-serif text-xl">
            AUREA <span className="text-stone">Habitat</span>
          </p>
          <p className="mt-4 max-w-xs text-sm text-stone">{t("description")}</p>
          <div className="mt-6 flex flex-col gap-1 text-sm">
            <a href={business.phoneHref} className="hover:text-terracotta">
              {business.phone}
            </a>
            <a href={business.whatsappHref} className="hover:text-terracotta">
              WhatsApp: {business.whatsapp}
            </a>
            <a
              href={`mailto:${business.emailGeneral}`}
              className="hover:text-terracotta"
            >
              {business.emailGeneral}
            </a>
          </div>
          <div className="mt-8 max-w-sm">
            <p className="text-sm text-stone">{t("newsletter")}</p>
            <NewsletterForm />
          </div>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-stone">
            {tNav("servicios")}
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicios/${s.slug}`}
                  className="text-warm-white/90 hover:text-terracotta"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-stone">
            {t("offices")}
          </h3>
          <ul className="mt-4 flex flex-col gap-4 text-sm">
            {business.offices.map((office) => (
              <li key={office.city}>
                <p className="font-medium">{office.city}</p>
                <p className="text-warm-white/80">{office.address}</p>
                <p className="text-warm-white/80">{office.postalCode}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-stone">
            {t("hours")}
          </h3>
          <p className="mt-4 text-sm text-warm-white/80">{t("hoursText")}</p>
          <p className="mt-1 text-sm text-warm-white/80">{t("hoursClosed")}</p>
          <h3 className="mt-6 text-xs font-medium uppercase tracking-widest text-stone">
            {t("zones")}
          </h3>
          <p className="mt-3 text-sm text-warm-white/80">
            {business.workZones.join(" · ")}
          </p>
        </div>
      </Container>

      <div className="border-t border-warm-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-stone sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. {t("rights")}
          </p>
          <nav aria-label={t("legal")} className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/aviso-legal" className="hover:text-terracotta">
              {t("avisoLegal")}
            </Link>
            <Link href="/privacidad" className="hover:text-terracotta">
              {t("privacidad")}
            </Link>
            <Link href="/cookies" className="hover:text-terracotta">
              {t("cookies")}
            </Link>
            <Link href="/accesibilidad" className="hover:text-terracotta">
              {t("accesibilidad")}
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
