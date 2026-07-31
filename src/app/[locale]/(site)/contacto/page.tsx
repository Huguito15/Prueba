import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { business } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  return {
    title: t("title"),
    description: tCommon("twoBusinessDays"),
  };
}

export default async function ContactoPage() {
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: tNav("contacto") }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">{t("title")}</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">{tCommon("twoBusinessDays")}</p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl">{t("formTitle")}</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-10">
            <div>
              <h2 className="text-2xl">{t("directContact")}</h2>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li>
                  {tCommon("phone")}:{" "}
                  <a href={business.phoneHref} className="underline">
                    {business.phone}
                  </a>
                </li>
                <li>
                  {tCommon("whatsapp")}:{" "}
                  <a href={business.whatsappHref} className="underline">
                    {business.whatsapp}
                  </a>
                </li>
                <li>
                  {t("generalInquiries")}:{" "}
                  <a href={`mailto:${business.emailGeneral}`} className="underline">
                    {business.emailGeneral}
                  </a>
                </li>
                <li>
                  {t("newProjects")}:{" "}
                  <a href={`mailto:${business.emailProjects}`} className="underline">
                    {business.emailProjects}
                  </a>
                </li>
                <li>
                  {t("press")}:{" "}
                  <a href={`mailto:${business.emailPress}`} className="underline">
                    {business.emailPress}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl">{t("offices")}</h2>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {business.offices.map((office) => (
                  <div key={office.city}>
                    <p className="font-medium">{office.city}</p>
                    <p className="text-sm text-text-muted">{office.address}</p>
                    <p className="text-sm text-text-muted">{office.postalCode}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl">{t("hours")}</h2>
              <p className="mt-4 text-sm text-text-muted">{business.hours.weekdays}.</p>
              <p className="text-sm text-text-muted">{business.hours.friday}.</p>
              <p className="text-sm text-text-muted">{business.hours.weekend}.</p>
              <p className="mt-2 text-sm text-text-muted">{business.hours.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
