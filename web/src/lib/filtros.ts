import { TIENDA } from "@/config/tienda";
import type { Producto } from "./datos";

// Filtros del catálogo que llegan por la URL (?marca=, ?precio=, ?etiqueta=nota1,nota2).
// Los rangos de precio se definen en src/config/tienda.ts.

export const precioDesde = (p: Producto) => Math.min(...p.variantes.map((v) => v.precio));

export function pasaPrecio(p: Producto, id: string | null) {
  const r = TIENDA.presupuestos.find((x) => x.id === id);
  if (!r) return true;
  const precio = precioDesde(p);
  return precio >= r.min && (r.max === undefined || precio < r.max);
}

export const pasaMarca = (p: Producto, marca: string | null) => !marca || p.marca === marca;

// Notas (etiquetas): el perfume debe tener TODAS las elegidas.
export const pasaEtiquetas = (p: Producto, elegidas: string[]) => elegidas.every((e) => (p.etiquetas ?? []).includes(e));

export const linkEtiqueta = (etiqueta: string) => `/catalogo?etiqueta=${encodeURIComponent(etiqueta)}`;
export const linkEtiquetas = (etiquetas: string[]) => `/catalogo?etiqueta=${etiquetas.map(encodeURIComponent).join(",")}`;

// Texto donde busca el buscador: nombre, marca, etiquetas y "inspirado en".
export const textoBusqueda = (p: Producto) =>
  `${p.nombre} ${p.marca} ${p.caracteristicas.join(" ")} ${(p.etiquetas ?? []).join(" ")} ${p.inspiradoEn ?? ""}`.toLowerCase();

export const linkMapa = (direccion: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${TIENDA.nombre} ${direccion}`)}`;
