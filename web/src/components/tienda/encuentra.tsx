"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Gift } from "lucide-react";
import { TIENDA } from "@/config/tienda";
import { useDemo } from "@/lib/demo-store";
import { linkEtiquetas, pasaEtiquetas, pasaPrecio, precioDesde } from "@/lib/filtros";
import { SelectorNotas } from "./selector-notas";
import { TarjetaProducto } from "./tarjeta-producto";

// "$30 mil" a partir de 30000.
const enMiles = (n: number) => `$${Math.round(n / 1000)} mil`;

// Por presupuesto: tarjetas de rango (TIENDA.presupuestos) que muestran los perfumes de ese rango aquí mismo.
export function PorPresupuesto() {
  const { productos } = useDemo();
  const rangos = TIENDA.presupuestos;
  const [elegido, setElegido] = useState(rangos.find((r) => r.destacado)?.id ?? rangos[0]?.id);
  const rango = rangos.find((r) => r.id === elegido);
  if (!rango) return null;
  const online = productos.filter((p) => p.online);
  const enRango = online.filter((p) => pasaPrecio(p, rango.id)).sort((a, b) => precioDesde(a) - precioDesde(b));

  return (
    <section aria-labelledby="titulo-presupuesto" className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-6 sm:pb-12">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 id="titulo-presupuesto" className="flex items-center gap-2.5 font-serif text-[28px] font-semibold leading-tight sm:text-[34px]">
          <Gift className="size-6 text-acento sm:size-7" aria-hidden />
          Por presupuesto
        </h2>
        <Link href={`/catalogo?precio=${rango.id}`} className="hidden items-center gap-1.5 text-sm font-semibold text-acento no-underline hover:underline sm:inline-flex">
          Ver todos en este rango
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div role="tablist" aria-label="Rangos de precio" className="sin-barra -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 pt-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3 sm:px-0">
        {rangos.map((r) => {
          const activo = r.id === rango.id;
          const n = online.filter((p) => pasaPrecio(p, r.id)).length;
          const arriba = r.max === undefined ? "Más de" : r.min === 0 ? "Hasta" : `${enMiles(r.min)} a`;
          const grande = r.max === undefined ? enMiles(r.min) : enMiles(r.max);
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={activo}
              onClick={() => setElegido(r.id)}
              className={`relative w-[44%] shrink-0 overflow-hidden rounded-xl border p-3.5 text-left transition sm:w-auto sm:p-4 ${
                activo
                  ? "border-vino bg-vino text-white shadow-[0_10px_24px_rgba(165,29,41,.28)]"
                  : "border-borde bg-superficie text-tinta hover:-translate-y-0.5 hover:border-borde-fuerte hover:shadow-[0_8px_20px_rgba(20,10,10,.08)]"
              }`}
            >
              <span className={`block text-xs ${activo ? "text-white/80" : "text-gris"}`}>{arriba}</span>
              <span className="block text-[24px] font-bold leading-tight sm:text-[28px]">{grande}</span>
              <span className={`mt-1 block pr-7 text-xs sm:text-[13px] ${activo ? "text-white/85" : "text-gris"}`}>
                {r.texto} · {n}
              </span>
              {/* Frasco pequeño decorativo, como en las tiendas de referencia. */}
              <svg aria-hidden viewBox="0 0 24 36" className={`absolute bottom-3 right-3 h-9 w-6 ${activo ? "text-white/90" : "text-claro"}`}>
                <rect x="9" y="0" width="6" height="6" rx="1" fill="currentColor" />
                <rect x="3" y="7" width="18" height="29" rx="4" fill="currentColor" />
              </svg>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-label={rango.nombre} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
        {enRango.slice(0, 4).map((p, i) => (
          <TarjetaProducto key={p.slug} producto={p} indice={i} />
        ))}
      </div>
      <Link
        href={`/catalogo?precio=${rango.id}`}
        className="mt-4 inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-borde-fuerte px-4 text-sm font-semibold text-tinta no-underline hover:border-marca sm:hidden"
      >
        Ver los {enRango.length} de este rango
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}

// Busca por notas: se marcan varias y el botón lleva al catálogo con los que tienen todas.
export function PorNotas() {
  const { productos } = useDemo();
  const [seleccion, setSeleccion] = useState<string[]>([]);
  const online = productos.filter((p) => p.online);
  const n = online.filter((p) => pasaEtiquetas(p, seleccion)).length;

  return (
    <section aria-labelledby="titulo-notas" className="mx-auto max-w-[1200px] px-4 pt-10 sm:px-6 sm:pt-12">
      <div className="rounded-2xl bg-oscuro p-5 text-white sm:p-8">
        <h2 id="titulo-notas" className="font-serif text-[28px] font-semibold leading-tight sm:text-[34px]">
          ¿Qué aroma buscas?
        </h2>
        <p className="mb-4 mt-1 text-[15px] text-humo">Elige una o varias notas: te mostramos los perfumes que las tienen todas.</p>
        <SelectorNotas productos={online} seleccion={seleccion} onCambiar={setSeleccion} oscuro />
        <Link
          href={seleccion.length ? linkEtiquetas(seleccion) : "/catalogo"}
          className="mt-5 inline-flex h-12 items-center gap-2 rounded-[10px] bg-boton px-5 font-semibold text-boton-texto no-underline"
        >
          {seleccion.length ? `Ver ${n} ${n === 1 ? TIENDA.producto.singular : TIENDA.producto.plural}` : "Ver todo el catálogo"}
          <ArrowRight className="size-[18px]" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
