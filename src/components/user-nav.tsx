import { Link, useRouterState } from "@tanstack/react-router";
import { House, Map, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Inicio", icon: House },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/perfil", label: "Perfil", icon: UserRound },
] as const;

export function UserNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <nav className="user-bottom-nav" aria-label="Navegación principal">
      <div className="user-bottom-nav-inner">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={cn("user-nav-item", active && "user-nav-item-active")} aria-current={active ? "page" : undefined}>
              <Icon size={21} strokeWidth={active ? 2.6 : 2} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function UserPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("min-h-screen pb-28", className)}>{children}<UserNav /></div>;
}
