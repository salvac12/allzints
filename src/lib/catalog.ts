import type { Product, LegacyProduct } from "@/types/product";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function legacyToProduct(p: LegacyProduct): Product {
  return {
    _id: p.id,
    nombre: p.nombre,
    slug: slugify(p.nombre),
    precio: p.precio,
    categoria: p.categoria,
    imagen: { _type: "image", asset: { _ref: "", _type: "reference" } },
    imagenUrl: `/images/productos/${p.imagen}`,
    descripcion: p.descripcion,
    materiales: p.materiales,
    dimensiones: p.dimensiones,
    stock: 10,
    oldId: p.id,
  };
}

export const categoryLabels: Record<string, string> = {
  bolsos: "Bolsos",
  etnicas: "Zintas Étnicas",
  tapiceria: "Zintas Tapicería",
  "mini-etnicas": "Mini Zintas Étnicas",
  "mini-gobelino": "Mini Zintas Gobelino",
  llaveros: "Llaveros",
  otros: "Otros",
};

// "Zintas" agrupa las dos familias de Zintas de móvil.
export const zintasCategorias = ["etnicas", "tapiceria"] as const;

// ---------------------------------------------------------------------------
// Secciones de la tienda
// ---------------------------------------------------------------------------
// Cada sección es una entrada del menú y agrupa una o varias categorías.
export const secciones = [
  { id: "zintas", label: "Zintas", categorias: ["etnicas", "tapiceria"] },
  {
    id: "mini",
    label: "Mini Zintas",
    categorias: ["mini-etnicas", "mini-gobelino"],
  },
  { id: "bolsos", label: "Bolsos", categorias: ["bolsos"] },
  { id: "llaveros", label: "Llaveros", categorias: ["llaveros"] },
  { id: "otros", label: "Otros", categorias: [] },
] as const;

export type SeccionId = (typeof secciones)[number]["id"];

// Secciones OCULTAS en la tienda. No se borra nada: productos, fotos y textos
// siguen en el proyecto. Para volver a mostrar una sección, quítala de aquí.
const SECCIONES_OCULTAS: readonly SeccionId[] = [
  "mini",
  "bolsos",
  "llaveros",
  "otros",
];

export const esSeccionVisible = (id: SeccionId): boolean =>
  !SECCIONES_OCULTAS.includes(id);

export const seccionesVisibles = secciones.filter((s) =>
  esSeccionVisible(s.id)
);

const categoriasVisibles = new Set<string>(
  seccionesVisibles.flatMap((s) => s.categorias)
);

// ¿Se puede ver (y comprar) un producto de esta categoría?
export const esCategoriaVisible = (categoria: string): boolean =>
  categoriasVisibles.has(categoria);

// ¿Es válido este filtro del catálogo (?categoria=...)? Acepta "todos",
// el id de una sección visible o una categoría visible.
export const esFiltroVisible = (filtro: string): boolean =>
  filtro === "todos" ||
  seccionesVisibles.some((s) => s.id === filtro) ||
  esCategoriaVisible(filtro);
