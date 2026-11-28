import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Coffee, ListFilter, MapPin, Navigation, PlugZap, Wifi, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Brand } from "@/components/brand";
import { Button, buttonVariants } from "@/components/button";
import { UserPage } from "@/components/user-nav";
import { places } from "@/data/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mapa")({
  head: () => ({ meta: [
    { title: "Mapa de lugares para trabajar · Coworks Coffee" },
    { name: "description", content: "Explorá cafeterías y coworkings de CABA en el mapa y elegí según wifi, enchufes y ocupación." },
    { property: "og:title", content: "Mapa de Coworks Coffee" },
    { property: "og:description", content: "Tu próxima mesa de trabajo está más cerca de lo que pensás." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MapPage,
});

function MapPage() {
  const [selectedId, setSelectedId] = useState("casa-lumbre");
  const [goodWifiOnly, setGoodWifiOnly] = useState(false);
  const visiblePlaces = useMemo(() => places.filter((place) => !goodWifiOnly || place.wifiDown >= 20), [goodWifiOnly]);
  const selected = places.find((place) => place.id === selectedId);

  return (
    <UserPage className="overflow-hidden">
      <header className="app-shell relative z-20 flex h-20 items-center justify-between">
        <Brand compact />
        <button onClick={() => setGoodWifiOnly(!goodWifiOnly)} className={cn("filter-chip", goodWifiOnly && "filter-chip-active")} aria-pressed={goodWifiOnly}><ListFilter size={15} /> Wifi +20 Mbps</button>
      </header>
      <main className="relative mx-3 overflow-hidden rounded-[28px] border border-border md:mx-6">
        <div className="map-canvas">
          <div className="map-park left-[7%] top-[8%] h-36 w-44" /><div className="map-park bottom-[5%] right-[8%] h-44 w-52" /><div className="map-park bottom-[32%] left-[38%] h-20 w-32" />
          <span className="map-label left-[9%] top-[12%]">Chacarita</span><span className="map-label left-[39%] top-[23%]">Palermo</span><span className="map-label right-[10%] top-[15%]">Colegiales</span><span className="map-label bottom-[19%] left-[16%]">Almagro</span><span className="map-label bottom-[12%] right-[12%]">San Telmo</span>
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[11px] font-bold shadow-sm"><Navigation size={13} className="text-primary" /> Estás en Palermo Soho</div>
          {visiblePlaces.map((place) => <button key={place.id} className={cn("map-pin", selectedId === place.id && "map-pin-active")} style={{ left: `${place.position.x}%`, top: `${place.position.y}%` }} onClick={() => setSelectedId(place.id)} aria-label={`Ver ${place.name}`}><Coffee size={19} /></button>)}
        </div>
      </main>
      {selected && <aside className="map-sheet" aria-live="polite">
        <div className="flex gap-4 p-4">
          <img src={selected.image} alt="" className="h-28 w-24 shrink-0 rounded-2xl object-cover" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2"><div><p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{selected.neighborhood}</p><h2 className="truncate text-lg font-extrabold tracking-tight">{selected.name}</h2></div><button onClick={() => setSelectedId("")} className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary" aria-label="Cerrar detalle"><X size={14} /></button></div>
            <div className="mt-2 flex gap-2 text-[10px] font-bold"><span className="inline-flex items-center gap-1"><MapPin size={12} /> {selected.walkingMinutes} min</span><span className="inline-flex items-center gap-1"><PlugZap size={12} /> {selected.plugs}</span><span className="inline-flex items-center gap-1 text-success"><Wifi size={12} /> {selected.wifiDown} Mbps</span></div>
            <Link to="/lugar/$placeId" params={{ placeId: selected.id }} className={cn(buttonVariants({ size: "sm" }), "mt-3 w-full")}>Ver si puedo trabajar <ArrowRight size={14} /></Link>
          </div>
        </div>
      </aside>}
      {!selected && <div className="map-sheet p-5 text-center"><MapPin className="mx-auto text-primary" /><p className="mt-2 text-sm font-bold">Tocá un pin para conocer el lugar</p><Button variant="outline" size="sm" className="mt-3" onClick={() => setSelectedId("casa-lumbre")}>Volver a Casa Lumbre</Button></div>}
    </UserPage>
  );
}
