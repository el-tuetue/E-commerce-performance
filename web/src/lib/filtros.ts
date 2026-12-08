import { TIENDA } from "@/config/tienda";
import type { Producto } from "./datos";

// Filtros del catálogo que llegan por la URL (?marca=, ?precio=, ?aroma=).
// Los rangos de precio y los aromas se definen en src/config/tienda.ts.

export const precioDesde = (p: Producto) => Math.min(...p.variantes.map((v) => v.precio));

export function pasaPrecio(p: Producto, id: string | null) {
  const r = TIENDA.presupuestos.find((x) => x.id === id);
  if (!r) return true;
  const precio = precioDesde(p);
  return precio >= r.min && (r.max === undefined || precio < r.max);
}

export function pasaAroma(p: Producto, id: string | null) {
  const a = TIENDA.aromas.find((x) => x.id === id);
  if (!a) return true;
  const texto = `${p.caracteristicas.join(" ")} ${(p.etiquetas ?? []).join(" ")}`.toLowerCase();
  return a.claves.some((c) => texto.includes(c));
}

export const pasaMarca = (p: Producto, marca: string | null) => !marca || p.marca === marca;

export const pasaEtiqueta = (p: Producto, etiqueta: string | null) => !etiqueta || (p.etiquetas ?? []).includes(etiqueta);

export const linkEtiqueta = (etiqueta: string) => `/catalogo?etiqueta=${encodeURIComponent(etiqueta)}`;

// Etiquetas más usadas en los productos (para "Notas más buscadas").
export function etiquetasPopulares(productos: Producto[], cuantas: number) {
  const cuenta = new Map<string, number>();
  for (const p of productos) for (const e of p.etiquetas ?? []) cuenta.set(e, (cuenta.get(e) ?? 0) + 1);
  return [...cuenta.entries()]
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, cuantas);
}

// Texto donde busca el buscador: nombre, marca, etiquetas y "inspirado en".
export const textoBusqueda = (p: Producto) =>
  `${p.nombre} ${p.marca} ${p.caracteristicas.join(" ")} ${(p.etiquetas ?? []).join(" ")} ${p.inspiradoEn ?? ""}`.toLowerCase();

export const linkMapa = (direccion: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${TIENDA.nombre} ${direccion}`)}`;
