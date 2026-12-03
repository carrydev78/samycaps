export type HeadwearCategory =
  | "Todas"
  | "Gorras Trail & Running"
  | "Gorras Urbanas"
  | "Trucker Outdoor"
  | "Gorros y Beanies"
  | "Sombreros Trekking";

export type HeadwearTech =
  | "Secado Rápido"
  | "Protección UPF 50+"
  | "Lana Merino"
  | "Impermeable Ripstop";

export type HeadwearSize = "S/M" | "M/L" | "Única";

export type SortOption =
  | "relevancia"
  | "menor-precio"
  | "mayor-precio"
  | "mejor-valorados";

export interface CapColorSwatch {
  name: string;
  hex: string;
}

export interface CapProduct {
  id: string;
  name: string;
  line: string;
  category: Exclude<HeadwearCategory, "Todas">;
  tech: HeadwearTech;
  sizes: HeadwearSize[];
  price: number;
  regularPrice?: number;
  discountPercent?: number;
  badge?: "Nuevo" | "Top Ventas" | "Edición Outdoor";
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  colors: CapColorSwatch[];
}

export function getAssetSrc(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (process.env.NODE_ENV === "development") {
    return `/proxy/3001${normalized}`;
  }
  return normalized;
}

export const HEADWEAR_CATEGORIES: {
  label: HeadwearCategory;
  count: number;
}[] = [
  { label: "Todas", count: 6 },
  { label: "Gorras Trail & Running", count: 1 },
  { label: "Gorras Urbanas", count: 2 },
  { label: "Trucker Outdoor", count: 1 },
  { label: "Gorros y Beanies", count: 1 },
  { label: "Sombreros Trekking", count: 1 },
];

export const HEADWEAR_TECHS: HeadwearTech[] = [
  "Secado Rápido",
  "Protección UPF 50+",
  "Lana Merino",
  "Impermeable Ripstop",
];

export const HEADWEAR_SIZES: HeadwearSize[] = ["S/M", "M/L", "Única"];

export const CATALOG_PRODUCTS: CapProduct[] = [
  {
    id: "nx-trail-aero",
    name: "Gorra Trail AeroVent Pro",
    line: "SAMYCAP TRAIL SERIES",
    category: "Gorras Trail & Running",
    tech: "Secado Rápido",
    sizes: ["S/M", "M/L", "Única"],
    price: 99,
    regularPrice: 129,
    discountPercent: 23,
    badge: "Top Ventas",
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/caps/gorra-trail-naranja.jpg",
    description:
      "Paneles laterales microperforados con láser, banda antisudor de secado ultrarrápido y visera flexible empacable.",
    colors: [
      { name: "Carbón / Naranja", hex: "#ff6b00" },
      { name: "Gris Pizarra", hex: "#333332" },
    ],
  },
  {
    id: "nx-expedition-upf",
    name: "Sombrero Trekking Cordillera UPF 50+",
    line: "SAMYCAP EXPEDITION",
    category: "Sombreros Trekking",
    tech: "Protección UPF 50+",
    sizes: ["S/M", "M/L"],
    price: 139,
    regularPrice: 169,
    discountPercent: 18,
    badge: "Edición Outdoor",
    rating: 4.9,
    reviewsCount: 98,
    image: "/images/caps/sombrero-trekking-oliva.jpg",
    description:
      "Ala ancha de 360° con certificación solar UPF 50+, ventilación perimetral en corona y cordón ajustable contra viento.",
    colors: [
      { name: "Oliva / Arena", hex: "#6b705c" },
      { name: "Arena Desierto", hex: "#EDDFCC" },
    ],
  },
  {
    id: "nx-urban-teal",
    name: "Gorra Urbana Summit 6-Panel",
    line: "SAMYCAP ACTIVE",
    category: "Gorras Urbanas",
    tech: "Protección UPF 50+",
    sizes: ["Única"],
    price: 89,
    badge: "Nuevo",
    rating: 4.8,
    reviewsCount: 76,
    image: "/images/caps/gorra-urbana-teal.jpg",
    description:
      "Tejido mixto algodón-nylon repelente al agua con visera precurvada anatómica y hebilla metálica de perfil bajo.",
    colors: [
      { name: "Teal Profundo", hex: "#148692" },
      { name: "Carbón", hex: "#1e1e1e" },
    ],
  },
  {
    id: "nx-trucker-arena",
    name: "Gorra Trucker Cañón Mesh",
    line: "SAMYCAP LIFESTYLE",
    category: "Trucker Outdoor",
    tech: "Secado Rápido",
    sizes: ["Única"],
    price: 79,
    regularPrice: 99,
    discountPercent: 20,
    rating: 4.7,
    reviewsCount: 114,
    image: "/images/caps/gorra-trucker-arena.jpg",
    description:
      "Frente estructurado en tono arena natural con malla trasera de alta ventilación y ajuste snapback clásico.",
    colors: [
      { name: "Arena / Carbón", hex: "#EDDFCC" },
      { name: "Naranja Terracota", hex: "#ff6b00" },
    ],
  },
  {
    id: "nx-beanie-merino",
    name: "Gorro Térmico Merino Ridge",
    line: "SAMYCAP ALPINE",
    category: "Gorros y Beanies",
    tech: "Lana Merino",
    sizes: ["S/M", "M/L", "Única"],
    price: 109,
    badge: "Nuevo",
    rating: 5.0,
    reviewsCount: 64,
    image: "/images/caps/gorro-beanie-carbon.jpg",
    description:
      "Tejido acanalado en mezcla de lana merino termorreguladora que mantiene el calor incluso en condiciones húmedas.",
    colors: [
      { name: "Negro Carbón", hex: "#1e1e1e" },
      { name: "Teal Montaña", hex: "#148692" },
    ],
  },
  {
    id: "nx-5panel-ripstop",
    name: "Gorra 5-Panel Storm Ripstop",
    line: "SAMYCAP TECHWEAR",
    category: "Gorras Urbanas",
    tech: "Impermeable Ripstop",
    sizes: ["Única"],
    price: 119,
    regularPrice: 145,
    discountPercent: 18,
    badge: "Top Ventas",
    rating: 4.9,
    reviewsCount: 89,
    image: "/images/caps/gorra-5panel-negra.jpg",
    description:
      "Nylon antidesgarro con acabado DWR repelente a lluvia ligera, costuras selladas y cinta trasera de ajuste rápido.",
    colors: [
      { name: "Negro / Teal", hex: "#181c32" },
      { name: "Teal Glaciar", hex: "#148692" },
    ],
  },
];
