export type PlaceType = "Cafetería" | "Coworking";
export type CrowdLevel = "Tranquilo" | "Medio" | "Lleno";

export type Place = {
  id: string;
  name: string;
  neighborhood: string;
  type: PlaceType;
  address: string;
  image: string;
  gallery: string[];
  walkingMinutes: number;
  distance: string;
  plugs: number;
  plugsAtTable: boolean;
  wifiDown: number;
  wifiUp: number;
  crowd: CrowdLevel;
  verifiedDays: number;
  confirmations: number;
  openNow: boolean;
  hours: string;
  description: string;
  price: string;
  position: { x: number; y: number };
  occupancy: number[];
};

const images = {
  cortado: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
  ventana: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85",
  mesa: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=85",
  living: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
  barra: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=85",
  rincon: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85",
  oficina: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  escritorio: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
};

export const places: Place[] = [
  {
    id: "casa-lumbre",
    name: "Casa Lumbre",
    neighborhood: "Palermo",
    type: "Cafetería",
    address: "Gorriti 4380, Palermo",
    image: images.cortado,
    gallery: [images.cortado, images.mesa, images.ventana],
    walkingMinutes: 4,
    distance: "320 m",
    plugs: 8,
    plugsAtTable: true,
    wifiDown: 86,
    wifiUp: 42,
    crowd: "Tranquilo",
    verifiedDays: 1,
    confirmations: 4,
    openNow: true,
    hours: "Lun a dom · 8:00–20:00",
    description: "Luz natural, mesas amplias y un patio interno donde se puede hablar sin levantar la voz.",
    price: "Consumición mínima · $6.500",
    position: { x: 47, y: 32 },
    occupancy: [20, 35, 58, 70, 45, 30],
  },
  {
    id: "la-sobremesa",
    name: "La Sobremesa",
    neighborhood: "Villa Crespo",
    type: "Cafetería",
    address: "Camargo 672, Villa Crespo",
    image: images.ventana,
    gallery: [images.ventana, images.rincon, images.barra],
    walkingMinutes: 7,
    distance: "560 m",
    plugs: 6,
    plugsAtTable: true,
    wifiDown: 48,
    wifiUp: 23,
    crowd: "Medio",
    verifiedDays: 2,
    confirmations: 6,
    openNow: true,
    hours: "Lun a sáb · 8:30–19:30",
    description: "Un clásico de esquina con barra al ventanal, buen café y enchufes en casi todas las mesas.",
    price: "Consumición mínima · $5.800",
    position: { x: 29, y: 51 },
    occupancy: [35, 52, 78, 66, 54, 40],
  },
  {
    id: "nodo-norte",
    name: "Nodo Norte",
    neighborhood: "Colegiales",
    type: "Coworking",
    address: "Zapiola 1512, Colegiales",
    image: images.oficina,
    gallery: [images.oficina, images.escritorio, images.living],
    walkingMinutes: 10,
    distance: "800 m",
    plugs: 24,
    plugsAtTable: true,
    wifiDown: 142,
    wifiUp: 78,
    crowd: "Tranquilo",
    verifiedDays: 0,
    confirmations: 9,
    openNow: true,
    hours: "Lun a vie · 8:00–21:00",
    description: "Pase por día con escritorio, cabinas para calls, cocina y café de especialidad ilimitado.",
    price: "Pase día · $18.000",
    position: { x: 63, y: 18 },
    occupancy: [25, 42, 63, 56, 48, 22],
  },
  {
    id: "barrio-y-punto",
    name: "Barrio & Punto",
    neighborhood: "Belgrano",
    type: "Cafetería",
    address: "Sucre 2188, Belgrano",
    image: images.mesa,
    gallery: [images.mesa, images.living, images.cortado],
    walkingMinutes: 12,
    distance: "950 m",
    plugs: 3,
    plugsAtTable: false,
    wifiDown: 24,
    wifiUp: 11,
    crowd: "Lleno",
    verifiedDays: 5,
    confirmations: 3,
    openNow: true,
    hours: "Todos los días · 8:00–20:30",
    description: "Pequeño y luminoso. Ideal para una hora de trabajo, aunque al mediodía suele llenarse.",
    price: "Consumición mínima · $5.000",
    position: { x: 78, y: 37 },
    occupancy: [45, 65, 92, 88, 75, 60],
  },
  {
    id: "club-margarita",
    name: "Club Margarita",
    neighborhood: "Almagro",
    type: "Cafetería",
    address: "Medrano 488, Almagro",
    image: images.barra,
    gallery: [images.barra, images.ventana, images.mesa],
    walkingMinutes: 15,
    distance: "1,2 km",
    plugs: 4,
    plugsAtTable: false,
    wifiDown: 16,
    wifiUp: 7,
    crowd: "Medio",
    verifiedDays: 7,
    confirmations: 2,
    openNow: true,
    hours: "Lun a dom · 9:00–20:00",
    description: "Buena música y brunch todo el día. Mejor para tareas offline que para videollamadas.",
    price: "Consumición mínima · $7.200",
    position: { x: 41, y: 72 },
    occupancy: [30, 48, 70, 82, 65, 44],
  },
  {
    id: "taller-recoleta",
    name: "Taller Recoleta",
    neighborhood: "Recoleta",
    type: "Coworking",
    address: "Juncal 1673, Recoleta",
    image: images.escritorio,
    gallery: [images.escritorio, images.oficina, images.rincon],
    walkingMinutes: 18,
    distance: "1,4 km",
    plugs: 18,
    plugsAtTable: true,
    wifiDown: 95,
    wifiUp: 55,
    crowd: "Medio",
    verifiedDays: 3,
    confirmations: 5,
    openNow: true,
    hours: "Lun a vie · 9:00–20:00",
    description: "Ambiente silencioso, sillas cómodas y terraza. Tiene lockers y cabinas sin costo extra.",
    price: "Pase día · $16.500",
    position: { x: 72, y: 62 },
    occupancy: [18, 38, 62, 70, 58, 32],
  },
  {
    id: "patio-sur",
    name: "Patio Sur",
    neighborhood: "San Telmo",
    type: "Cafetería",
    address: "Defensa 1084, San Telmo",
    image: images.living,
    gallery: [images.living, images.rincon, images.ventana],
    walkingMinutes: 21,
    distance: "1,7 km",
    plugs: 2,
    plugsAtTable: false,
    wifiDown: 12,
    wifiUp: 5,
    crowd: "Lleno",
    verifiedDays: 9,
    confirmations: 1,
    openNow: false,
    hours: "Mar a dom · 10:00–19:00",
    description: "Patio colonial y mesas compartidas. Lindo para inspirarse, menos práctico para enchufar.",
    price: "Consumición mínima · $6.000",
    position: { x: 84, y: 82 },
    occupancy: [20, 45, 75, 90, 80, 50],
  },
  {
    id: "cafe-guazu",
    name: "Café Guazú",
    neighborhood: "Chacarita",
    type: "Cafetería",
    address: "Jorge Newbery 3582, Chacarita",
    image: images.rincon,
    gallery: [images.rincon, images.cortado, images.barra],
    walkingMinutes: 24,
    distance: "1,9 km",
    plugs: 7,
    plugsAtTable: true,
    wifiDown: 62,
    wifiUp: 31,
    crowd: "Tranquilo",
    verifiedDays: 1,
    confirmations: 4,
    openNow: true,
    hours: "Lun a dom · 8:00–20:00",
    description: "Mesas al fondo, pocas interrupciones y wifi estable. El rincón favorito de los vecinos remotos.",
    price: "Consumición mínima · $5.500",
    position: { x: 16, y: 25 },
    occupancy: [15, 30, 50, 58, 42, 25],
  },
];

export const getPlace = (id: string) => places.find((place) => place.id === id);

export const occupancyLabels = ["8–10", "10–12", "12–14", "14–16", "16–18", "18–20"];

export function wifiTone(mbps: number) {
  if (mbps >= 40) return "good";
  if (mbps >= 20) return "medium";
  return "low";
}
