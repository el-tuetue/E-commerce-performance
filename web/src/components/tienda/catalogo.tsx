"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { TIENDA } from "@/config/tienda";
import type { Producto } from "@/lib/datos";
import { useDemo } from "@/lib/demo-store";
import { pasaAroma, pasaEtiqueta, pasaMarca, pasaPrecio, textoBusqueda } from "@/lib/filtros";
import { TarjetaProducto } from "./tarjeta-producto";

// "todos" o el id de una categoría (se definen en src/config/tienda.ts).
type Filtro = string;
const FILTROS: [Filtro, string][] = [["todos", "Todos"], ...TIENDA.categorias.map((c): [Filtro, string] => [c.id, c.nombre])];

// Productos por página: así el pie de página siempre queda cerca, sobre todo en celular.
const POR_PAGINA = TIENDA.porPagina;

function pasaFiltro(p: Producto, f: Filtro) {
  return f === "todos" || p.categorias.includes(f);
}

// Lee ?filtro= y ?q= de la URL (los usan el menú y el buscador del encabezado).
export function Catalogo() {
  const params = useSearchParams();
  // Al cambiar la URL se vuelve a montar con los filtros nuevos.
  return (
    <CatalogoInterno
      key={params.toString()}
      url={params.toString()}
      filtroInicial={params.get("filtro")}
      qInicial={params.get("q") ?? ""}
      marca={params.get("marca")}
      precioId={params.get("precio")}
      aromaId={params.get("aroma")}
      etiqueta={params.get("etiqueta")}
    />
  );
}

type Props = {
  url: string;
  filtroInicial: string | null;
  qInicial: string;
  marca: string | null;
  precioId: string | null;
  aromaId: string | null;
  etiqueta: string | null;
};

function CatalogoInterno({ url, filtroInicial, qInicial, marca, precioId, aromaId, etiqueta }: Props) {
  const rango = TIENDA.presupuestos.find((r) => r.id === precioId);
  const aroma = TIENDA.aromas.find((a) => a.id === aromaId);
  // Filtros activos que vienen de la URL; cada uno se quita con su "x".
  const sin = (clave: string) => {
    const p = new URLSearchParams(url);
    p.delete(clave);
    const resto = p.toString();
    return resto ? `/catalogo?${resto}` : "/catalogo";
  };
  const activos = [
    marca && { clave: "marca", texto: `Marca: ${marca}` },
    rango && { clave: "precio", texto: rango.nombre },
    aroma && { clave: "aroma", texto: `Aroma: ${aroma.nombre}` },
    etiqueta && { clave: "etiqueta", texto: `#${etiqueta}` },
  ].filter((x) => !!x);
  const { productos, stockDe } = useDemo();
  const [filtro, setFiltro] = useState<Filtro>(
    filtroInicial && FILTROS.some(([f]) => f === filtroInicial) ? filtroInicial : "todos",
  );
  const [busqueda, setBusqueda] = useState(qInicial);
  const [orden, setOrden] = useState<"destacados" | "menor" | "mayor">("destacados");
  const [pagina, setPagina] = useState(1);
  const inicio = useRef<HTMLElement>(null);

  const visibles = useMemo(() => {
    const q = busqueda.toLowerCase().trim();
    const lista = productos.filter(
      (p) =>
        p.online &&
        pasaFiltro(p, filtro) &&
        pasaMarca(p, marca) &&
        pasaPrecio(p, precioId) &&
        pasaAroma(p, aromaId) &&
        pasaEtiqueta(p, etiqueta) &&
        (q === "" || textoBusqueda(p).includes(q)),
    );
    const precio = (p: Producto) => Math.min(...p.variantes.map((v) => v.precio));
    if (orden === "menor") lista.sort((a, b) => precio(a) - precio(b));
    if (orden === "mayor") lista.sort((a, b) => precio(b) - precio(a));
    if (orden === "destacados") {
      // Los agotados van al final.
      const disponible = (p: Producto) => (p.variantes.some((v) => stockDe(v.id) > 0) ? 0 : 1);
      lista.sort((a, b) => disponible(a) - disponible(b));
    }
    return lista;
  }, [productos, filtro, busqueda, orden, stockDe, marca, precioId, aromaId, etiqueta]);

  const paginas = Math.max(1, Math.ceil(visibles.length / POR_PAGINA));
  const actual = Math.min(pagina, paginas);
  const enPagina = visibles.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);

  // Al cambiar de página, y una vez pintada la nueva, vuelve al inicio del catálogo.
  const subir = useRef(false);
  const irAPagina = (n: number) => {
    subir.current = true;
    setPagina(n);
  };
  useEffect(() => {
    if (!subir.current) return;
    subir.current = false;
    inicio.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [actual]);

  return (
    <section ref={inicio} id="catalogo" className="mx-auto max-w-[1200px] scroll-mt-32 px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="mb-1 font-serif text-[34px] font-semibold leading-tight sm:text-[40px]">Catálogo</h1>
          <p className="text-sm text-gris sm:text-[15px]">
            {visibles.length} {visibles.length === 1 ? TIENDA.producto.singular : TIENDA.producto.plural}
          </p>
        </div>
        <div className="flex gap-2.5">
          <label className="relative block flex-1 lg:w-60 lg:flex-none">
            <span className="sr-only">Buscar en el catálogo</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gris" aria-hidden />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPagina(1);
              }}
              placeholder="Buscar"
              aria-label="Buscar producto, marca o aroma"
              className="campo h-11 pl-9 text-sm"
            />
          </label>
          <label>
            <span className="sr-only">Ordenar</span>
            <select
              value={orden}
              onChange={(e) => {
                setOrden(e.target.value as typeof orden);
                setPagina(1);
              }}
              className="h-11 rounded-[10px] border border-borde-fuerte bg-superficie px-2.5 text-sm text-tinta"
            >
              <option value="destacados">Destacados</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </label>
        </div>
      </div>

      {/* En celular los filtros van en una sola fila que se desliza hacia el lado. */}
      <div
        role="group"
        aria-label="Filtrar por categoría"
        className="sin-barra -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {FILTROS.map(([f, label]) => (
          <button
            key={f}
            type="button"
            aria-pressed={filtro === f}
            onClick={() => {
              setFiltro(f);
              setPagina(1);
            }}
            className={`h-11 shrink-0 rounded-full border px-[18px] text-sm transition-colors ${
              filtro === f ? "border-marca bg-marca font-semibold text-sobre-marca" : "border-borde-fuerte bg-superficie text-tinta"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activos.length > 0 && (
        <ul aria-label="Filtros activos" className="mb-5 flex flex-wrap gap-2">
          {activos.map((a) => (
            <li key={a.clave}>
              <Link
                href={sin(a.clave)}
                aria-label={`Quitar filtro ${a.texto}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-marca-suave px-3.5 text-sm font-medium text-marca no-underline transition-colors hover:bg-marca hover:text-sobre-marca"
              >
                {a.texto}
                <X className="size-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] sm:gap-5">
        {enPagina.map((p, i) => (
          <TarjetaProducto key={p.slug} producto={p} indice={i} />
        ))}
      </div>
      {visibles.length === 0 && <p className="mt-6 text-center text-gris">No encontramos {TIENDA.producto.plural} con esa búsqueda.</p>}

      {paginas > 1 && (
        <nav aria-label="Páginas del catálogo" className="mt-8 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => irAPagina(actual - 1)}
            disabled={actual === 1}
            aria-label="Página anterior"
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-borde-fuerte bg-superficie text-tinta disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          {Array.from({ length: paginas }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => irAPagina(n)}
              aria-label={`Página ${n}`}
              aria-current={n === actual ? "page" : undefined}
              className={`size-11 rounded-[10px] border text-sm ${
                n === actual ? "border-marca bg-marca font-semibold text-sobre-marca" : "border-borde-fuerte bg-superficie text-tinta"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => irAPagina(actual + 1)}
            disabled={actual === paginas}
            aria-label="Página siguiente"
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-borde-fuerte bg-superficie text-tinta disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </nav>
      )}
    </section>
  );
}
