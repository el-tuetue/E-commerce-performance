import Link from "next/link";
import { TIENDA } from "@/config/tienda";
import { PRODUCTOS } from "@/lib/datos";
import { etiquetasPopulares, linkEtiqueta, pasaAroma, pasaPrecio } from "@/lib/filtros";

// "Encuentra tu perfume": atajos al catálogo por presupuesto y por aroma, con cuántos hay de cada uno.
export function Encuentra() {
  const online = PRODUCTOS.filter((p) => p.online);
  const grupos = [
    {
      titulo: "Por presupuesto",
      items: TIENDA.presupuestos.map((r) => ({
        texto: r.nombre,
        href: `/catalogo?precio=${r.id}`,
        n: online.filter((p) => pasaPrecio(p, r.id)).length,
      })),
    },
    {
      titulo: "Por aroma",
      items: TIENDA.aromas.map((a) => ({
        texto: a.nombre,
        href: `/catalogo?aroma=${a.id}`,
        n: online.filter((p) => pasaAroma(p, a.id)).length,
      })),
    },
    {
      titulo: "Notas más buscadas",
      items: etiquetasPopulares(online, 12).map(([e, n]) => ({ texto: `#${e}`, href: linkEtiqueta(e), n })),
    },
  ];

  return (
    <section aria-labelledby="titulo-encuentra" className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-6">
      <div className="rounded-2xl border border-borde bg-superficie p-5 sm:p-7">
        <h2 id="titulo-encuentra" className="font-serif text-[26px] font-semibold leading-tight sm:text-[30px]">
          Encuentra tu perfume
        </h2>
        <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-8">
          {grupos.map((g, gi) => (
            <div key={g.titulo} className={gi === 2 ? "lg:col-span-2" : ""}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[1.8px] text-gris">{g.titulo}</p>
              <ul className="sin-barra -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                {g.items
                  .filter((i) => i.n > 0)
                  .map((i) => (
                    <li key={i.href} className="shrink-0">
                      <Link
                        href={i.href}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-borde-fuerte bg-fondo px-4 text-sm font-medium text-tinta no-underline transition-colors hover:border-marca hover:bg-marca hover:text-sobre-marca"
                      >
                        {i.texto}
                        <span className="text-xs font-normal opacity-60">{i.n}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
