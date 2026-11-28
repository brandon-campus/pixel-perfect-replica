import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Footprints, LocateFixed, MapPin, PlugZap, SlidersHorizontal, Sparkles, Wifi } from "lucide-react";
import { useMemo, useState } from "react";
import { Brand } from "@/components/brand";
import { Button, buttonVariants } from "@/components/button";
import { PlaceCard } from "@/components/place-card";
import { Reveal } from "@/components/reveal";
import { UserPage } from "@/components/user-nav";
import { places } from "@/data/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coworks Coffee · Cafés y coworkings para trabajar en CABA" },
      { name: "description", content: "Top 3 cerca tuyo: encontrá enchufes libres, wifi rápido y lugares tranquilos para trabajar en CABA." },
      { property: "og:title", content: "Coworks Coffee · Salí de casa sabiendo que vas a poder trabajar" },
      { property: "og:description", content: "Enchufes, wifi y ocupación real de cafés y coworkings cerca tuyo." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: places[0]?.image ?? "" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: places[0]?.image ?? "" },
    ],
  }),
  component: Index,
});

const filters = [
  { id: "plugs", label: "Enchufes en mesa", icon: PlugZap },
  { id: "wifi", label: "Wifi +20 Mbps", icon: Wifi },
  { id: "open", label: "Abierto ahora", icon: Clock3 },
  { id: "near", label: "Hasta 10 min", icon: Footprints },
] as const;

type FilterId = (typeof filters)[number]["id"];

function Index() {
  const [activeFilters, setActiveFilters] = useState<FilterId[]>(["open"]);
  const [locationOpen, setLocationOpen] = useState(false);
  const [location, setLocation] = useState("Palermo Soho");
  const featured = places[0]!;
  const filteredPlaces = useMemo(() => places.filter((place) => activeFilters.every((filter) => {
    if (filter === "plugs") return place.plugsAtTable;
    if (filter === "wifi") return place.wifiDown > 20;
    if (filter === "open") return place.openNow;
    if (filter === "near") return place.walkingMinutes <= 10;
    return true;
  })).slice(0, 3), [activeFilters]);

  const toggleFilter = (id: FilterId) => setActiveFilters((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <UserPage>
      <header className="app-shell flex h-20 items-center justify-between">
        <Brand />
        <div className="relative">
          <button onClick={() => setLocationOpen(!locationOpen)} className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2.5 text-xs font-bold shadow-sm" aria-expanded={locationOpen}>
            <MapPin size={15} className="text-primary" /><span className="max-w-28 truncate sm:max-w-none">{location}</span><ChevronDown size={14} />
          </button>
          {locationOpen && <div className="absolute right-0 top-12 z-30 w-52 animate-enter rounded-2xl border border-border bg-card p-2 shadow-float">
            {["Palermo Soho", "Villa Crespo", "Colegiales"].map((item) => <button key={item} onClick={() => { setLocation(item); setLocationOpen(false); }} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold hover:bg-secondary">{item}{location === item && <Check size={14} className="text-primary" />}</button>)}
          </div>}
        </div>
      </header>

      <main>
        <section className="app-shell hero-grid grid min-h-[calc(100svh-80px)] items-center gap-10 pb-16 pt-6 md:grid-cols-[1.05fr_.95fr] md:py-12">
          <div className="relative z-10">
            <div className="mb-6 inline-flex animate-enter items-center gap-2 rounded-full bg-sun px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-sun-foreground"><Sparkles size={14} /> Top 3 cerca tuyo ahora</div>
            <h1 className="max-w-[680px] animate-enter font-display text-[clamp(2.75rem,7vw,5.6rem)] font-extrabold leading-[0.99] tracking-[-0.072em] [animation-delay:80ms]">Salí de tu casa sabiendo que <span className="relative inline-block text-primary">vas a poder<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 260 12" fill="none" aria-hidden="true"><path d="M3 8C65 1 158 2 257 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></span> trabajar.</h1>
            <p className="mt-7 max-w-md animate-enter text-[15px] leading-7 text-muted-foreground [animation-delay:160ms]">Enchufes, wifi y qué tan lleno está. Datos confirmados por gente que, como vos, fue a laburar.</p>
            <div className="mt-8 flex animate-enter flex-wrap items-center gap-4 [animation-delay:240ms]">
              <a href="#cerca" className={cn(buttonVariants({ size: "lg" }), "group")}>Ver lugares cerca <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" /></a>
              <Link to="/mapa" className="inline-flex items-center gap-2 text-sm font-bold underline decoration-border underline-offset-4 hover:decoration-primary">Explorar el mapa <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-9 flex animate-enter items-center gap-3 text-xs text-muted-foreground [animation-delay:320ms]"><div className="flex -space-x-2">{["LU", "MA", "JO"].map((initials, index) => <span key={initials} className={cn("grid size-8 place-items-center rounded-full border-2 border-background text-[9px] font-extrabold", index === 0 ? "bg-sun" : index === 1 ? "bg-secondary" : "bg-primary text-primary-foreground")}>{initials}</span>)}</div><span><strong className="text-foreground">+120 personas</strong> laburaron mejor esta semana</span></div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px] animate-enter [animation-delay:180ms]">
            <div className="hero-photo-frame aspect-[4/4.35]">
              <img src={featured.image} alt="Personas trabajando en Casa Lumbre" className="size-full object-cover" />
              <div className="absolute bottom-6 left-6 right-6 z-10 text-primary-foreground"><p className="text-xs font-bold uppercase tracking-[0.18em] opacity-80">Tu mesa te espera en</p><p className="mt-1 text-3xl font-extrabold tracking-[-0.05em]">Palermo</p></div>
            </div>
            <div className="hero-sticker absolute -left-2 top-10 flex animate-float items-center gap-3 rounded-2xl p-3.5 sm:-left-8"><span className="grid size-10 place-items-center rounded-xl bg-sun"><Wifi size={20} /></span><div><p className="text-[10px] font-bold text-muted-foreground">WIFI MEDIDO HOY</p><p className="text-lg font-extrabold">86 Mbps <span className="text-xs text-success">↓</span></p></div></div>
            <div className="hero-sticker absolute -bottom-5 right-2 rounded-2xl p-4 sm:-right-5"><div className="flex items-center gap-2 text-xs font-bold"><span className="size-2 rounded-full bg-success" /> Tranquilo ahora</div><p className="mt-1 text-[11px] text-muted-foreground">Suele haber mesas hasta las 14 h</p></div>
            <p className="hand-note absolute -right-1 -top-9 hidden sm:block">¡Tiene enchufe en mesa!</p>
            <svg className="curved-arrow -right-2 top-1 hidden sm:block" viewBox="0 0 80 55" fill="none" aria-hidden="true"><path d="M4 4c23 0 13 36 58 35M52 29l12 11-14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </section>

        <section id="cerca" className="app-shell scroll-mt-6 py-16 md:py-24">
          <Reveal>
            <div className="flex items-end justify-between gap-4"><div><p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Elegí con datos, no con fe</p><h2 className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">Top 3 cerca tuyo</h2></div><Link to="/mapa" className="hidden items-center gap-2 text-sm font-bold sm:inline-flex">Ver todos <ArrowRight size={17} /></Link></div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-7 flex items-center gap-3">
              <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto pb-2">
                {filters.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => toggleFilter(id)} className={cn("filter-chip", activeFilters.includes(id) && "filter-chip-active")} aria-pressed={activeFilters.includes(id)}><Icon size={15} />{label}</button>)}
              </div>
              <Button variant="outline" size="icon" aria-label="Más filtros"><SlidersHorizontal size={17} /></Button>
            </div>
          </Reveal>
          {filteredPlaces.length > 0 ? <div className="mt-6 grid gap-6 md:grid-cols-3">{filteredPlaces.map((place, index) => <Reveal key={place.id} delay={index * 90}><PlaceCard place={place} index={index} /></Reveal>)}</div> : <div className="mt-8 rounded-[24px] border border-dashed border-border bg-card px-6 py-14 text-center"><LocateFixed className="mx-auto text-primary" /><h3 className="mt-4 text-lg font-extrabold">Con todos esos filtros, nos quedamos sin opciones</h3><p className="mt-2 text-sm text-muted-foreground">Probá sacar alguno para ver más lugares cerca.</p><Button variant="outline" className="mt-5" onClick={() => setActiveFilters([])}>Limpiar filtros</Button></div>}
          <div className="mt-8 text-center"><Link to="/mapa" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full sm:w-auto")}><MapPin size={18} /> Ver en el mapa</Link></div>
        </section>

        <section className="app-shell py-10 md:py-20">
          <Reveal><div className="relative overflow-hidden rounded-[30px] bg-coffee px-7 py-10 text-coffee-foreground sm:px-12 sm:py-14"><div className="relative z-10 max-w-xl"><p className="hand-note !text-sun">La comunidad avisa</p><h2 className="mt-4 text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">El dato más útil lo tiene quien está sentado ahí.</h2><p className="mt-4 max-w-md text-sm leading-6 opacity-75">Hacé check-in, contanos si había enchufe y medí el wifi. Tu experiencia ayuda a decidir a la próxima persona.</p><Link to="/lugar/$placeId" params={{ placeId: featured.id }} className={cn(buttonVariants({ variant: "sun", size: "lg" }), "mt-7")}>Conocer Casa Lumbre <ArrowRight size={17} /></Link></div><div className="absolute -right-16 -top-20 size-72 rounded-full border-[48px] border-sun/10" /><div className="absolute -bottom-24 right-24 size-60 rounded-full border-[40px] border-primary/15" /></div></Reveal>
        </section>
      </main>
      <footer className="app-shell flex flex-col gap-4 border-t border-border py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><p>Hecho con café en Buenos Aires.</p><div className="flex gap-5"><Link to="/local" className="font-bold text-foreground">Soy un local</Link><Link to="/admin" className="font-bold text-foreground">Administración</Link></div></footer>
    </UserPage>
  );
}
