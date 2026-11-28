import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Coffee, Heart, LogOut, MapPin, Settings2, UserRound } from "lucide-react";
import { useState } from "react";
import { Brand } from "@/components/brand";
import { Button, buttonVariants } from "@/components/button";
import { UserPage } from "@/components/user-nav";
import { places } from "@/data/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [
    { title: "Tu perfil · Coworks Coffee" },
    { name: "description", content: "Tus visitas, aportes y lugares favoritos para trabajar en CABA." },
    { property: "og:title", content: "Tu perfil de Coworks Coffee" },
    { property: "og:description", content: "Cada check-in ayuda a otra persona a trabajar mejor." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProfilePage,
});

function ProfilePage() {
  const [loggedIn, setLoggedIn] = useState(true);
  const favorite = places[0]!;
  return (
    <UserPage>
      <header className="app-shell flex h-20 items-center justify-between"><Brand compact />{loggedIn && <button className="grid size-10 place-items-center rounded-full bg-card shadow-sm" aria-label="Configuración"><Settings2 size={18} /></button>}</header>
      <main className="app-shell max-w-2xl py-5">
        {loggedIn ? <>
          <section className="text-center"><div className="relative mx-auto grid size-24 place-items-center rounded-[30px] bg-sun text-3xl font-extrabold text-sun-foreground">MG<span className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-4 border-background bg-success text-success-foreground"><BadgeCheck size={16} /></span></div><h1 className="mt-5 text-3xl font-extrabold tracking-[-0.055em]">Hola, Martina</h1><p className="mt-2 text-sm text-muted-foreground">Tu último check-in fue hoy en Casa Lumbre.</p></section>
          <section className="mt-8 grid grid-cols-3 gap-3">{[{ value: "12", label: "Check-ins" }, { value: "8", label: "Aportes" }, { value: "4", label: "Favoritos" }].map((stat) => <div key={stat.label} className="rounded-[22px] border border-border bg-card p-4 text-center shadow-card"><p className="text-2xl font-extrabold">{stat.value}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{stat.label}</p></div>)}</section>
          <section className="mt-8"><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold tracking-tight">Tu favorito</h2><Heart size={18} className="text-primary" fill="currentColor" /></div><Link to="/lugar/$placeId" params={{ placeId: favorite.id }} className="mt-4 flex gap-4 rounded-[24px] border border-border bg-card p-4 shadow-card"><img src={favorite.image} alt="" className="h-24 w-24 rounded-2xl object-cover" /><div className="flex flex-1 flex-col justify-center"><p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{favorite.neighborhood}</p><h3 className="mt-1 text-lg font-extrabold">{favorite.name}</h3><p className="mt-2 flex items-center gap-1 text-xs font-semibold text-muted-foreground"><MapPin size={13} /> A {favorite.walkingMinutes} min de vos</p></div><ArrowRight className="self-center" size={18} /></Link></section>
          <section className="mt-8 rounded-[24px] bg-coffee p-6 text-coffee-foreground"><Coffee size={24} className="text-sun" /><h2 className="mt-4 text-xl font-extrabold">Tus datos tienen impacto</h2><p className="mt-2 text-sm leading-6 opacity-75">Gracias a tus 8 aportes, 36 personas pudieron elegir mejor dónde laburar este mes.</p></section>
          <Button variant="ghost" className="mt-7 w-full text-muted-foreground" onClick={() => setLoggedIn(false)}><LogOut size={16} /> Cerrar sesión de prueba</Button>
        </> : <section className="py-16 text-center"><span className="mx-auto grid size-20 place-items-center rounded-[26px] bg-sun"><UserRound size={32} /></span><h1 className="mt-6 text-3xl font-extrabold tracking-[-0.05em]">Tu próxima mesa, siempre a mano</h1><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">Ingresá cuando hagas tu próximo check-in para guardar visitas y aportes.</p><Link to="/check-in/$placeId" params={{ placeId: "casa-lumbre" }} className={cn(buttonVariants({ size: "lg" }), "mt-7")}>Probar un check-in <ArrowRight size={17} /></Link><Button variant="ghost" className="mt-3" onClick={() => setLoggedIn(true)}>Volver al perfil de prueba</Button></section>}
      </main>
    </UserPage>
  );
}
