import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { TIENDA } from "@/config/tienda";
import { PRODUCTOS, formatoPrecio } from "@/lib/datos";

// Portada fija (reemplaza al carrusel cuando TIENDA.portada existe).
// Fondo de "seda" dibujado en SVG, así no depende de una foto.
function Seda() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="seda-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a0609" />
          <stop offset=".5" stopColor="#7d1520" />
          <stop offset="1" stopColor="#1a0405" />
        </linearGradient>
        <linearGradient id="seda-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140304" />
          <stop offset=".55" stopColor="#5e1018" />
          <stop offset="1" stopColor="#0d0203" />
        </linearGradient>
        <filter id="seda-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <rect width="1200" height="640" fill="#0b0607" />
      <g filter="url(#seda-blur)">
        <path d="M-100 470 C 220 280, 430 660, 720 410 S 1110 170, 1350 320 L1350 760 L-100 760Z" fill="url(#seda-a)" opacity=".95" />
        <path d="M-100 150 C 200 30, 400 370, 660 220 S 1010 -30, 1350 110 L1350 -60 L-100 -60Z" fill="url(#seda-b)" opacity=".85" />
        <path d="M280 760 C 460 520, 660 560, 840 390 S 1110 280, 1320 440" stroke="#a3202c" strokeWidth="70" fill="none" opacity=".32" />
        <path d="M520 -40 C 640 140, 820 120, 960 260 S 1180 380, 1300 300" stroke="#c23440" strokeWidth="22" fill="none" opacity=".22" />
        <path d="M600 640 C 720 470, 900 500, 1040 360" stroke="#e0606b" strokeWidth="8" fill="none" opacity=".18" />
      </g>
    </svg>
  );
}

export function Portada() {
  const p = TIENDA.portada;
  if (!p) return null;
  const favoritos = p.favoritos
    .map((s) => PRODUCTOS.find((x) => x.slug === s))
    .filter((x) => x !== undefined);

  return (
    <section className="relative overflow-hidden bg-[#0b0607] text-white">
      <Seda />
      {/* Oscurece el lado del texto para que se lea bien sobre la seda. */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:pt-20">
        <div className="animate-subir">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#eba3a9] sm:text-[13px]">{p.eyebrow}</p>
          <h1 className="font-serif text-[44px] font-semibold leading-[1.02] sm:text-[68px]">{p.titulo}</h1>
          <p className="mt-4 max-w-[520px] text-base leading-relaxed text-white/80 sm:text-lg">{p.texto}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={p.cta.href}
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-vino px-6 font-semibold text-white no-underline transition-colors hover:bg-vino-oscuro sm:h-[52px]"
            >
              {p.cta.texto}
              <ArrowRight className="size-[18px]" aria-hidden />
            </Link>
            <Link
              href={p.ctaSecundario.href}
              className="inline-flex h-12 items-center rounded-[10px] border border-white/40 px-6 font-medium text-white no-underline transition-colors hover:border-white sm:h-[52px]"
            >
              {p.ctaSecundario.texto}
            </Link>
          </div>
          {p.prueba &&
            (TIENDA.contacto.instagramUrl ? (
              <a
                href={TIENDA.contacto.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
              >
                {p.prueba}
              </a>
            ) : (
              <p className="mt-5 text-sm text-white/60">{p.prueba}</p>
            ))}
        </div>

        {favoritos.length > 0 && (
          <aside aria-labelledby="titulo-favoritos" className="hidden rounded-2xl border border-white/10 bg-[#140a0b]/90 p-5 lg:block">
            <h2 id="titulo-favoritos" className="mb-1 text-sm font-semibold uppercase tracking-[2px] text-[#eba3a9]">
              Los favoritos de la tienda
            </h2>
            <ul className="divide-y divide-white/10">
              {favoritos.map((f) => {
                const precio = Math.min(...f.variantes.map((v) => v.precio));
                return (
                  <li key={f.slug}>
                    <Link href={`/producto/${f.slug}`} className="group flex items-center gap-4 py-3.5 text-white no-underline">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.foto} alt="" className="h-[72px] w-[58px] shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] uppercase tracking-[1.4px] text-white/55">{f.marca}</span>
                        <span className="block truncate font-semibold group-hover:underline">{f.nombre}</span>
                        <span className="block text-sm text-white/70">{f.resumen}</span>
                      </span>
                      <span className="font-semibold">{formatoPrecio(precio)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        {/* Beneficios en una franja de texto, sin tarjetas. */}
        {/* Cada beneficio lleva a su página con más detalle. */}
        <ul className="grid grid-cols-2 gap-2 border-t border-white/15 pt-5 sm:flex sm:flex-wrap lg:col-span-2">
          {TIENDA.beneficios.map(({ id, icono: Icono, titulo }) => (
            <li key={id}>
              <Link
                href={`/informacion/${id}`}
                className="group flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 py-1.5 pl-3 pr-3 text-[13px] font-medium leading-tight sm:pr-2.5 text-white/90 no-underline transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white sm:text-sm"
              >
                <Icono className="size-4 shrink-0 text-[#eba3a9]" aria-hidden />
                <span>{titulo}</span>
                <ChevronRight className="ml-auto hidden size-4 shrink-0 opacity-60 sm:block transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
