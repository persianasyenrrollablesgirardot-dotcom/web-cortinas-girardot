import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { buscarProducto } from '@/lib/catalogo'

/**
 * Enlace de regreso que va arriba de cada página de producto.
 *
 * Antes unas páginas decían «Volver a productos» y otras traían una ruta escrita a mano
 * («Productos / Pérgolas / Accesorios Toldos»), a veces con la familia equivocada. Ahora
 * todas vuelven a SU familia, tomada del catálogo.
 */
export default function Migas({ href, a, style }: {
  /** Ruta del producto (para volver a su familia). */
  href?: string
  /** Destino escrito a mano, para páginas que cuelgan de un producto. */
  a?: { href: string; label: string }
  style?: React.CSSProperties
}) {
  const encontrado = href ? buscarProducto(href) : null
  const destino = a || (encontrado
    ? { href: encontrado.familia.href, label: encontrado.familia.nombre }
    : { href: '/productos', label: 'Todos los productos' })
  return (
    <Link href={destino.href} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '15px', color: 'var(--text-3)', textDecoration: 'none', marginBottom: '36px', ...style }}>
      <ArrowLeft size={14} /> {destino.label}
    </Link>
  )
}
