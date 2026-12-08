"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { Producto } from "@/lib/datos";
import { pasaEtiquetas } from "@/lib/filtros";

// Filtro por notas (las `etiquetas` de cada producto): se pueden marcar varias y
// solo quedan los perfumes que tienen TODAS las elegidas. Cada nota muestra
// cuántos perfumes quedarían al sumarla; las que dejarían 0 se esconden.
export function SelectorNotas({
  productos,
  seleccion,
  onCambiar,
  visiblesAlInicio = 14,
  oscuro = false,
}: {
  productos: Producto[]; // lista sobre la que se cuenta (ya filtrada por lo demás)
  seleccion: string[];
  onCambiar: (nuevas: string[]) => void;
  visiblesAlInicio?: number;
  oscuro?: boolean;
}) {
  const [todas, setTodas] = useState(false);

  // Orden fijo por popularidad, así las notas no saltan de lugar al elegir.
  const popularidad = new Map<string, number>();
  for (const p of productos) for (const e of p.etiquetas ?? []) popularidad.set(e, (popularidad.get(e) ?? 0) + 1);
  const orden = [...popularidad.keys()].sort((a, b) => popularidad.get(b)! - popularidad.get(a)! || a.localeCompare(b));

  const quedan = productos.filter((p) => pasaEtiquetas(p, seleccion));
  const cuenta = new Map<string, number>();
  for (const p of quedan) for (const e of p.etiquetas ?? []) cuenta.set(e, (cuenta.get(e) ?? 0) + 1);

  const opciones = orden.filter((e) => seleccion.includes(e) || (cuenta.get(e) ?? 0) > 0);
  const mostradas = todas ? opciones : opciones.slice(0, Math.max(visiblesAlInicio, seleccion.length));
  const ocultas = opciones.length - mostradas.length;

  const alternar = (e: string) => onCambiar(seleccion.includes(e) ? seleccion.filter((x) => x !== e) : [...seleccion, e]);

  const base = oscuro
    ? "border-white/25 bg-white/5 text-white hover:border-white"
    : "border-borde-fuerte bg-superficie text-tinta hover:border-marca";
  const activa = oscuro ? "border-white bg-white text-[#170d0e]" : "border-marca bg-marca text-sobre-marca";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {mostradas.map((e) => {
        const elegida = seleccion.includes(e);
        return (
          <button
            key={e}
            type="button"
            aria-pressed={elegida}
            onClick={() => alternar(e)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium capitalize transition-colors ${elegida ? activa : base}`}
          >
            {elegida && <Check className="size-3.5" strokeWidth={2.8} aria-hidden />}
            {e}
            {!elegida && <span className="text-xs font-normal opacity-55">{cuenta.get(e)}</span>}
          </button>
        );
      })}
      {ocultas > 0 && (
        <button type="button" onClick={() => setTodas(true)} className={`h-10 px-2 text-sm font-medium underline underline-offset-2 ${oscuro ? "text-white/80 hover:text-white" : "text-gris hover:text-tinta"}`}>
          Ver {ocultas} más
        </button>
      )}
      {seleccion.length > 0 && (
        <button type="button" onClick={() => onCambiar([])} className={`h-10 px-2 text-sm font-medium underline underline-offset-2 ${oscuro ? "text-white/80 hover:text-white" : "text-gris hover:text-tinta"}`}>
          Limpiar
        </button>
      )}
    </div>
  );
}
