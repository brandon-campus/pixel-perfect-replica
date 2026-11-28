import { ArrowUpRight, Check, Footprints, PlugZap, Wifi } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Place } from "@/data/places";
import { cn, } from "@/lib/utils";

export function PlaceCard({ place, index = 0, compact = false }: { place: Place; index?: number; compact?: boolean }) {
  const wifiTone = place.wifiDown >= 40 ? "good" : place.wifiDown >= 20 ? "medium" : "low";
  return (
    <article className={cn("place-card group", compact && "place-card-compact")} style={{ "--card-index": index } as React.CSSProperties}>
      <Link to="/lugar/$placeId" params={{ placeId: place.id }} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[24px]">
        <div className={cn("place-card-image-wrap", compact && "place-card-image-compact")}>
          <img src={place.image} alt={`Interior de ${place.name}`} className="place-card-image" />
          <span className="place-type-badge">{place.type}</span>
          <span className="place-walk-badge"><Footprints size={15} /> {place.walkingMinutes} min</span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{place.neighborhood}</p>
              <h3 className="font-display text-[22px] font-extrabold tracking-[-0.045em]">{place.name}</h3>
            </div>
            <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-secondary transition-transform group-hover:rotate-12 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={18} /></span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="spec-chip"><PlugZap size={15} /> {place.plugs} enchufes</span>
            <span className={cn("spec-chip", `wifi-${wifiTone}`)}><Wifi size={15} /> {place.wifiDown} Mbps</span>
            <span className="spec-chip"><span className={cn("crowd-dot", `crowd-${place.crowd.toLowerCase()}`)} />{place.crowd}</span>
          </div>
          <div className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-xs font-semibold text-muted-foreground">
            <span className="grid size-4 place-items-center rounded-full bg-success text-success-foreground"><Check size={10} strokeWidth={3} /></span>
            Verificado {place.verifiedDays === 0 ? "hoy" : `hace ${place.verifiedDays} ${place.verifiedDays === 1 ? "día" : "días"}`}
          </div>
        </div>
      </Link>
    </article>
  );
}
