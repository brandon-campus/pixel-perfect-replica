import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowLeft, ArrowUpRight, BadgeDollarSign, Bell, Building2, Check, ChevronDown, CircleDollarSign, Coffee, LayoutDashboard, MapPin, Menu, Plus, Search, Settings, Store, TrendingUp, UserRound, UsersRound, Wifi, X } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { Button } from "@/components/button";
import { places } from "@/data/places";
import { calculateCommission, formatCurrency } from "@/lib/local";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "Administración · Coworks Coffee" },
    { name: "description", content: "Panel de administración de lugares, locales, usuarios y comisiones de Coworks Coffee." },
    { property: "og:title", content: "Administración de Coworks Coffee" },
    { property: "og:description", content: "La operación de Coworks Coffee en una sola vista." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AdminPage,
});

type Tab = "dashboard" | "lugares" | "locales" | "usuarios";
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "lugares", label: "Lugares", icon: MapPin },
  { id: "locales", label: "Locales y cobros", icon: Store },
  { id: "usuarios", label: "Usuarios", icon: UsersRound },
] as const;

type PlaceRow = { id: string; name: string; neighborhood: string; type: string; plugs: number; wifi: number; crowd: string; occupancy: number[]; active: boolean };
const initialRows: PlaceRow[] = places.map((place) => ({ id: place.id, name: place.name, neighborhood: place.neighborhood, type: place.type, plugs: place.plugs, wifi: place.wifiDown, crowd: place.crowd, occupancy: place.occupancy, active: true }));

function AdminPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [rows, setRows] = useState(initialRows);
  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [newPlace, setNewPlace] = useState({ name: "", neighborhood: "Palermo", type: "Cafetería", plugs: "4", wifi: "50", crowd: "Tranquilo", occupancy: [20, 35, 58, 70, 45, 30] });
  const filteredRows = useMemo(() => rows.filter((row) => `${row.name} ${row.neighborhood}`.toLowerCase().includes(search.toLowerCase())), [rows, search]);
  const title = navItems.find((item) => item.id === tab)?.label ?? "Dashboard";

  const addPlace = (event: FormEvent) => {
    event.preventDefault();
    if (!newPlace.name.trim()) return;
    setRows((current) => [...current, { id: `nuevo-${current.length + 1}`, name: newPlace.name, neighborhood: newPlace.neighborhood, type: newPlace.type, plugs: Number(newPlace.plugs), wifi: Number(newPlace.wifi), crowd: newPlace.crowd, occupancy: newPlace.occupancy, active: true }]);
    setFormOpen(false);
    setNewPlace({ name: "", neighborhood: "Palermo", type: "Cafetería", plugs: "4", wifi: "50", crowd: "Tranquilo", occupancy: [20, 35, 58, 70, 45, 30] });
    toast.success("Lugar agregado al listado");
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar p-5 max-md:p-4">
        <div className="flex items-center justify-between"><Brand compact /><button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menú">{mobileMenu ? <X /> : <Menu />}</button></div>
        <div className="mt-7 rounded-2xl bg-card/5 p-3 max-md:hidden"><p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Espacio de trabajo</p><p className="mt-1 text-sm font-bold">Coworks HQ</p></div>
        <nav className={cn("mt-7 space-y-1 max-md:mt-4 max-md:flex max-md:gap-2 max-md:overflow-x-auto max-md:space-y-0", !mobileMenu && "max-md:hidden")} aria-label="Administración">{navItems.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => { setTab(id); setMobileMenu(false); }} className={cn("admin-nav-item w-full max-md:w-auto max-md:shrink-0", tab === id && "admin-nav-item-active")}><Icon size={18} />{label}</button>)}</nav>
        <div className="absolute inset-x-5 bottom-6 max-md:hidden"><button className="admin-nav-item w-full"><Settings size={18} /> Configuración</button><Link to="/" className="admin-nav-item mt-2"><ArrowLeft size={18} /> Volver a la app</Link><div className="mt-5 flex items-center gap-3 border-t border-admin-sidebar-foreground/10 pt-5"><span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">JR</span><div><p className="text-xs font-bold">Julián Rossi</p><p className="text-[10px] opacity-50">Administrador</p></div></div></div>
      </aside>
      <main className="admin-main mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs text-muted-foreground">Coworks Coffee / {title}</p><h1 className="mt-1 text-2xl font-extrabold tracking-[-0.04em]">{title}</h1></div><div className="flex items-center gap-3"><div className="relative hidden lg:block"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar lugares..." className="admin-field w-56 pl-9" /></div><button className="relative grid size-10 place-items-center rounded-full border border-border bg-card" aria-label="Notificaciones"><Bell size={17} /><span className="absolute right-2 top-2 size-2 rounded-full bg-primary" /></button>{tab === "lugares" && <Button size="sm" onClick={() => setFormOpen(true)}><Plus size={15} /> Nuevo lugar</Button>}</div></header>

        {tab === "dashboard" && <Dashboard onPlaces={() => setTab("lugares")} />}
        {tab === "lugares" && <PlacesTable rows={filteredRows} onToggle={(id) => setRows((current) => current.map((row) => row.id === id ? { ...row, active: !row.active } : row))} onNew={() => setFormOpen(true)} />}
        {tab === "locales" && <BusinessTable />}
        {tab === "usuarios" && <UsersTable />}
      </main>

      {formOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/35 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="new-place-title"><form onSubmit={addPlace} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[24px] bg-card p-6 shadow-float"><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-primary">NUEVO EN LA RED</p><h2 id="new-place-title" className="mt-1 text-2xl font-extrabold tracking-tight">Agregar un lugar</h2></div><button type="button" onClick={() => setFormOpen(false)} className="grid size-9 place-items-center rounded-full bg-secondary" aria-label="Cerrar"><X size={17} /></button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="sm:col-span-2"><AdminLabel>Nombre del lugar</AdminLabel><input required value={newPlace.name} onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })} className="admin-field" placeholder="Ej. Café de los miércoles" /></label><label><AdminLabel>Barrio</AdminLabel><select value={newPlace.neighborhood} onChange={(e) => setNewPlace({ ...newPlace, neighborhood: e.target.value })} className="admin-field">{["Palermo", "Villa Crespo", "Colegiales", "Belgrano", "Almagro", "Recoleta", "San Telmo", "Chacarita"].map((item) => <option key={item}>{item}</option>)}</select></label><label><AdminLabel>Tipo</AdminLabel><select value={newPlace.type} onChange={(e) => setNewPlace({ ...newPlace, type: e.target.value })} className="admin-field"><option>Cafetería</option><option>Coworking</option></select></label><label><AdminLabel>Enchufes</AdminLabel><input type="number" min="0" required value={newPlace.plugs} onChange={(e) => setNewPlace({ ...newPlace, plugs: e.target.value })} className="admin-field" /></label><label><AdminLabel>Wifi bajada (Mbps)</AdminLabel><input type="number" min="0" required value={newPlace.wifi} onChange={(e) => setNewPlace({ ...newPlace, wifi: e.target.value })} className="admin-field" /></label><label className="sm:col-span-2"><AdminLabel>Ocupación habitual</AdminLabel><select value={newPlace.crowd} onChange={(e) => setNewPlace({ ...newPlace, crowd: e.target.value })} className="admin-field"><option>Tranquilo</option><option>Medio</option><option>Lleno</option></select></label><fieldset className="sm:col-span-2"><legend className="mb-1 text-xs font-bold">Ocupación por franja (%)</legend><p className="mb-3 text-[11px] text-muted-foreground">Cargá una estimación para cada franja de dos horas.</p><div className="grid grid-cols-3 gap-2">{["8–10 h", "10–12 h", "12–14 h", "14–16 h", "16–18 h", "18–20 h"].map((label, index) => <label key={label}><span className="mb-1.5 block text-[10px] font-semibold text-muted-foreground">{label}</span><input aria-label={`Ocupación ${label}`} type="number" min="0" max="100" required value={newPlace.occupancy[index] ?? 0} onChange={(e) => setNewPlace({ ...newPlace, occupancy: newPlace.occupancy.map((value, valueIndex) => valueIndex === index ? Number(e.target.value) : value) })} className="admin-field px-2 text-center" /></label>)}</div></fieldset></div><div className="mt-7 flex justify-end gap-2"><Button variant="ghost" onClick={() => setFormOpen(false)}>Cancelar</Button><Button type="submit"><Plus size={16} /> Agregar lugar</Button></div></form></div>}
    </div>
  );
}

function Dashboard({ onPlaces }: { onPlaces: () => void }) {
  return <div className="mt-7 animate-enter"><section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><MetricCard icon={UsersRound} label="Usuarios activos" value="38" note="Meta mensual: 50" progress={76} /><MetricCard icon={Activity} label="Check-ins del mes" value="146" note="+24% vs. octubre" /><MetricCard icon={CircleDollarSign} label="Comisión generada" value={formatCurrency(48630)} note="10% del consumo" /><MetricCard icon={BadgeDollarSign} label="Comisión cobrada" value={formatCurrency(32400)} note="67% cobrado" progress={67} /></section><div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]"><section className="admin-card p-6"><div className="flex items-start justify-between"><div><h2 className="text-base font-extrabold">Actividad de la comunidad</h2><p className="mt-1 text-xs text-muted-foreground">Check-ins de los últimos 7 días</p></div><span className="status-pill status-paid"><TrendingUp size={12} /> 24% este mes</span></div><div className="mt-8 flex h-52 items-end gap-3 border-b border-border pb-0">{[42, 65, 48, 78, 58, 91, 72].map((value, index) => <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2 text-center"><span className="text-[10px] font-bold text-muted-foreground">{Math.round(value * 0.42)}</span><div className={cn("rounded-t-lg bg-coffee/15", index === 5 && "bg-primary")} style={{ height: `${value}%` }} /><span className="pb-2 text-[10px] font-semibold text-muted-foreground">{["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][index]}</span></div>)}</div></section><section className="admin-card p-6"><div className="flex items-center justify-between"><div><h2 className="text-base font-extrabold">Meta de usuarios</h2><p className="mt-1 text-xs text-muted-foreground">Noviembre 2026</p></div><span className="grid size-9 place-items-center rounded-xl bg-sun"><UsersRound size={17} /></span></div><div className="mt-7 flex items-end gap-2"><p className="text-5xl font-extrabold tracking-[-0.07em]">38</p><p className="pb-1 text-sm text-muted-foreground">/ 50 activos</p></div><div className="mt-5 h-3 overflow-hidden rounded-full bg-secondary"><div className="h-full w-[76%] rounded-full bg-primary" /></div><p className="mt-4 text-xs leading-5 text-muted-foreground">Faltan <strong className="text-foreground">12 usuarios activos</strong> para alcanzar la meta. Van 76%.</p><div className="mt-6 rounded-2xl bg-secondary p-4"><p className="text-xs font-bold">Dato para seguir</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Palermo concentra el 42% de los check-ins. Casa Lumbre lidera la semana.</p></div></section></div><section className="admin-card mt-5 overflow-hidden"><div className="flex items-center justify-between p-5"><div><h2 className="text-base font-extrabold">Lugares con más actividad</h2><p className="mt-1 text-xs text-muted-foreground">Check-ins verificados esta semana</p></div><button onClick={onPlaces} className="inline-flex items-center gap-1 text-xs font-bold text-primary">Ver todos <ArrowUpRight size={14} /></button></div><PlacesTable rows={initialRows.slice(0, 3)} embedded /></section></div>;
}

function MetricCard({ icon: Icon, label, value, note, progress }: { icon: typeof UsersRound; label: string; value: string; note: string; progress?: number }) {
  return <div className="admin-card p-5"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground">{label}</p><span className="grid size-9 place-items-center rounded-xl bg-secondary text-coffee"><Icon size={17} /></span></div><p className="mt-3 text-2xl font-extrabold tracking-[-0.045em]">{value}</p>{progress !== undefined && <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>}<p className="mt-2 text-[11px] text-muted-foreground">{note}</p></div>;
}

function PlacesTable({ rows, onToggle, onNew, embedded = false }: { rows: PlaceRow[]; onToggle?: (id: string) => void; onNew?: () => void; embedded?: boolean }) {
  return <div className={cn(!embedded && "admin-card mt-7 overflow-hidden animate-enter")}><div className="overflow-x-auto"><table className="admin-table min-w-[760px]"><thead><tr><th>Lugar</th><th>Tipo</th><th>Enchufes</th><th>Wifi</th><th>Ocupación por franja</th><th>Estado</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-secondary"><Coffee size={16} /></span><div><p className="font-bold">{row.name}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{row.neighborhood}</p></div></div></td><td>{row.type}</td><td>{row.plugs}</td><td><span className={cn("status-pill", row.wifi >= 20 ? "status-paid" : "status-pending")}><Wifi size={11} /> {row.wifi} Mbps</span></td><td><div className="flex items-end gap-1" title={`Ocupación por franja: ${row.occupancy.join("%, ")}%`}>{row.occupancy.map((value, index) => <span key={index} className="w-1.5 rounded-t-sm bg-coffee/30" style={{ height: `${Math.max(5, value * 0.28)}px` }} />)}</div><p className="mt-1 text-[10px] text-muted-foreground">{row.crowd} · pico {Math.max(...row.occupancy)}%</p></td><td>{onToggle ? <button onClick={() => onToggle(row.id)} className={cn("status-pill", row.active ? "status-paid" : "status-pending")}><span className={cn("size-1.5 rounded-full", row.active ? "bg-success" : "bg-warning")} />{row.active ? "Activo" : "Pausado"}</button> : <span className="status-pill status-paid">Activo</span>}</td></tr>)}</tbody></table></div>{rows.length === 0 && <div className="p-10 text-center text-sm text-muted-foreground">No hay lugares que coincidan con tu búsqueda.</div>}{onNew && <div className="border-t border-border p-4"><Button variant="outline" size="sm" onClick={onNew}><Plus size={14} /> Agregar otro lugar</Button></div>}</div>;
}

function BusinessTable() {
  const businesses = [{ name: "Casa Lumbre", owner: "Ana Torres", commission: 10, total: 184200, paid: true }, { name: "Nodo Norte", owner: "Diego Paz", commission: 10, total: 126800, paid: true }, { name: "La Sobremesa", owner: "Mora Silva", commission: 10, total: 94700, paid: false }, { name: "Taller Recoleta", owner: "Bruno Costa", commission: 12, total: 81400, paid: false }];
  return <div className="admin-card mt-7 animate-enter overflow-hidden"><div className="overflow-x-auto"><table className="admin-table min-w-[720px]"><thead><tr><th>Local</th><th>Responsable</th><th>Comisión</th><th>Consumo del mes</th><th>A cobrar</th><th>Estado de cobro</th></tr></thead><tbody>{businesses.map((business) => <tr key={business.name}><td><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-secondary"><Building2 size={16} /></span><strong>{business.name}</strong></div></td><td>{business.owner}</td><td>{business.commission}%</td><td>{formatCurrency(business.total)}</td><td className="font-bold">{formatCurrency(calculateCommission(business.total))}</td><td><span className={cn("status-pill", business.paid ? "status-paid" : "status-pending")}>{business.paid ? <Check size={11} /> : <CircleDollarSign size={11} />}{business.paid ? "Cobrado" : "Pendiente"}</span></td></tr>)}</tbody></table></div></div>;
}

function UsersTable() {
  const users = [{ name: "Martina García", email: "martina@email.com", checkins: 12, last: "Hoy, 12:42" }, { name: "Julián Ruiz", email: "julian@email.com", checkins: 8, last: "Hoy, 12:18" }, { name: "Sofía López", email: "sofia@email.com", checkins: 6, last: "Hoy, 11:55" }, { name: "Nicolás Benítez", email: "nico@email.com", checkins: 4, last: "Ayer, 17:20" }, { name: "Lucía Fernández", email: "lucia@email.com", checkins: 3, last: "Ayer, 10:05" }];
  return <div className="admin-card mt-7 animate-enter overflow-hidden"><div className="overflow-x-auto"><table className="admin-table min-w-[650px]"><thead><tr><th>Usuario</th><th>Email</th><th>Check-ins</th><th>Última actividad</th><th>Estado</th></tr></thead><tbody>{users.map((user) => <tr key={user.email}><td><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-sun text-[10px] font-extrabold">{user.name.split(" ").map((part) => part[0]).join("")}</span><strong>{user.name}</strong></div></td><td className="text-muted-foreground">{user.email}</td><td>{user.checkins}</td><td>{user.last}</td><td><span className="status-pill status-paid">Activo</span></td></tr>)}</tbody></table></div></div>;
}

function AdminLabel({ children }: { children: React.ReactNode }) {
  return <span className="mb-2 block text-xs font-bold">{children}</span>;
}
