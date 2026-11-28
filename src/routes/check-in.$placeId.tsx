import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2, Gauge, LoaderCircle, Mail, PlugZap, QrCode, ScanLine, Wifi } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/button";
import { getPlace } from "@/data/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/check-in/$placeId")({
  loader: ({ params }) => {
    const place = getPlace(params.placeId);
    if (!place) throw notFound();
    return place;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `Check-in en ${loaderData.name} · Coworks Coffee` : "Check-in · Coworks Coffee" },
    { name: "description", content: "Hacé tu check-in, mostrá tu código al pagar y ayudá a otras personas con datos de enchufes y wifi." },
    { property: "og:title", content: "Check-in en Coworks Coffee" },
    { property: "og:description", content: "Dos minutos para ayudar a toda la comunidad remota." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CheckInPage,
});

type Step = "login" | "scan" | "success";

function CheckInPage() {
  const place = Route.useLoaderData();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [scanning, setScanning] = useState(false);
  const [hadPlug, setHadPlug] = useState<boolean | null>(null);
  const [speed, setSpeed] = useState<number | null>(null);
  const [testing, setTesting] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const login = (event?: FormEvent) => {
    event?.preventDefault();
    if (event && !/^\S+@\S+\.\S+$/.test(email)) { setEmailError("Ingresá un email válido para seguir."); return; }
    setStep("scan");
  };

  const scan = () => {
    setScanning(true);
    timers.current.push(window.setTimeout(() => { setScanning(false); setStep("success"); }, 1800));
  };

  const runSpeedtest = () => {
    setTesting(true);
    setSpeed(null);
    timers.current.push(window.setTimeout(() => { setSpeed(place.wifiDown - 3); setTesting(false); }, 2200));
  };

  return (
    <div className="min-h-screen">
      <header className="app-shell flex h-20 items-center justify-between"><Brand compact />{step !== "success" ? <button onClick={() => navigate({ to: "/lugar/$placeId", params: { placeId: place.id } })} className="grid size-10 place-items-center rounded-full bg-card shadow-sm" aria-label="Volver al lugar"><ArrowLeft size={18} /></button> : <span className="rounded-full bg-sun px-3 py-2 text-[10px] font-extrabold">CHECK-IN ACTIVO</span>}</header>
      <main className="app-shell max-w-xl pb-16 pt-5">
        <div className="mb-8 flex items-center justify-center gap-2">{["Ingresar", "Escanear", "Listo"].map((label, index) => { const current = step === "login" ? 0 : step === "scan" ? 1 : 2; return <div key={label} className="flex items-center gap-2"><span className={cn("grid size-7 place-items-center rounded-full text-[10px] font-extrabold", index <= current ? "bg-foreground text-background" : "bg-secondary text-muted-foreground")}>{index < current ? <Check size={13} /> : index + 1}</span><span className={cn("text-[10px] font-bold", index <= current ? "text-foreground" : "text-muted-foreground")}>{label}</span>{index < 2 && <span className="mx-1 h-px w-5 bg-border" />}</div>; })}</div>

        {step === "login" && <section className="animate-enter">
          <div className="text-center"><span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-sun"><QrCode size={29} /></span><p className="mt-6 text-xs font-extrabold uppercase tracking-[0.15em] text-primary">Check-in en {place.name}</p><h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-[-0.06em]">Guardemos tu visita.</h1><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">Necesitás una cuenta sólo para hacer check-in. Mirar lugares siempre es libre.</p></div>
          <div className="mt-8 rounded-[26px] border border-border bg-card p-5 shadow-card sm:p-7">
            <Button variant="secondary" size="lg" className="w-full" onClick={() => login()}><GoogleMark /> Continuar con Google</Button>
            <div className="my-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground"><span className="h-px flex-1 bg-border" /> o con tu email <span className="h-px flex-1 bg-border" /></div>
            <form onSubmit={login} noValidate><label htmlFor="email" className="text-xs font-bold">Email</label><div className="relative mt-2"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={17} /><input id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setEmailError(""); }} placeholder="vos@email.com" className="h-13 w-full rounded-2xl border border-input bg-background pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" autoComplete="email" /></div>{emailError && <p className="mt-2 text-xs font-semibold text-destructive" role="alert">{emailError}</p>}<Button type="submit" size="lg" className="mt-4 w-full">Continuar <ArrowRight size={17} /></Button></form>
            <p className="mt-4 text-center text-[10px] leading-4 text-muted-foreground">Es un prototipo: no se envía ningún email ni se guardan datos personales.</p>
          </div>
        </section>}

        {step === "scan" && <section className="animate-enter text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-primary">Último paso antes de sentarte</p><h1 className="mt-3 text-4xl font-extrabold tracking-[-0.06em]">Escaneá el QR de la mesa</h1><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">Apuntá al código de {place.name}. Para este prototipo, la lectura está simulada.</p>
          <div className="scanner-frame mx-auto mt-9"><img src={place.image} alt="" className="size-full object-cover opacity-35" /><div className="scanner-corners grid place-items-center"><QrCode size={100} strokeWidth={1.2} className="text-primary-foreground opacity-80" /></div>{scanning && <div className="scanner-line" />}</div>
          <Button size="lg" className="mt-9 w-full sm:w-auto" onClick={scan} disabled={scanning}>{scanning ? <><LoaderCircle className="animate-spin" size={18} /> Leyendo código...</> : <><ScanLine size={19} /> Simular lectura del QR</>}</Button>
        </section>}

        {step === "success" && <section className="animate-enter">
          <div className="text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-success text-success-foreground"><CheckCircle2 size={32} /></span><p className="hand-note mt-5">¡Buena elección!</p><h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em]">Ya hiciste check-in en {place.name}</h1><p className="mt-3 text-sm text-muted-foreground">Mostrá este código al pagar.</p><div className="mt-6 rounded-[26px] border-2 border-dashed border-primary bg-card px-5 py-7 shadow-card"><p className="success-code">CW-4K7P</p><p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Válido durante esta visita</p></div></div>
          <div className="mt-7 rounded-[24px] border border-border bg-card p-5 shadow-card"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-sun"><PlugZap size={19} /></span><div><h2 className="text-sm font-extrabold">¿Había enchufe libre?</h2><p className="text-xs text-muted-foreground">Tu dato le sirve al próximo.</p></div></div><div className="mt-4 grid grid-cols-2 gap-3"><Button variant={hadPlug === true ? "secondary" : "outline"} onClick={() => setHadPlug(true)}><Check size={16} /> Sí, había</Button><Button variant={hadPlug === false ? "secondary" : "outline"} onClick={() => setHadPlug(false)}>No, estaban ocupados</Button></div></div>
          <div className="mt-4 rounded-[24px] border border-border bg-card p-5 shadow-card"><div className="flex items-center justify-between gap-4"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-sun"><Gauge size={19} /></span><div><h2 className="text-sm font-extrabold">¿Cómo anda el wifi?</h2><p className="text-xs text-muted-foreground">Hacé una medición simulada.</p></div></div>{speed !== null && <BadgeCheck className="text-success" />}</div>{speed === null ? <Button variant="outline" className="mt-4 w-full" onClick={runSpeedtest} disabled={testing}>{testing ? <><LoaderCircle size={16} className="animate-spin" /> Midiendo velocidad...</> : <><Wifi size={16} /> Medir wifi ahora</>}</Button> : <div className="mt-5 flex items-end justify-between rounded-2xl bg-secondary p-4"><div><p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Bajada medida</p><p className="mt-1 text-3xl font-extrabold text-success">{speed} <span className="text-sm">Mbps</span></p></div><p className="text-xs font-bold">Subida · {place.wifiUp} Mbps</p></div>}</div>
          <Link to="/" className={cn("mt-7 flex h-13 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-bold text-background")}>Volver al inicio <ArrowRight size={17} /></Link>
        </section>}
      </main>
    </div>
  );
}

function GoogleMark() {
  return <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4Z" /><path fill="currentColor" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 0 1-5.5-4H3.3v2.6A10 10 0 0 0 12 22Z" opacity=".8" /><path fill="currentColor" d="M6.5 14a6 6 0 0 1 0-3.9V7.5H3.3a10 10 0 0 0 0 9.1L6.5 14Z" opacity=".65" /><path fill="currentColor" d="M12 5.9c1.5 0 2.8.5 3.8 1.5L18.7 4A10 10 0 0 0 3.3 7.5L6.5 10A5.9 5.9 0 0 1 12 6Z" opacity=".9" /></svg>;
}
