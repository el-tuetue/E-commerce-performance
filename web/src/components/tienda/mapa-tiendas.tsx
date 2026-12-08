"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { TIENDA } from "@/config/tienda";
import { linkMapa } from "@/lib/filtros";

// Mapa de Google con la tienda elegida; al tocar otra tienda de la lista, el mapa se mueve.
export function MapaTiendas() {
  const tiendas = TIENDA.sucursales;
  const [elegida, setElegida] = useState(0);
  const t = tiendas[elegida];
  if (!t) return null;
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(`${t.nombre}, ${t.direccion}`)}&z=16&output=embed`;

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr] lg:gap-6">
      <ul className="divide-y divide-borde overflow-hidden rounded-2xl border border-borde bg-superficie lg:order-none">
        {tiendas.map((s, i) => {
          const activa = i === elegida;
          return (
            <li key={s.direccion}>
              <button
                type="button"
                aria-pressed={activa}
                onClick={() => setElegida(i)}
                className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors sm:px-5 ${activa ? "bg-marca-suave" : "hover:bg-panel"}`}
              >
                <MapPin className={`mt-0.5 size-5 shrink-0 ${activa ? "text-acento" : "text-gris"}`} aria-hidden />
                <span className="min-w-0">
                  <span className="block font-semibold text-tinta">{s.nombre}</span>
                  <span className="block text-sm text-gris">{s.direccion}</span>
                </span>
              </button>
            </li>
          );
        })}
        <li className="px-4 py-3.5 text-sm text-gris sm:px-5">Horario: {TIENDA.contacto.horario}</li>
      </ul>

      <div className="overflow-hidden rounded-2xl border border-borde bg-panel">
        <iframe
          key={embed}
          title={`Mapa: ${t.nombre}`}
          src={embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[320px] w-full sm:h-[420px]"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borde bg-superficie px-4 py-3">
          <p className="text-sm">
            <span className="font-semibold">{t.nombre}</span> · <span className="text-gris">{t.direccion}</span>
          </p>
          <a
            href={linkMapa(t.direccion)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] bg-marca px-4 text-sm font-semibold text-sobre-marca no-underline hover:bg-marca-oscuro"
          >
            Cómo llegar
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
