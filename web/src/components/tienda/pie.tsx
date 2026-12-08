import { Emblema } from "@/components/logo";
import { TIENDA } from "@/config/tienda";
import { linkMapa } from "@/lib/filtros";
import { linkWhatsApp } from "@/lib/whatsapp";

const LINK = "text-gris underline-offset-2 hover:text-marca hover:underline";

export function Pie() {
  const { contacto } = TIENDA;
  return (
    <footer className="border-t border-borde bg-superficie">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-5 px-4 pb-4 pt-6 text-sm leading-relaxed sm:gap-6 sm:px-6 sm:pb-5 sm:pt-10 lg:grid-cols-4">
        <div className="col-span-2 flex items-center gap-3 lg:col-span-1 lg:block">
          <Emblema className="size-14 text-xl lg:mb-3 lg:size-16" />
          <div>
            <p className="font-serif text-2xl font-semibold leading-tight lg:mb-2 lg:text-[26px]">{TIENDA.nombre}</p>
            <p className="text-gris">{TIENDA.descripcion}</p>
          </div>
        </div>
        <div>
          <p className="mb-1 font-semibold sm:mb-2">{TIENDA.sucursales.length > 1 ? "Nuestras tiendas" : "Visítanos"}</p>
          {TIENDA.sucursales.length > 1 ? (
            <ul className="text-gris">
              {TIENDA.sucursales.map((s) => (
                <li key={s.direccion}>
                  <a href={linkMapa(s.direccion)} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {s.direccion}
                  </a>
                </li>
              ))}
              <li>{contacto.horario}</li>
            </ul>
          ) : (
            <p className="text-gris">
              {contacto.direccion}
              <br />
              {contacto.horario}
            </p>
          )}
        </div>
        <div>
          <p className="mb-1 font-semibold sm:mb-2">Contacto</p>
          <ul>
            <li>
              <a href={contacto.whatsappUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                WhatsApp {contacto.whatsapp}
              </a>
            </li>
            <li>
              <a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                Instagram {contacto.instagram}
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <p className="mb-1 font-semibold sm:mb-2">Ayuda</p>
          <ul>
            {[
              ["Cambios y devoluciones", `Hola ${TIENDA.nombre}, quiero hacer un cambio o devolución.`],
              ["Seguimiento de pedido", `Hola ${TIENDA.nombre}, quiero saber el estado de mi pedido.`],
              ["Precios mayoristas", `Hola ${TIENDA.nombre}, quiero información de precios mayoristas.`],
            ].map(([texto, mensaje]) => (
              <li key={texto}>
                <a href={linkWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {TIENDA.creditosFotos ? (
        <details className="mx-auto max-w-[1200px] px-4 pb-5 text-xs text-gris sm:px-6">
          <summary className="inline-flex min-h-11 cursor-pointer items-center underline-offset-2 hover:underline">
            © {TIENDA.nombre} · Créditos de fotos · precios referenciales
          </summary>
          <p className="pb-2">
            <bdi>{TIENDA.creditosFotos}</bdi>
          </p>
        </details>
      ) : (
        <p className="mx-auto max-w-[1200px] px-4 pb-5 text-xs text-gris sm:px-6">© {TIENDA.nombre} · Precios referenciales.</p>
      )}
    </footer>
  );
}
