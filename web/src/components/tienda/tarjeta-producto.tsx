"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatoPrecio, nombreVariante, variantePrincipal, type Producto } from "@/lib/datos";
import { useDemo } from "@/lib/demo-store";
import { VENTA_WHATSAPP } from "@/config/tienda";
import { BotonWhatsApp } from "./boton-whatsapp";
import { linkEtiqueta } from "@/lib/filtros";

export function TarjetaProducto({ producto, indice = 0 }: { producto: Producto; indice?: number }) {
  const { stockDe, agregarAlCarrito, avisar, estado } = useDemo();

  // La tarjeta agrega la primera variante con stock.
  const principal = variantePrincipal(producto, stockDe);
  const stockTotal = producto.variantes.reduce((s, v) => s + stockDe(v.id), 0);
  const stockPrincipal = stockDe(principal.id);
  const agotado = stockTotal === 0;
  const enCarrito = (estado.carrito[principal.id] ?? 0) > 0;

  // Precio más bajo y, si esa opción está en oferta, su precio anterior.
  const masBarata = producto.variantes.reduce((a, b) => (b.precio < a.precio ? b : a));
  const antes = masBarata.precioAntes;
  const descuento = antes ? Math.round((1 - masBarata.precio / antes) * 100) : 0;
  // "Desde" solo si las opciones tienen precios distintos.
  const varios = new Set(producto.variantes.map((v) => v.precio)).size > 1;

  const etiqueta = agotado ? "Agotado" : producto.nuevo ? "Nuevo" : producto.badge;

  const stock = agotado
    ? { txt: "Sin stock por ahora", clase: "text-gris" }
    : stockTotal <= 2
      ? { txt: stockTotal === 1 ? "Última unidad" : "Últimas 2 unidades", clase: "text-alerta" }
      : { txt: "Disponible en tienda", clase: "text-ok" };

  const agregar = () => {
    if (stockPrincipal === 0) return;
    if (agregarAlCarrito(principal.id)) avisar(`${producto.marca} ${producto.nombre} agregado al carrito`);
    else avisar(`No queda más stock de ${producto.nombre} ${nombreVariante(principal)}`);
  };

  const href = `/producto/${producto.slug}`;

  return (
    <article
      className="group animate-subir flex flex-col overflow-hidden rounded-xl border border-borde bg-superficie shadow-[0_1px_2px_rgba(20,10,10,.05)] transition duration-300 hover:border-borde-fuerte hover:shadow-[0_14px_30px_rgba(20,10,10,.12)]"
      style={{ animationDelay: `${indice * 0.05}s` }}
    >
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-crema">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={producto.foto}
          alt={`${producto.marca} ${producto.nombre}`}
          loading="lazy"
          className={`size-full object-cover transition duration-500 group-hover:scale-[1.03] ${agotado ? "opacity-70 grayscale-[0.8]" : ""}`}
        />
        {etiqueta && (
          <span
            className={`absolute left-0 top-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[1.5px] sm:text-[11px] ${
              agotado ? "bg-superficie text-gris" : "bg-oscuro text-white"
            }`}
          >
            {etiqueta}
          </span>
        )}
        {antes && !agotado && (
          <>
            <span className="sr-only">En oferta</span>
            <span
              aria-hidden
              className="pointer-events-none absolute -right-10 top-4 w-36 rotate-45 bg-oferta py-1 text-center text-[11px] font-bold uppercase tracking-[2.5px] text-white shadow-[0_2px_6px_rgba(0,0,0,.25)]"
            >
              Oferta
            </span>
          </>
        )}
        {producto.avisoFoto && (
          <span className="absolute bottom-2 left-2 rounded bg-black/45 px-1.5 py-0.5 text-[10px] text-white/90">{producto.avisoFoto}</span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[1.4px] text-gris">{producto.marca}</p>
        <Link href={href} className="mt-0.5 line-clamp-2 text-[15px] font-semibold leading-snug text-tinta hover:text-acento sm:text-base">
          {producto.nombre}
        </Link>
        <p className="mt-0.5 text-xs text-gris sm:text-[13px]">{producto.resumen}</p>
        {producto.inspiradoEn && (
          <p className="mt-0.5 line-clamp-1 text-xs text-gris sm:text-[13px]">
            Inspirado en <span className="font-medium text-tinta">{producto.inspiradoEn}</span>
          </p>
        )}

        {producto.etiquetas && producto.etiquetas.length > 0 && (
          <ul aria-label="Etiquetas" className="mt-1.5 flex flex-wrap gap-x-2 text-xs">
            {producto.etiquetas.slice(0, 3).map((e) => (
              <li key={e}>
                <Link href={linkEtiqueta(e)} className="text-acento no-underline hover:underline">
                  #{e}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {antes && <span className="text-[13px] text-gris line-through">{formatoPrecio(antes)}</span>}
          <span className={`text-lg font-bold leading-tight ${antes ? "text-oferta-texto" : "text-tinta"}`}>
            {varios && <span className="text-xs font-normal text-gris">Desde </span>}
            {formatoPrecio(masBarata.precio)}
          </span>
          {antes && <span className="rounded bg-oferta-fondo px-1.5 py-0.5 text-[11px] font-bold text-oferta-texto">-{descuento}%</span>}
        </div>
        <p className={`mt-1 flex items-center gap-1.5 text-xs ${stock.clase}`}>
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          {stock.txt}
        </p>

        <div className="mt-auto pt-3">
          {VENTA_WHATSAPP && !agotado ? (
            <BotonWhatsApp producto={producto} variante={principal} texto="Consultar" className="h-11 w-full px-4 text-sm" />
          ) : stockPrincipal === 0 && !agotado ? (
            <Link
              href={href}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-borde-fuerte text-sm font-medium text-tinta no-underline hover:border-marca"
            >
              Ver opciones
            </Link>
          ) : (
            <button
              type="button"
              onClick={agregar}
              disabled={agotado}
              className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors ${
                agotado
                  ? "cursor-not-allowed bg-linea text-gris"
                  : enCarrito
                    ? "border border-marca bg-marca-suave text-marca"
                    : "border border-borde-fuerte bg-superficie text-tinta hover:border-marca hover:bg-marca hover:text-sobre-marca"
              }`}
            >
              {!agotado && <ShoppingBag className="size-4" aria-hidden />}
              {agotado ? (
                "Sin stock"
              ) : enCarrito ? (
                "Agregar otro"
              ) : (
                <>
                  <span className="sm:hidden">Agregar</span>
                  <span className="hidden sm:inline">Agregar al carrito</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
