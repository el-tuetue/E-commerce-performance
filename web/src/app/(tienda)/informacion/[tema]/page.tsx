import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { MapaTiendas } from "@/components/tienda/mapa-tiendas";
import { TIENDA } from "@/config/tienda";
import { linkWhatsApp } from "@/lib/whatsapp";

// Páginas de los beneficios (100% originales, tiendas, despacho, pago): textos en TIENDA.beneficios.
export async function generateStaticParams() {
  return TIENDA.beneficios.map((b) => ({ tema: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/informacion/[tema]">): Promise<Metadata> {
  const { tema } = await params;
  return { title: TIENDA.beneficios.find((b) => b.id === tema)?.titulo ?? "Información" };
}

// El acceso a `params` va dentro de Suspense (igual que en las fichas de producto).
export default function PaginaInformacion({ params }: PageProps<"/informacion/[tema]">) {
  return (
    <Suspense fallback={<main className="min-h-[70vh]" />}>
      {params.then(({ tema }) => (
        <Informacion tema={tema} />
      ))}
    </Suspense>
  );
}

function Informacion({ tema }: { tema: string }) {
  const b = TIENDA.beneficios.find((x) => x.id === tema);
  if (!b) notFound();
  const Icono = b.icono;

  return (
    <main className="mx-auto max-w-[1200px] px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-6">
      <nav aria-label="Ruta" className="mb-4 flex flex-wrap gap-2 text-sm text-gris">
        <Link href="/" className="text-gris underline-offset-2 hover:underline">
          Inicio
        </Link>
        <span aria-hidden>/</span>
        <span className="text-tinta">{b.titulo}</span>
      </nav>

      {/* Pestañas para pasar de un tema a otro. */}
      <nav aria-label="Información" className="sin-barra -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {TIENDA.beneficios.map(({ id, icono: I, titulo }) => {
          const actual = id === b.id;
          return (
            <Link
              key={id}
              href={`/informacion/${id}`}
              aria-current={actual ? "page" : undefined}
              className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium no-underline transition-colors ${
                actual ? "border-marca bg-marca text-sobre-marca" : "border-borde-fuerte bg-superficie text-tinta hover:border-marca"
              }`}
            >
              <I className="size-4" aria-hidden />
              {titulo}
            </Link>
          );
        })}
      </nav>

      <header className="mb-6 flex items-start gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-marca-suave sm:size-14">
          <Icono className="size-6 text-acento" aria-hidden />
        </span>
        <div>
          <h1 className="font-serif text-[34px] font-semibold leading-tight sm:text-[44px]">{b.titulo}</h1>
          <p className="mt-1 max-w-[640px] text-[15px] leading-relaxed text-gris sm:text-base">{b.detalle.intro}</p>
        </div>
      </header>

      {b.detalle.mapa && <MapaTiendas />}

      {b.detalle.puntos.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {b.detalle.puntos.map((p) => (
            <li key={p} className="flex items-start gap-3 rounded-xl border border-borde bg-superficie p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-acento" strokeWidth={2.5} aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/catalogo"
          className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-marca px-5 font-semibold text-sobre-marca no-underline hover:bg-marca-oscuro"
        >
          Ver perfumes
          <ArrowRight className="size-[18px]" aria-hidden />
        </Link>
        <a
          href={linkWhatsApp(`Hola ${TIENDA.nombre}, tengo una consulta sobre: ${b.titulo}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-borde-fuerte px-5 font-medium text-tinta no-underline hover:border-marca"
        >
          <MessageCircle className="size-[18px]" aria-hidden />
          ¿Dudas? Escríbenos
        </a>
      </div>
    </main>
  );
}
