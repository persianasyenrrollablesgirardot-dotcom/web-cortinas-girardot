import type { MetadataRoute } from 'next'
import { familias, SITE_URL } from '@/lib/catalogo'
import { guias } from '@/lib/guias'
import { temas } from '@/lib/preguntas'

// El mapa sale del catálogo: una página nueva aparece sola y ninguna se queda por fuera
// (antes faltaban los rieles y se listaba el blog sin artículos).
export default function sitemap(): MetadataRoute.Sitemap {
  const hoy = new Date()
  const fijas: [string, 'daily' | 'weekly' | 'monthly', number][] = [
    ['', 'weekly', 1.0],
    ['/productos', 'weekly', 0.9],
    ['/persianas', 'weekly', 0.9],
    ['/exteriores', 'weekly', 0.9],
    ['/proyectos', 'weekly', 0.7],
    ['/galeria-del-dia', 'daily', 0.7],
    ['/cotizar', 'monthly', 0.9],
    ['/contacto', 'monthly', 0.8],
    ['/nosotros', 'monthly', 0.6],
    ['/productos/riel-motor', 'monthly', 0.6],
  ]
  const yaListadas = new Set(fijas.map(([ruta]) => ruta))
  const productos = familias
    .flatMap((f) => f.productos)
    .filter((p) => !yaListadas.has(p.href))

  return [
    ...fijas.map(([ruta, changeFrequency, priority]) => ({ url: `${SITE_URL}${ruta}`, lastModified: hoy, changeFrequency, priority })),
    ...productos.map((p) => ({ url: `${SITE_URL}${p.href}`, lastModified: hoy, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE_URL}/guias`, lastModified: hoy, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...temas.map((t) => ({ url: `${SITE_URL}/guias/tema/${t.slug}`, lastModified: hoy, changeFrequency: 'weekly' as const, priority: 0.8 })),
    // La fecha de una guía es la de su última revisión, no la de hoy.
    ...guias.map((g) => ({ url: `${SITE_URL}${g.ruta}`, lastModified: new Date(g.revisada), changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
