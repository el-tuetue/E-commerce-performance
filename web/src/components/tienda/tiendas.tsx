import { ArrowUpRight, MessageCircle } from "lucide-react";
import { TIENDA } from "@/config/tienda";
import { linkWhatsApp } from "@/lib/whatsapp";

// Tiendas físicas (TIENDA.sucursales) y, si existe, el bloque para mayoristas.
export function Tiendas() {
  const { sucursales, mayoristas, contacto } = TIENDA;
  const mapa = (direccion: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${TIENDA.nombre} ${direccion}`)}`;

  return (
    <section id="tiendas" aria-labelledby="titulo-tiendas" className="mx-auto max-w-[1200px] scroll-mt-28 px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
        <div>
          <h2 id="titulo-tiendas" className="font-serif text-[32px] font-semibold leading-tight sm:text-[42px]">
            Nuestras tiendas
          </h2>
          <p className="mt-1 text-[15px] text-gris">Retira gratis tu compra o ven a probar los perfumes. {contacto.horario}</p>
          <ul className="mt-5 divide-y divide-borde overflow-hidden rounded-2xl border border-borde bg-superficie">
            {sucursales.map((s) => (
              <li key={s.direccion} className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  <p className="font-semibold">{s.nombre}</p>
                  <p className="text-sm text-gris">{s.direccion}</p>
                </div>
                <a
                  href={mapa(s.direccion)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[10px] border border-borde-fuerte px-3.5 text-sm font-medium text-tinta no-underline transition-colors hover:border-marca"
                >
                  Cómo llegar
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gris">
            ¿No sabes cuál elegir?{" "}
            <a href={linkWhatsApp(`Hola ${TIENDA.nombre}, ¿me pueden recomendar un perfume?`)} target="_blank" rel="noopener noreferrer" className="font-medium text-marca underline underline-offset-2">
              Escríbenos y te recomendamos
            </a>
          </p>
        </div>

        {mayoristas && (
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-oscuro p-6 text-white sm:p-8">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2.5px] text-claro">Mayoristas</p>
              <h3 className="font-serif text-[28px] font-semibold leading-tight sm:text-[34px]">{mayoristas.titulo}</h3>
              <p className="mt-2 leading-relaxed text-humo">{mayoristas.texto}</p>
            </div>
            <a
              href={linkWhatsApp(`Hola ${TIENDA.nombre}, quiero información de precios mayoristas.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-boton px-5 font-semibold text-boton-texto no-underline sm:self-start"
            >
              <MessageCircle className="size-5" aria-hidden />
              Pedir lista mayorista
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
