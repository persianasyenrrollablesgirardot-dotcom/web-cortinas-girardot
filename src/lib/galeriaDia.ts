import { unstable_noStore as noStore } from 'next/cache'

export type DiaGaleria = {
  fecha: string
  formato: string
  productos: string[]
  titulo: string
  imagenes: { url: string; producto: string }[]
  rotulos: { titulo: string; sub: string }[]
}

// Las imágenes del día las sube la automatización a Supabase Storage (bucket público
// web_uploads/galeria-dia). Aquí solo se lee el índice: no hay despliegue diario.
export async function cargarGaleriaDia(max = 30): Promise<DiaGaleria[]> {
  noStore()
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!base) return []
  try {
    const r = await fetch(`${base}/storage/v1/object/public/web_uploads/galeria-dia/index.json`, { cache: 'no-store' })
    if (!r.ok) return []
    const j = (await r.json()) as { dias?: DiaGaleria[] }
    return (j.dias || []).slice(0, max)
  } catch {
    return []
  }
}

export function fechaLarga(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
}

/* ─── Fotos de trabajos reales, para «Proyectos» ───────────────────── */

/**
 * Desde este día cada imagen de la galería parte de una foto REAL de un trabajo nuestro,
 * a la que solo se le mejoran la luz y la nitidez. Lo anterior eran imágenes de
 * referencia hechas por computador y no se presentan como proyectos.
 */
export const DESDE_FOTOS_REALES = '2026-11-26'

/** Cómo llama la galería a cada producto → su nombre y su página en el catálogo. */
const PRODUCTO_DE_GALERIA: Record<string, { nombre: string; href: string }> = {
  'enrollable-screen': { nombre: 'Enrollables', href: '/productos/enrollables' },
  'enrollable-blackout': { nombre: 'Enrollables', href: '/productos/enrollables' },
  'sheer-elegance': { nombre: 'Sheer Elegance', href: '/productos/sheer-elegance' },
  'vertical': { nombre: 'Verticales', href: '/productos/verticales' },
  'panel': { nombre: 'Panel japonés', href: '/productos/panel' },
  'romana': { nombre: 'Romana', href: '/productos/romana' },
  'estampados': { nombre: 'Persianas estampadas', href: '/productos/estampados' },
  'toldo-brazos': { nombre: 'Toldo de brazos', href: '/productos/toldos-brazos' },
  'toldo-romano': { nombre: 'Toldo romano', href: '/productos/toldo-romano' },
  'peliculas': { nombre: 'Películas solares', href: '/productos/peliculas' },
}

/**
 * Fotos de la galería que NO pasan a «Proyectos». Revisadas una por una el 21-dic-2026:
 * la galería del día repite fotos entre días y trae tomas que sirven para un dato técnico
 * pero no para mostrar un trabajo terminado. Clave: «fecha/archivo».
 * Las fotos de días nuevos entran solas; si alguna no debe verse, se agrega aquí.
 */
const FUERA_DE_PROYECTOS = new Set<string>([
  // La misma foto ya salió otro día
  '2026-11-26/00.jpg', '2026-11-26/02.jpg', '2026-11-26/04.jpg', '2026-11-26/05.jpg', '2026-11-26/06.jpg',
  '2026-11-26/07.jpg', '2026-11-27/00.jpg', '2026-11-27/01.jpg', '2026-11-27/02.jpg', '2026-11-27/04.jpg',
  '2026-11-27/05.jpg', '2026-11-28/00.jpg', '2026-11-28/01.jpg', '2026-11-28/03.jpg', '2026-11-29/00.jpg',
  '2026-11-29/01.jpg', '2026-11-29/02.jpg', '2026-11-29/03.jpg', '2026-11-30/01.jpg', '2026-11-30/03.jpg',
  '2026-11-30/05.jpg', '2026-12-01/00.jpg', '2026-12-02/02.jpg', '2026-12-02/03.jpg', '2026-12-02/07.jpg',
  '2026-12-03/02.jpg', '2026-12-04/02.jpg', '2026-12-04/04.jpg', '2026-12-05/04.jpg', '2026-12-05/05.jpg',
  '2026-12-09/03.jpg', '2026-12-10/01.jpg', '2026-12-10/02.jpg', '2026-12-21/02.jpg',
  // Se ve una persona
  '2026-12-01/04.jpg', '2026-12-07/03.jpg', '2026-12-07/04.jpg', '2026-12-08/00.jpg', '2026-12-11/05.jpg',
  '2026-12-12/00.jpg', '2026-12-12/01.jpg', '2026-12-12/04.jpg', '2026-12-12/05.jpg', '2026-12-13/04.jpg',
  '2026-12-13/05.jpg', '2026-12-16/01.jpg',
  // No se ve el producto, es un acercamiento de la tela o la etiqueta no corresponde
  '2026-11-27/03.jpg', '2026-11-28/04.jpg', '2026-11-28/05.jpg', '2026-11-29/05.jpg', '2026-12-01/01.jpg',
  '2026-12-01/02.jpg', '2026-12-02/00.jpg', '2026-12-02/04.jpg', '2026-12-05/02.jpg', '2026-12-05/03.jpg',
  '2026-12-06/04.jpg', '2026-12-07/02.jpg', '2026-12-08/04.jpg', '2026-12-13/00.jpg', '2026-12-13/01.jpg',
  '2026-12-14/01.jpg', '2026-12-14/02.jpg', '2026-12-14/04.jpg', '2026-12-14/05.jpg', '2026-12-16/00.jpg',
  '2026-12-16/03.jpg', '2026-12-17/01.jpg', '2026-12-21/01.jpg',
  // Desorden a la vista
  '2026-12-02/06.jpg', '2026-12-03/00.jpg', '2026-12-04/03.jpg', '2026-12-11/00.jpg', '2026-12-17/02.jpg',
  '2026-12-17/04.jpg', '2026-12-18/01.jpg',
])

export type FotoProyecto = { url: string; producto: string; href: string }

/**
 * Las fotos reales de la galería del día, de la más nueva a la más vieja y alternando
 * productos para que la primera pantalla no sea toda del mismo.
 */
export async function cargarFotosProyectos(): Promise<FotoProyecto[]> {
  const dias = await cargarGaleriaDia(400)
  const porProducto = new Map<string, FotoProyecto[]>()
  for (const d of dias) {
    if (d.fecha < DESDE_FOTOS_REALES) continue
    for (const im of d.imagenes) {
      const prod = PRODUCTO_DE_GALERIA[im.producto]
      if (!prod) continue
      if (FUERA_DE_PROYECTOS.has(im.url.split('/').slice(-2).join('/'))) continue
      const lista = porProducto.get(prod.nombre) || []
      lista.push({ url: im.url, producto: prod.nombre, href: prod.href })
      porProducto.set(prod.nombre, lista)
    }
  }
  const colas = [...porProducto.values()].sort((a, b) => b.length - a.length)
  const fotos: FotoProyecto[] = []
  for (let i = 0; colas.some((c) => i < c.length); i++) {
    for (const c of colas) if (i < c.length) fotos.push(c[i])
  }
  return fotos
}
