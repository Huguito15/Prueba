"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useTranslations } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import { Link } from "@/i18n/navigation";
import { X } from "lucide-react";
import { services } from "@/modules/content/data/services";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("nav");
  const { data: session } = useSession();

  const links = [
    { href: "/estudio", label: t("estudio") },
    { href: "/servicios", label: t("servicios") },
    { href: "/proyectos", label: t("proyectos") },
    { href: "/proceso", label: t("proceso") },
    { href: "/estimador", label: t("estimador") },
    { href: "/journal", label: t("journal") },
    { href: "/contacto", label: t("contacto") },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/40 animate-fade-in" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-background p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-serif text-lg">
              AUREA Habitat
            </Dialog.Title>
            <Dialog.Close asChild>
              <button aria-label={t("close")} className="p-2">
                <X aria-hidden className="h-6 w-6" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label={t("menu")} className="mt-8 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="rounded-sm px-2 py-3 text-lg hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
            <p className="mt-4 px-2 text-xs uppercase tracking-widest text-text-muted">
              {t("servicios")}
            </p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                onClick={onClose}
                className="rounded-sm px-2 py-2 text-sm text-text-muted hover:bg-surface hover:text-foreground"
              >
                {s.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <div className="flex items-center justify-between gap-3">
              <LanguageSwitcher className="flex-1" />
              <ThemeToggle />
            </div>
            {session?.user ? (
              <>
                <Button
                  href={
                    session.user.role === "ADMIN" || session.user.role === "MANAGER"
                      ? "/admin"
                      : "/portal"
                  }
                  variant="secondary"
                  onClick={onClose}
                >
                  {t("portal")}
                </Button>
                <Button variant="ghost" onClick={() => signOut()}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Button href="/portal/login" variant="secondary" onClick={onClose}>
                {t("portal")}
              </Button>
            )}
            <Button href="/estimador" variant="terracotta" onClick={onClose}>
              {t("cta")}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
