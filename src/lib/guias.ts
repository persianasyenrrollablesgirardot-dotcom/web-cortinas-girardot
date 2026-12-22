import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, IMAGEN_SITIO } from '@/lib/catalogo'

/**
 * GUÍAS — una pregunta de cliente por página.
 *
 * El catálogo dice qué vendemos. Las guías responden lo que la gente pregunta antes de saber
 * cómo se llama el producto («¿qué pongo en el ventanal para el calor?», «mi persiana se
 * baja sola»). Cada guía contesta arriba en pocas frases, explica con fuente, dice dónde
 * atendemos y lleva a un producto o a un servicio.
 *
 * Esta lista es la única fuente: de aquí leen el centro de guías, el mapa del sitio, los
 * enlaces desde las páginas de producto y los datos que leen Google y los asistentes de IA.
 */

/** Nombre con el que la empresa se presenta en sus videos y en su ficha de negocio. */
export const EMPRESA = 'Persianas y Enrollables Girardot'
export const AUTOR = 'Jhon Cubides'
export const WHATSAPP = '573202381865'
export const ZONAS = ['Girardot', 'Ricaurte', 'Flandes', 'Melgar'] as const

export type TipoGuia = 'Elegir' | 'Reparar'

export type Guia = {
  slug: string
  ruta: string
  tipo: TipoGuia
  /** La pregunta, como la haría el cliente. Es el título grande de la página. */
  pregunta: string
  /** Título corto para la pestaña y para Google. */
  titulo: string
  /** Descripción para Google y para la tarjeta del centro de guías. */
  resumen: string
  /** Fecha de publicación y de última revisión (AAAA-MM-DD). */
  publicada: string
  revisada: string
  /** A qué producto o servicio conduce. */
  lleva: { href: string; label: string }[]
  /** Marca que viaja en el formulario y en WhatsApp para saber de qué guía llegó la solicitud. */
  origen: string
  imagen: string
}

export const guias: Guia[] = [
  {
    slug: 'ventanal-calor-sin-perder-la-vista',
    ruta: '/guias/ventanal-calor-sin-perder-la-vista',
    tipo: 'Elegir',
    pregunta: '¿Qué poner en un ventanal para bajar el calor de la tarde sin perder la vista?',
    titulo: 'Ventanal con sol de la tarde: menos calor sin perder la vista',
    resumen:
      'Screen solar, película o persiana exterior: qué conviene en un ventanal con sol de la tarde en Girardot, Ricaurte, Flandes y Melgar, y qué pasa de noche.',
    publicada: '2026-12-21',
    revisada: '2026-12-21',
    lleva: [
      { href: '/productos/enrollables', label: 'Enrollables' },
      { href: '/productos/sheer-elegance', label: 'Sheer Elegance' },
      { href: '/productos/peliculas', label: 'Películas solares' },
    ],
    origen: 'guia-ventanal',
    imagen: '/guias/ventanal-screen-sala.jpg',
  },
  {
    slug: 'persiana-se-baja-sola',
    ruta: '/guias/persiana-se-baja-sola',
    tipo: 'Reparar',
    pregunta: 'Mi persiana se baja sola: ¿por qué pasa y qué debo hacer?',
    titulo: 'Mi persiana enrollable se baja sola: por qué pasa y qué hacer',
    resumen:
      'Si su persiana de cadena no se sostiene y baja sola, falló el freno del mando. Qué revisar, por qué dejar de usarla y cómo la revisamos en Girardot y la región.',
    publicada: '2026-12-21',
    revisada: '2026-12-21',
    lleva: [
      { href: '/productos/accesorios-pel', label: 'Repuestos de persianas' },
      { href: '/productos/enrollables', label: 'Enrollables' },
    ],
    origen: 'guia-baja-sola',
    imagen: '/guias/r16-como-se-sostiene.jpg',
  },
  {
    slug: 'blackout-hilo-de-luz',
    ruta: '/guias/blackout-hilo-de-luz',
    tipo: 'Elegir',
    pregunta: 'Pedí blackout y me entra un hilo de luz por la orilla, ¿es normal?',
    titulo: 'Blackout con un hilo de luz: por dónde entra y qué hacer',
    resumen:
      'Si su blackout deja ver una raya de luz, primero ubíquela: borde, costura o paño. Qué es normal, qué se corrige con cenefa o tapaluz y cómo lo revisamos.',
    publicada: '2026-12-21',
    revisada: '2026-12-21',
    lleva: [{ href: '/productos/enrollables', label: 'Enrollables' }],
    origen: 'guia-blackout',
    imagen: '/guias/blackout-con-y-sin-cenefa.jpg',
  },
]

export const buscarGuia = (slug: string) => guias.find((g) => g.slug === slug)!

/** Guías que conducen a una página de producto: sirve para enlazarlas desde esa página. */
export const guiasDe = (href: string) => guias.filter((g) => g.lleva.some((l) => l.href === href))

export function fechaGuia(iso: string) {
  const [a, m, d] = iso.split('-').map(Number)
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
  return `${d} de ${meses[m - 1]} de ${a}`
}

/** Enlace de WhatsApp con el mensaje ya escrito: el mensaje nombra la guía, así se sabe de dónde llegó. */
export function whatsappGuia(mensaje: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}

/** Enlace al formulario con el producto escogido y la guía de origen. */
export function formularioGuia(g: Guia, sistema: string) {
  return `/cotizar?sistema=${encodeURIComponent(sistema)}&origen=${g.origen}`
}

export function metaGuia(g: Guia): Metadata {
  return {
    title: g.titulo,
    description: g.resumen,
    alternates: { canonical: g.ruta },
    openGraph: {
      title: g.titulo,
      description: g.resumen,
      url: g.ruta,
      siteName: SITE_NAME,
      locale: 'es_CO',
      type: 'article',
      publishedTime: g.publicada,
      modifiedTime: g.revisada,
      authors: [AUTOR],
      images: [{ url: g.imagen || IMAGEN_SITIO, alt: g.titulo }],
    },
    twitter: { card: 'summary_large_image', title: g.titulo, description: g.resumen, images: [g.imagen || IMAGEN_SITIO] },
  }
}

export type PreguntaFrecuente = { p: string; r: string }
export type VideoGuia = { nombre: string; descripcion: string; archivo: string; poster: string; duracion: string; transcripcion: string }
export type Fuente = { texto: string; href?: string }

/**
 * Lo que leen Google y los asistentes: el artículo (quién lo firma y qué fuentes cita), la
 * ruta y los videos con su texto.
 *
 * Las preguntas frecuentes van visibles en la página pero NO se marcan aparte: Google retiró
 * ese resultado para todos los sitios el 7 de mayo de 2026. Y un video dentro de un artículo
 * no sale como resultado de video (Google exige una página cuyo contenido principal sea el
 * video); aquí solo se describe para que se entienda qué muestra.
 */
export function datosGuia(g: Guia, opciones: { videos?: VideoGuia[]; fuentes?: Fuente[] } = {}) {
  const url = `${SITE_URL}${g.ruta}`
  const negocio = { '@id': `${SITE_URL}/#business` }
  const grafo: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${url}#articulo`,
      headline: g.pregunta,
      description: g.resumen,
      inLanguage: 'es-CO',
      datePublished: g.publicada,
      dateModified: g.revisada,
      mainEntityOfPage: url,
      image: `${SITE_URL}${g.imagen || IMAGEN_SITIO}`,
      author: { '@type': 'Person', name: AUTOR, worksFor: negocio },
      publisher: negocio,
      spatialCoverage: ZONAS.map((z) => ({ '@type': 'City', name: z })),
      ...(opciones.fuentes?.length
        ? { citation: opciones.fuentes.map((f) => (f.href ? { '@type': 'CreativeWork', name: f.texto, url: f.href } : f.texto)) }
        : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guías', item: `${SITE_URL}/guias` },
        { '@type': 'ListItem', position: 3, name: g.titulo, item: url },
      ],
    },
  ]
  for (const v of opciones.videos || []) {
    grafo.push({
      '@type': 'VideoObject',
      name: v.nombre,
      description: v.descripcion,
      thumbnailUrl: `${SITE_URL}${v.poster}`,
      contentUrl: `${SITE_URL}${v.archivo}`,
      uploadDate: g.publicada,
      duration: v.duracion,
      inLanguage: 'es-CO',
      transcript: v.transcripcion,
      publisher: negocio,
    })
  }
  return { '@context': 'https://schema.org', '@graph': grafo }
}
