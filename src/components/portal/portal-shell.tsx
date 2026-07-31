import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";

const navItems = [
  { href: "/portal", label: "Resumen" },
  { href: "/portal/proyectos", label: "Mis proyectos" },
  { href: "/portal/documentos", label: "Documentos" },
  { href: "/portal/mensajes", label: "Mensajes" },
  { href: "/portal/facturas", label: "Facturas" },
];

export function PortalShell({
  children,
  userName,
}: {
  children: React.ReactNode;
  userName: string;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside>
          <p className="text-xs uppercase tracking-widest text-text-muted">Portal de cliente</p>
          <p className="mt-1 font-serif text-xl">{userName}</p>
          <nav aria-label="Navegación del portal" className="mt-8 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-3 py-2 text-sm hover:bg-background"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </Container>
    </div>
  );
}
