// ============================================================================
//  CONFIGURACIÓN DE LA TIENDA
//  Este es el archivo que se edita para cada cliente: nombre, contacto,
//  categorías, portada y textos. Los colores están en src/app/globals.css
//  (@theme) y los productos en src/lib/datos.ts.
//  Configuración actual: Perfumarte, Concepción (prototipo).
// ============================================================================

import { CreditCard, MessageCircle, ShieldCheck, Store, Truck, type LucideIcon } from "lucide-react";

// Cómo se vende:
// - "online": carrito y pago en la página (Mercado Pago / Webpay).
// - "whatsapp": catálogo; cada producto tiene un botón que abre el chat de la tienda.
// Se elige con la variable NEXT_PUBLIC_MODO_VENTA al publicar (por defecto "online").
export const VENTA_WHATSAPP = process.env.NEXT_PUBLIC_MODO_VENTA === "whatsapp";

export type Categoria = {
  id: string; // se usa en la URL: /catalogo?filtro=<id>
  nombre: string;
  descripcion: string; // texto corto bajo el nombre en la portada
  foto: string;
  pos?: string; // encuadre de la foto (CSS object-position)
  enPortada?: boolean; // false = solo aparece como filtro del catálogo (no en la portada ni en el menú)
};

export type Slide = {
  foto: string;
  alt: string;
  eyebrow: string;
  titulo: string;
  texto: string;
  cta: string;
  href: string;
  lado: "left" | "right"; // de qué lado va la tarjeta de texto
  pos?: string; // encuadre de la foto; en celular se ve solo una parte
};

export type Sucursal = { nombre: string; direccion: string };

// Portada fija con fondo de seda (reemplaza al carrusel de `slides`).
export type Portada = {
  eyebrow: string;
  titulo: string;
  texto: string;
  cta: { texto: string; href: string };
  ctaSecundario: { texto: string; href: string };
  prueba?: string; // línea pequeña bajo los botones (ej: seguidores en Instagram)
  favoritos: string[]; // slugs que se muestran al lado del título (en computador)
};

export type Mayoristas = { titulo: string; texto: string };

// Rangos del bloque "Por presupuesto" de la portada (también filtran el catálogo con ?precio=).
// destacado: el rango que aparece elegido al entrar.
export type Presupuesto = { id: string; nombre: string; texto: string; min: number; max?: number; destacado?: boolean };

// Cada beneficio tiene su página en /informacion/[id] (la franja de la portada lleva ahí).
// mapa: true muestra el mapa con las tiendas (TIENDA.sucursales).
export type Beneficio = {
  id: string;
  icono: LucideIcon;
  titulo: string;
  texto: string;
  detalle: { intro: string; puntos: string[]; mapa?: boolean };
};

export type Vitrina = {
  id: string;
  eyebrow: string;
  titulo: string;
  texto: string;
  slugs: string[]; // productos que se muestran (4 se ve mejor)
  href: string;
  cta: string;
};

// Producto que se carga con "Rellenar con un ejemplo" en el panel (Agregar producto).
export type EjemploProducto = {
  nombre: string;
  marca: string;
  categorias: string[];
  resumen: string;
  descripcion: string;
  caracteristicas: string[];
  foto: string;
  variantes: { nombre: string; precio: string; stock: string; codigo: string }[];
};

export const TIENDA = {
  // --- Marca ---
  nombre: "Perfumarte",
  bajada: "Perfumes", // texto pequeño bajo el nombre en el logo
  descripcion: VENTA_WHATSAPP
    ? "Expertos en perfumería: perfumes originales árabes, de diseñador y de nicho. Consulta por WhatsApp y retira en nuestras tiendas de Concepción."
    : "Expertos en perfumería: perfumes originales árabes, de diseñador y de nicho. Retiro gratis en nuestras tiendas de Concepción o despacho a domicilio.",
  // Logo: una imagen en /public, o "" para usar las iniciales del nombre.
  // El archivo actual mide 150 px (sacado de Instagram): no mostrarlo a más de 72 px hasta tener el original.
  logo: "/logo.png",
  // Tema con el que abre la tienda la primera vez ("oscuro" o "claro"); el cliente lo puede cambiar con el botón.
  temaPorDefecto: "oscuro" as "oscuro" | "claro",

  // Franja superior (en celular se muestra la versión corta).
  aviso: {
    corto: "Perfumes 100% originales · Retiro gratis",
    largo: VENTA_WHATSAPP
      ? "Expertos en perfumería · Perfumes 100% originales · Consulta por WhatsApp · Retiro en nuestras tiendas de Concepción"
      : "Expertos en perfumería · Perfumes 100% originales · Retiro gratis en nuestras tiendas de Concepción · Pago seguro",
  },

  // --- Contacto y local ---
  contacto: {
    direccion: "O'Higgins 780, Concepción", // tienda principal
    horario: "[HORARIO DE ATENCIÓN]",
    whatsapp: "[NÚMERO]",
    whatsappUrl: "https://wa.me/", // ej: https://wa.me/56912345678
    instagram: "@perfumarteperfumes",
    instagramUrl: "https://www.instagram.com/perfumarteperfumes/",
  },

  // Tiendas donde se puede retirar (sacadas del Instagram de la tienda; confirmar con el cliente).
  sucursales: [
    { nombre: "Perfumarte O'Higgins", direccion: "O'Higgins 780, Concepción" },
    { nombre: "Perfumarte en Espacio Huellas", direccion: "Castellón 396, Concepción" },
    { nombre: "Perfumarte Vega Monumental", direccion: "Vega Monumental, local 238, Concepción" },
    { nombre: "Perfumarte Privé (nicho)", direccion: "Barros Arana 645, Concepción" },
  ] as Sucursal[],

  // --- Envío y pago ---
  envio: {
    costo: 3990, // costo de ejemplo del despacho
    cobertura: "[COMUNAS DEL GRAN CONCEPCIÓN]",
    preparacion: "[TIEMPO DE PREPARACIÓN]",
  },
  cuotas: VENTA_WHATSAPP ? "Consulta disponibilidad y medios de pago por WhatsApp" : "Paga con débito, crédito o en cuotas con Mercado Pago",

  // --- Catálogo ---
  // Un perfume puede estar en varias categorías (ej: "Árabes" y "Hombre").
  categorias: [
    { id: "arabe", nombre: "Árabes", descripcion: "Lattafa, Armaf, Rasasi, Afnan", foto: "/fotos/ilustraciones/lattafa-khamrah.svg", pos: "center 20%" },
    { id: "mujer", nombre: "Mujer", descripcion: "Lattafa Yara, Chanel, YSL", foto: "/fotos/ilustraciones/chanel-coco-mademoiselle.svg", pos: "center 20%" },
    { id: "hombre", nombre: "Hombre", descripcion: "Asad, Club de Nuit, Dior", foto: "/fotos/ilustraciones/dior-sauvage.svg", pos: "center 20%" },
    { id: "unisex", nombre: "Unisex", descripcion: "Para compartir", foto: "/fotos/ilustraciones/rasasi-dhan-oud.svg", enPortada: false },
    { id: "disenador", nombre: "Diseñador", descripcion: "Dior, Chanel, YSL y más", foto: "/fotos/ilustraciones/chanel-n5.svg", enPortada: false },
  ] as Categoria[],
  // Categoría con acceso directo en la barra inferior del celular.
  categoriaDestacada: "arabe",
  porPagina: 8, // productos por página en el catálogo
  // Cómo se llaman los productos en los textos (ej: "12 perfumes", "No encontramos perfumes…").
  producto: { singular: "perfume", plural: "perfumes" },

  // --- Portada ---
  // Si existe `portada`, se usa en vez del carrusel (`slides`). Bórrala (null) para volver al carrusel.
  portada: {
    eyebrow: "Perfumarte · Concepción",
    titulo: "Expertos en perfumería",
    texto: VENTA_WHATSAPP
      ? "Perfumes originales árabes, de diseñador y de nicho. Consulta por WhatsApp y retira en cualquiera de nuestras tiendas."
      : "Perfumes originales árabes, de diseñador y de nicho. Compra online y retira gratis en cualquiera de nuestras tiendas.",
    cta: { texto: "Ver perfumes árabes", href: "/catalogo?filtro=arabe" },
    ctaSecundario: { texto: "Nuestras tiendas", href: "/informacion/tiendas" },
    prueba: "@perfumarteperfumes · 53 mil seguidores en Instagram",
    favoritos: ["lattafa-khamrah", "lattafa-yara", "maison-alhambra-salvo"],
  } as Portada | null,

  presupuestos: [
    { id: "hasta-30", nombre: "Hasta $30.000", texto: "Para probar algo nuevo", min: 0, max: 30000 },
    { id: "30-60", nombre: "$30.000 a $60.000", texto: "Los más pedidos", min: 30000, max: 60000, destacado: true },
    { id: "60-120", nombre: "$60.000 a $120.000", texto: "Un regalo que se nota", min: 60000, max: 120000 },
    { id: "mas-120", nombre: "Más de $120.000", texto: "Clásicos de diseñador", min: 120000 },
  ] as Presupuesto[],

  // Bloque para revendedores junto a las tiendas. null para no mostrarlo.
  mayoristas: {
    titulo: "¿Vendes perfumes?",
    texto: "Tenemos precios mayoristas en Lattafa, Armaf, Rasasi, Afnan y más. Escríbenos y te enviamos la lista.",
  } as Mayoristas | null,

  slides: [
    {
      foto: "/fotos/ilustraciones/rabanne-1-million.svg",
      alt: "Frasco dorado de Rabanne 1 Million Parfum",
      eyebrow: "Para él",
      titulo: "Brilla con 1 Million",
      texto: "El clásico dorado de Rabanne, especiado y cálido. Disponible en nuestras tiendas y online.",
      cta: "Ver perfumes de hombre",
      href: "/catalogo?filtro=hombre",
      lado: "right",
      pos: "30% center",
    },
    {
      foto: "/fotos/ilustraciones/chanel-n5.svg",
      alt: "Frasco de Chanel N°5 iluminado",
      eyebrow: "Para ella",
      titulo: "La elegancia de un clásico",
      texto: "Chanel, YSL y los árabes más pedidos: perfumes originales con stock real. Retira gratis en Concepción.",
      cta: "Ver perfumes de mujer",
      href: "/catalogo?filtro=mujer",
      lado: "left",
    },
  ] as Slide[],

  beneficios: [
    {
      id: "originales",
      icono: ShieldCheck,
      titulo: "100% originales",
      texto: "Los mismos perfumes que vendemos en nuestras tiendas.",
      detalle: {
        intro: "Somos expertos en perfumería: todo lo que vendemos, online o en tienda, es original y viene sellado de fábrica.",
        puntos: [
          "Trabajamos con importadores y distribuidores de cada marca.",
          "Los perfumes llegan sellados, con su caja y código de lote.",
          "Puedes venir a cualquiera de nuestras tiendas a probarlos antes de comprar.",
          "Cada compra va con su boleta.",
        ],
      },
    },
    {
      id: "tiendas",
      icono: Store,
      titulo: "Tiendas en Concepción",
      texto: VENTA_WHATSAPP ? "Reserva por WhatsApp y retira en la tienda que te quede más cerca." : "Compra online y retira gratis en la tienda que te quede más cerca.",
      detalle: {
        intro: VENTA_WHATSAPP
          ? "Tenemos tiendas en el centro de Concepción. Reserva por WhatsApp y retira en la que te quede más cerca."
          : "Tenemos tiendas en el centro de Concepción. Compra online y retira gratis en la que te quede más cerca, o ven a probar los perfumes.",
        puntos: [],
        mapa: true,
      },
    },
    {
      id: "despacho",
      icono: Truck,
      titulo: "Despacho a domicilio",
      texto: "Cobertura: [COMUNAS DE DESPACHO].",
      detalle: {
        intro: "Te llevamos tu perfume a la puerta de tu casa, bien embalado.",
        puntos: [
          "Cobertura: [COMUNAS DEL GRAN CONCEPCIÓN].",
          "Costo desde $3.990 (se calcula al finalizar la compra).",
          "Preparamos tu pedido en [TIEMPO DE PREPARACIÓN] y te avisamos cuando salga.",
          "¿Prefieres no esperar? Retira gratis en cualquiera de nuestras tiendas.",
        ],
      },
    },
    VENTA_WHATSAPP
      ? {
          id: "whatsapp",
          icono: MessageCircle,
          titulo: "Atención por WhatsApp",
          texto: "Te asesoramos y coordinamos el pago y el retiro.",
          detalle: {
            intro: "Escríbenos por WhatsApp: te ayudamos a elegir y coordinamos el pago y la entrega.",
            puntos: ["Te recomendamos según el gusto de quien lo va a usar.", "Te confirmamos el stock al momento.", "Coordinamos retiro en tienda o despacho."],
          },
        }
      : {
          id: "pago",
          icono: CreditCard,
          titulo: "Pago seguro",
          texto: "Débito y crédito con Mercado Pago.",
          detalle: {
            intro: "Pagas con Mercado Pago, una de las plataformas de pago más usadas en Chile. Nosotros nunca vemos los datos de tu tarjeta.",
            puntos: [
              "Tarjetas de débito y crédito.",
              "Cuotas con tu tarjeta de crédito.",
              "Pago protegido: si algo sale mal, Mercado Pago te ayuda a recuperar tu dinero.",
              "Recibes la confirmación de tu compra al instante.",
            ],
          },
        },
  ] as Beneficio[],

  vitrinas: [
    {
      id: "titulo-arabes",
      eyebrow: "",
      titulo: "Los árabes más pedidos",
      texto: "Intensos, duraderos y a muy buen precio. Si no sabes por cuál partir, empieza por estos.",
      slugs: ["lattafa-khamrah", "lattafa-yara", "maison-alhambra-salvo", "orientica-royal-amber"],
      href: "/catalogo?filtro=arabe",
      cta: "Ver todos los árabes",
    },
    {
      id: "titulo-disenador",
      eyebrow: "",
      titulo: "Clásicos de diseñador",
      texto: "Dior, Chanel, YSL y Rabanne, originales y con stock real.",
      slugs: ["chanel-coco-mademoiselle", "dior-sauvage", "ysl-black-opium", "rabanne-1-million"],
      href: "/catalogo?filtro=disenador",
      cta: "Ver todos los de diseñador",
    },
  ] as Vitrina[],

  // Bloque grande entre las vitrinas.
  destacado: {
    slug: "chanel-n5",
    eyebrow: "Un clásico que nunca falla",
  },

  // Bloque final de contacto.
  ayuda: {
    titulo: "¿No sabes cuál elegir?",
    texto: "Somos expertos en perfumería: escríbenos y te recomendamos según el gusto de quien lo va a usar. ¿Vendes perfumes? Pregunta por nuestros precios mayoristas.",
  },

  ejemploProducto: {
    nombre: "1 Million Parfum",
    marca: "Rabanne",
    categorias: ["disenador", "hombre"],
    resumen: "Parfum · 50 / 100 ml",
    descripcion: "La versión más intensa del clásico dorado: cuero, ámbar y flor de naranjo. Ideal para la noche.",
    caracteristicas: ["Ámbar amaderada", "Noche"],
    foto: "/fotos/ilustraciones/rabanne-1-million.svg",
    variantes: [
      { nombre: "50 ml", precio: "104990", stock: "4", codigo: "7800001000093" },
      { nombre: "100 ml", precio: "139990", stock: "3", codigo: "7800001000109" },
    ],
  } as EjemploProducto,

  // Créditos de las fotos (obligatorios si usas fotos con licencia CC). "" para no mostrar nada.
  creditosFotos: "",

  // Cifras de ejemplo con las que parte el "Resumen de hoy" del panel (se suman las ventas de la demo).
  cifrasDemo: {
    local: { ventas: 7, monto: 849930 },
    online: { pedidos: 3, monto: 548940 },
    // Versión WhatsApp: visitas y consultas de ejemplo con las que parte el día.
    whatsapp: { visitas: 184, consultas: 12 },
  },

  // Clave del almacenamiento de la demo en el navegador. Cámbiala si cambias los datos de ejemplo.
  claveDemo: "perfumarte-v1",
};

export function categoriaPorId(id: string) {
  return TIENDA.categorias.find((c) => c.id === id);
}

export function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}
