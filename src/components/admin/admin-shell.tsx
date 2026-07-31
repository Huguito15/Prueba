import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/proyectos", label: "Proyectos" },
  { href: "/admin/clientes", label: "Clientes" },
  { href: "/admin/citas", label: "Citas" },
  { href: "/admin/contenido", label: "Contenido" },
  { href: "/admin/configuracion", label: "Configuración" },
];

export function AdminShell({
  children,
  userName,
  role,
}: {
  children: React.ReactNode;
  userName: string;
  role: string;
}) {
  return (
    <div className="min-h-screen bg-surface">
      <div className="border-b border-border bg-charcoal text-warm-white">
        <Container className="flex items-center justify-between py-4">
          <p className="font-serif text-lg">
            AUREA <span className="text-stone">Admin</span>
          </p>
          <p className="text-xs text-stone">
            {userName} · {role}
          </p>
        </Container>
      </div>
      <Container className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside>
          <nav aria-label="Navegación de administración" className="flex flex-col gap-1">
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
        <div className="min-w-0 rounded-sm bg-background p-8">{children}</div>
      </Container>
    </div>
  );
}
