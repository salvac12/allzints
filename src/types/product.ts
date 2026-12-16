// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface Product {
  _id: string;
  nombre: string;
  slug: string;
  precio: number;
  categoria:
    | "bolsos"
    | "etnicas"
    | "tapiceria"
    | "mini-etnicas"
    | "mini-gobelino"
    | "llaveros";
  imagen: SanityImage;
  imagenUrl?: string;
  galeriaUrls?: string[];
  galeria?: SanityImage[];
  descripcion: string;
  materiales: string[];
  dimensiones?: string;
  stock: number;
  oldId?: string;
}

// Legacy product format (from JSON, used during migration)
export interface LegacyProduct {
  id: string;
  nombre: string;
  precio: number;
  categoria:
    | "bolsos"
    | "etnicas"
    | "tapiceria"
    | "mini-etnicas"
    | "mini-gobelino"
    | "llaveros";
  imagen: string;
  // Segunda foto: la Zinta puesta en la modelo (opcional)
  imagenModelo?: string;
  // Unidades disponibles (opcional; si falta, se considera disponible)
  stock?: number;
  descripcion: string;
  materiales: string[];
  dimensiones?: string;
}

export interface CartItem {
  _id: string;
  oldId?: string;
  nombre: string;
  slug: string;
  precio: number;
  categoria: string;
  imagenUrl: string;
  quantity: number;
}
