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
  const texto = p.caracteristicas.join(" ").toLowerCase();
  return a.claves.some((c) => texto.includes(c));
}

export const pasaMarca = (p: Producto, marca: string | null) => !marca || p.marca === marca;

// Texto donde busca el buscador: nombre, marca, etiquetas y "inspirado en".
export const textoBusqueda = (p: Producto) =>
  `${p.nombre} ${p.marca} ${p.caracteristicas.join(" ")} ${p.inspiradoEn ?? ""}`.toLowerCase();

export const linkMapa = (direccion: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${TIENDA.nombre} ${direccion}`)}`;
