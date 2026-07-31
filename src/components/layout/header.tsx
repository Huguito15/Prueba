"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { services } from "@/modules/content/data/services";
import { Menu } from "lucide-react";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session } = useSession();

  const navLinks = [
    { href: "/estudio", label: t("estudio") },
    { href: "/proyectos", label: t("proyectos") },
    { href: "/proceso", label: t("proceso") },
    { href: "/journal", label: t("journal") },
    { href: "/contacto", label: t("contacto") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <Link href="/" className="font-serif text-xl tracking-wide">
          AUREA <span className="text-terracotta-deep">Habitat</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 lg:flex"
        >
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-sm font-medium hover:text-terracotta-deep"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
            >
              {t("servicios")}
            </button>
            {servicesOpen ? (
              <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-4">
                <div className="grid grid-cols-2 gap-1 rounded-md border border-border bg-background p-4 shadow-lg">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/servicios/${service.slug}`}
                      className="rounded-sm p-3 text-sm hover:bg-surface"
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="block font-medium">{service.name}</span>
                      <span className="mt-1 block text-xs text-text-muted">
                        {service.shortDesc}
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/servicios"
                    className="col-span-2 mt-2 border-t border-border pt-3 text-center text-sm font-medium text-terracotta-deep"
                  >
                    {t("servicios")} →
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium hover:text-terracotta-deep ${
                pathname === link.href ? "text-terracotta-deep" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          {session?.user ? (
            <>
              <Button
                href={session.user.role === "ADMIN" || session.user.role === "MANAGER" ? "/admin" : "/portal"}
                variant="secondary"
                size="sm"
              >
                {t("portal")}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                Salir
              </Button>
            </>
          ) : (
            <Button href="/portal/login" variant="secondary" size="sm">
              {t("portal")}
            </Button>
          )}
          <Button href="/estimador" variant="terracotta" size="sm">
            {t("cta")}
          </Button>
        </div>

        <button
          className="p-2 lg:hidden"
          aria-label={t("openMenu")}
          onClick={() => setMobileOpen(true)}
        >
          <Menu aria-hidden className="h-6 w-6" />
        </button>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
