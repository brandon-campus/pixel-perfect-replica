import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, Clock3, ExternalLink, Heart, MapPin, PlugZap, Share2, UsersRound, WalletCards, Wifi } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { buttonVariants } from "@/components/button";
import { OccupancyChart } from "@/components/occupancy-chart";
import { getPlace } from "@/data/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lugar/$placeId")({
  loader: ({ params }) => {
    const place = getPlace(params.placeId);
    if (!place) throw notFound();
    return place;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.name} · Wifi, enchufes y ocupación | Coworks Coffee` : "Lugar no disponible | Coworks Coffee" },
    { name: "description", content: loaderData ? `${loaderData.name} en ${loaderData.neighborhood}: ${loaderData.wifiDown} Mbps de wifi, ${loaderData.plugs} enchufes y ocupación estimada ${loaderData.crowd.toLowerCase()}.` : "No pudimos cargar este lugar." },
    { property: "og:title", content: loaderData ? `${loaderData.name} en Coworks Coffee` : "Lugar no disponible" },
    { property: "og:description", content: loaderData?.description ?? "No pudimos cargar este lugar." },
    { property: "og:type", content: "website" },
    ...(loaderData ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PlaceDetail,
});

const days = ["Hoy", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

function PlaceDetail() {
  const place = Route.useLoaderData();
  const [favorite, setFavorite] = useState(false);
  const [day, setDay] = useState("Hoy");
  const dayIndex = days.indexOf(day);
  const occupancy = place.occupancy.map((value, index) => Math.min(96, Math.max(10, value + (dayIndex > 0 ? ((dayIndex * 7 + index * 3) % 17) - 8 : 0))));

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: place.name, text: `Mirá ${place.name} en Coworks Coffee`, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); toast.success("Link copiado"); }
    } catch { /* El usuario canceló el diálogo de compartir. */ }
  };

  return (
    <div className="min-h-screen pb-32">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4 md:p-6">
        <Link to="/" className="grid size-11 place-items-center rounded-full bg-card text-foreground shadow-card" aria-label="Volver"><ArrowLeft size={20} /></Link>
        <div className="flex gap-2"><button onClick={share} className="grid size-11 place-items-center rounded-full bg-card shadow-card" aria-label="Compartir lugar"><Share2 size={18} /></button><button onClick={() => { setFavorite(!favorite); toast.success(favorite ? "Quitado de favoritos" : "Guardado en favoritos"); }} className={cn("grid size-11 place-items-center rounded-full bg-card shadow-card transition-colors", favorite && "text-primary")} aria-label={favorite ? "Quitar de favoritos" : "Guardar en favoritos"}><Heart size={19} fill={favorite ? "currentColor" : "none"} /></button></div>
      </header>
      <main className="mx-auto max-w-5xl">
        <div className="detail-gallery md:m-6 md:rounded-[30px]">{place.gallery.map((image, index) => <img key={image} src={image} alt={`${place.name}, foto ${index + 1}`} />)}</div>
        <div className="grid gap-8 px-5 py-7 md:grid-cols-[1.2fr_.8fr] md:px-10">
          <div>
            <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-sun px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-sun-foreground">{place.type}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground"><MapPin size={13} /> {place.neighborhood} · {place.walkingMinutes} min caminando</span></div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.06em] sm:text-5xl">{place.name}</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{place.description}</p>
            <div className="mt-5 flex items-center gap-2 text-xs font-bold text-success"><BadgeCheck size={17} /> Confirmado por {place.confirmations} personas esta semana</div>

            <section className="mt-9">
              <p className="hand-note">Vamos a lo importante</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.045em]">¿Se puede trabajar acá?</h2>
              <div className="mt-5 rounded-[24px] border border-border bg-card px-5 shadow-card">
                <div className="info-row"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-secondary"><PlugZap size={19} /></span><div><p className="text-sm font-bold">Enchufes</p><p className="text-xs text-muted-foreground">{place.plugsAtTable ? "En la mayoría de las mesas" : "Sólo en algunas paredes"}</p></div></div><span className="text-sm font-extrabold">{place.plugs}</span></div>
                <div className="info-row"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-secondary"><Wifi size={19} /></span><div><p className="text-sm font-bold">Wifi medido</p><p className="text-xs text-muted-foreground">Última medición verificada</p></div></div><div className="text-right"><p className="text-sm font-extrabold text-success">↓ {place.wifiDown} Mbps</p><p className="mt-1 text-xs font-semibold text-muted-foreground">↑ {place.wifiUp} Mbps</p></div></div>
                <div className="info-row"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-secondary"><UsersRound size={19} /></span><div><p className="text-sm font-bold">Ahora está {place.crowd.toLowerCase()}</p><p className="text-xs text-muted-foreground">Estimación de la comunidad</p></div></div><span className={cn("crowd-dot size-3", `crowd-${place.crowd.toLowerCase()}`)} /></div>
              </div>
            </section>

            <section className="mt-8 rounded-[24px] border border-border bg-card p-5 shadow-card">
              <div className="flex items-start justify-between gap-4"><div><h3 className="text-lg font-extrabold tracking-tight">¿Cuándo conviene venir?</h3><p className="mt-1 text-xs text-muted-foreground">Ocupación estimada por franja</p></div><span className="rounded-full bg-secondary px-3 py-1.5 text-[10px] font-bold">Últimos 30 días</span></div>
              <div className="no-scrollbar mt-5 flex gap-1 overflow-x-auto border-b border-border">{days.map((item) => <button key={item} onClick={() => setDay(item)} className={cn("min-w-11 border-b-2 border-transparent px-2 pb-2 text-xs font-bold text-muted-foreground", day === item && "border-primary text-primary")}>{item}</button>)}</div>
              <OccupancyChart values={occupancy} />
            </section>
          </div>

          <aside className="space-y-5 md:pt-3">
            <div className="rounded-[24px] border border-border bg-card p-5 shadow-card"><h3 className="text-sm font-extrabold">Antes de salir</h3><div className="mt-4 space-y-4 text-xs"><div className="flex gap-3"><MapPin size={17} className="shrink-0 text-primary" /><div><p className="font-bold">{place.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 font-semibold text-muted-foreground underline underline-offset-2">Cómo llegar <ExternalLink size={11} /></a></div></div><div className="flex gap-3"><Clock3 size={17} className="shrink-0 text-primary" /><div><p className="font-bold">{place.hours}</p><p className={cn("mt-1 font-semibold", place.openNow ? "text-success" : "text-destructive")}>{place.openNow ? "Abierto ahora" : "Cerrado ahora"}</p></div></div><div className="flex gap-3"><WalletCards size={17} className="shrink-0 text-primary" /><p className="font-bold">{place.price}</p></div></div></div>
            <div className="rounded-[24px] bg-sun p-5 text-sun-foreground"><p className="hand-note">Dato de la casa</p><p className="mt-3 text-sm font-bold leading-6">Si hacés check-in y cargás tu consumo, ayudás a mantener estos datos actualizados.</p><div className="mt-4 flex items-center gap-2 text-xs font-semibold"><Check size={15} /> Sin suscripción <Check size={15} className="ml-2" /> Sin vueltas</div></div>
          </aside>
        </div>
      </main>
      <div className="checkin-fixed"><div className="checkin-fixed-inner flex items-center gap-3"><div className="hidden min-w-0 flex-1 sm:block"><p className="truncate text-sm font-extrabold">{place.name}</p><p className="text-xs text-muted-foreground">¿Llegaste? Contanos cómo está.</p></div><Link to="/check-in/$placeId" params={{ placeId: place.id }} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>Ya estoy acá · Hacer check-in <ArrowRight size={17} /></Link></div></div>
    </div>
  );
}
