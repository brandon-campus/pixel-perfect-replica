import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Clock3, Download, LoaderCircle, Minus, Plus, QrCode, ReceiptText, TrendingUp, UsersRound, WalletCards, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { Button } from "@/components/button";
import { calculateCommission, formatCurrency } from "@/lib/local";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/local")({
  head: () => ({ meta: [
    { title: "Panel del local · Coworks Coffee" },
    { name: "description", content: "Gestioná check-ins, cargá consumos, mirá tu resumen mensual y descargá el QR de tu local." },
    { property: "og:title", content: "Panel del local · Coworks Coffee" },
    { property: "og:description", content: "Tus visitas y consumos de Coworks Coffee, simples y al día." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LocalPage,
});

type CheckIn = { id: string; name: string; time: string; amount: number | null };
const initialCheckIns: CheckIn[] = [
  { id: "CW-4K7P", name: "Martina G.", time: "12:42", amount: null },
  { id: "CW-8M2Q", name: "Julián R.", time: "12:18", amount: 8400 },
  { id: "CW-2P6A", name: "Sofía L.", time: "11:55", amount: 12200 },
  { id: "CW-9C3T", name: "Nicolás B.", time: "11:21", amount: 6500 },
];

function LocalPage() {
  const [checkIns, setCheckIns] = useState(initialCheckIns);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [tab, setTab] = useState<"hoy" | "qr">("hoy");
  const selected = checkIns.find((item) => item.id === selectedId);
  const consumption = useMemo(() => checkIns.reduce((total, item) => total + (item.amount ?? 0), 0), [checkIns]);
  const monthlyConsumption = 1284600 + consumption;

  useEffect(() => {
    let active = true;
    import("qrcode").then((QRCode) => QRCode.toDataURL("https://coworks.coffee/check-in/casa-lumbre", { width: 720, margin: 2, color: { dark: "#1A1A1A", light: "#F7F1E8" } })).then((url) => { if (active) setQrUrl(url); }).catch(() => toast.error("No pudimos generar el QR. Probá de nuevo."));
    return () => { active = false; };
  }, []);

  const openAmount = (id: string) => { setSelectedId(id); const item = checkIns.find((checkIn) => checkIn.id === id); setAmount(item?.amount?.toString() ?? ""); };
  const addDigit = (digit: string) => setAmount((current) => `${current}${digit}`.slice(0, 7));
  const saveAmount = () => {
    if (!selectedId || !amount || Number(amount) <= 0) return;
    setCheckIns((current) => current.map((item) => item.id === selectedId ? { ...item, amount: Number(amount) } : item));
    toast.success("Consumo cargado", { description: `${selectedId} · ${formatCurrency(Number(amount))}` });
    setSelectedId(null);
  };
  const downloadQr = () => {
    if (!qrUrl) return;
    const anchor = document.createElement("a");
    anchor.href = qrUrl;
    anchor.download = "QR-Casa-Lumbre-Coworks.png";
    anchor.click();
    toast.success("QR descargado, listo para imprimir");
  };

  return (
    <div className="min-h-screen pb-10">
      <header className="app-shell flex h-20 max-w-3xl items-center justify-between"><div className="flex items-center gap-3"><Link to="/" className="grid size-10 place-items-center rounded-full bg-card" aria-label="Volver al inicio"><ArrowLeft size={18} /></Link><Brand compact /></div><span className="rounded-full bg-success px-3 py-2 text-[10px] font-extrabold text-success-foreground">LOCAL ACTIVO</span></header>
      <main className="app-shell max-w-3xl">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Panel del local</p><h1 className="mt-2 text-3xl font-extrabold tracking-[-0.055em]">Casa Lumbre</h1><p className="mt-1 text-xs text-muted-foreground">Sábado 28 de noviembre · Palermo</p></div><span className="hidden size-12 place-items-center rounded-2xl bg-sun sm:grid"><QrCode size={23} /></span></div>
        <div className="mt-7 grid grid-cols-2 rounded-full bg-secondary p-1.5"><button onClick={() => setTab("hoy")} className={cn("h-10 rounded-full text-xs font-bold transition-all", tab === "hoy" && "bg-card shadow-sm")}>Actividad</button><button onClick={() => setTab("qr")} className={cn("h-10 rounded-full text-xs font-bold transition-all", tab === "qr" && "bg-card shadow-sm")}>Mi QR</button></div>

        {tab === "hoy" ? <div className="animate-enter">
          <section className="mt-7"><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold tracking-tight">Check-ins de hoy</h2><span className="rounded-full bg-sun px-3 py-1.5 text-[10px] font-extrabold">{checkIns.length} visitas</span></div><div className="mt-4 space-y-3">{checkIns.map((item) => <button key={item.id} onClick={() => openAmount(item.id)} className="flex w-full items-center gap-3 rounded-[22px] border border-border bg-card p-4 text-left shadow-card transition-transform active:scale-[0.99]"><span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", item.amount ? "bg-secondary text-success" : "bg-sun text-sun-foreground")}>{item.amount ? <CheckCircle2 size={20} /> : <ReceiptText size={20} />}</span><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="truncate text-sm font-extrabold">{item.id}</p><span className={cn("status-pill", item.amount ? "status-paid" : "status-pending")}>{item.amount ? "Cargado" : "Falta monto"}</span></div><p className="mt-1 text-xs text-muted-foreground">{item.name} · {item.time} h</p></div><div className="text-right">{item.amount && <p className="text-sm font-extrabold">{formatCurrency(item.amount)}</p>}<ChevronRight size={17} className="ml-auto mt-1 text-muted-foreground" /></div></button>)}</div></section>

          <section className="mt-9"><div className="flex items-center gap-2"><TrendingUp size={19} className="text-primary" /><h2 className="text-xl font-extrabold tracking-tight">Tu noviembre</h2></div><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-[22px] bg-coffee p-5 text-coffee-foreground"><UsersRound size={20} className="text-sun" /><p className="mt-4 text-3xl font-extrabold">146</p><p className="mt-1 text-xs opacity-70">clientes este mes</p></div><div className="rounded-[22px] border border-border bg-card p-5 shadow-card"><WalletCards size={20} className="text-primary" /><p className="mt-4 text-2xl font-extrabold tracking-tight">{formatCurrency(monthlyConsumption)}</p><p className="mt-1 text-xs text-muted-foreground">consumo total</p></div></div><div className="mt-3 flex items-center justify-between rounded-[22px] bg-sun p-5 text-sun-foreground"><div><p className="text-xs font-semibold opacity-75">Comisión 10% a pagar</p><p className="mt-1 text-2xl font-extrabold">{formatCurrency(calculateCommission(monthlyConsumption))}</p></div><span className="grid size-11 place-items-center rounded-full bg-card text-sun-foreground"><ArrowRight size={19} /></span></div></section>
        </div> : <section className="animate-enter py-8 text-center"><p className="hand-note">De la pantalla a tu mesa</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight">Tu QR de Coworks</h2><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Imprimilo y pegalo donde tus clientes puedan escanearlo al sentarse.</p><div className="qr-paper mx-auto mt-7 max-w-sm"><div className="mx-auto aspect-square max-w-64">{qrUrl ? <img src={qrUrl} alt="Código QR para hacer check-in en Casa Lumbre" className="size-full" /> : <div className="grid size-full place-items-center"><LoaderCircle className="animate-spin text-primary" /></div>}</div><p className="mt-3 text-xl font-extrabold">Casa Lumbre</p><p className="mt-1 text-xs text-muted-foreground">Escaneame y hacé tu check-in</p></div><Button size="lg" className="mt-7 w-full sm:w-auto" onClick={downloadQr} disabled={!qrUrl}><Download size={18} /> Descargar QR para imprimir</Button><button onClick={() => setTab("hoy")} className="mt-5 flex items-center gap-2 mx-auto text-xs font-bold text-muted-foreground"><ArrowLeft size={14} /> Volver a la actividad</button></section>}
      </main>

      {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/35 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="amount-title"><div className="w-full max-w-md animate-enter rounded-t-[30px] bg-background p-5 shadow-float sm:rounded-[30px]"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-widest text-primary">{selected.id} · {selected.name}</p><h2 id="amount-title" className="mt-1 text-xl font-extrabold">¿Cuánto consumió?</h2></div><button onClick={() => setSelectedId(null)} className="grid size-9 place-items-center rounded-full bg-secondary" aria-label="Cerrar"><X size={17} /></button></div><div className="mt-5 rounded-[22px] border border-border bg-card py-5 text-center"><p className="text-4xl font-extrabold tracking-[-0.05em]">{amount ? formatCurrency(Number(amount)) : "$ 0"}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Monto final con descuento</p></div><div className="mt-4 grid grid-cols-3 gap-2">{[5000, 8000, 12000].map((quick) => <button key={quick} onClick={() => setAmount(quick.toString())} className="rounded-full bg-sun py-2.5 text-xs font-extrabold text-sun-foreground">+ {formatCurrency(quick)}</button>)}</div><div className="numeric-keypad mt-4">{["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => <button key={digit} className="numeric-key" onClick={() => addDigit(digit)}>{digit}</button>)}<button className="numeric-key" onClick={() => setAmount("")} aria-label="Borrar monto"><X size={19} /></button><button className="numeric-key" onClick={() => addDigit("0")}>0</button><button className="numeric-key" onClick={() => setAmount((current) => current.slice(0, -1))} aria-label="Borrar último número"><Minus size={19} /></button></div><Button size="lg" className="mt-4 w-full" disabled={!amount || Number(amount) <= 0} onClick={saveAmount}><Check size={18} /> Confirmar consumo</Button></div></div>}
    </div>
  );
}
