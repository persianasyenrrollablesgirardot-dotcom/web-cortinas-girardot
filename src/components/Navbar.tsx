'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { familias } from '@/lib/catalogo'
import { temas } from '@/lib/temasGuia'

/**
 * La barra de arriba: las cinco familias del catálogo, las guías y Proyectos.
 *
 * Antes había un solo «Productos» que abría 26 enlaces de una vez (3,6 pantallas de
 * celular). Ahora cada familia abre solo lo suyo, como máximo diez enlaces, y los
 * nombres y el orden salen de `@/lib/catalogo`, igual que en el inicio, el pie, el
 * catálogo y el formulario. «Guías» abre los seis problemas del centro de guías.
 */
type Item = { href: string; nombre: string; menu: string }
type Entrada = {
  clave: string
  /** Nombre corto, para la barra del computador. */
  label: string
  /** Nombre completo, para el celular. */
  nombre: string
  href: string
  /** Lo que abre. Vacío = enlace directo, sin desplegable. */
  items: Item[]
  /** Enlace al final del desplegable. */
  verTodo: string
  otro?: { href: string; label: string }
  /** Páginas que cuentan como «estoy en esta entrada». */
  paginas: string[]
  /** El desplegable se abre hacia la izquierda (entradas del final de la barra). */
  aLaDerecha?: boolean
}

const entradas: Entrada[] = [
  ...familias.map((f): Entrada => ({
    clave: f.slug,
    label: f.corto,
    nombre: f.nombre,
    href: f.href,
    // Una familia de una sola página (estructuras) no necesita desplegable.
    items: f.productos.length > 1 ? f.productos.map((p) => ({ href: p.href, nombre: p.nombre, menu: p.menu })) : [],
    verTodo: `Ver ${f.nombre.toLowerCase()} →`,
    otro: { href: '/productos', label: 'Todos los productos' },
    paginas: f.productos.map((p) => p.href),
  })),
  {
    clave: 'guias', label: 'Guías', nombre: 'Guías', href: '/guias',
    items: temas.map((t) => ({ href: `/guias/tema/${t.slug}`, nombre: t.titulo, menu: t.pista })),
    verTodo: 'Ver todas las guías →',
    paginas: [],
    aLaDerecha: true,
  },
  { clave: 'proyectos', label: 'Proyectos', nombre: 'Proyectos', href: '/proyectos', items: [], verTodo: '', paginas: [] },
]

// Fuera de la barra principal: van al pie y, en el celular, al final del menú.
const secundarios = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/galeria-del-dia', label: 'Galería del día' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)                       // menú del celular
  const [sub, setSub] = useState<string | null>(null)           // desplegable del computador
  const [movilSub, setMovilSub] = useState<string | null>(null) // familia abierta en el celular
  const navRef = useRef<HTMLElement>(null)
  // En pantallas táctiles no existe «pasar el mouse»: el primer toque abre la familia
  // y el segundo entra a su página.
  const tactil = useRef(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Cerrar menús al cambiar de página
  useEffect(() => {
    setOpen(false)
    setSub(null)
    setMovilSub(null)
  }, [pathname])

  // Cerrar el desplegable con Escape o al tocar fuera
  useEffect(() => {
    if (!sub) return
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setSub(null) }
    const fuera = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setSub(null)
    }
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', fuera)
    return () => {
      document.removeEventListener('keydown', tecla)
      document.removeEventListener('pointerdown', fuera)
    }
  }, [sub])

  const isHome = pathname === '/'
  const showSolid = !isHome || scrolled
  // Sobre el fondo oscuro del inicio (sin desplazar) los enlaces van claros
  const sobreOscuro = isHome && !scrolled

  const activa = (e: Entrada) => {
    if (e.paginas.length) {
      return e.paginas.includes(pathname) || (!e.href.includes('#') && pathname === e.href)
    }
    return pathname === e.href || pathname.startsWith(`${e.href}/`)
  }

  const color = (e: Entrada) => {
    if (activa(e) || sub === e.clave) return sobreOscuro ? '#E8C76A' : 'var(--gold)'
    return sobreOscuro ? 'rgba(243,239,230,0.82)' : 'var(--text-2)'
  }

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
      background: showSolid ? 'rgba(247,245,241,0.97)' : 'transparent',
      backdropFilter: showSolid ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: showSolid ? 'blur(20px)' : 'none',
      borderBottom: showSolid ? '1px solid rgba(0,0,0,0.08)' : '1px solid transparent',
      boxShadow: showSolid ? '0 2px 20px rgba(0,0,0,0.07)' : 'none',
    }}>
      <div className="container-site" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '84px', gap: '12px' }}>

        {/* Barra del computador */}
        <nav ref={navRef} aria-label="Productos y guías" style={{ display: 'flex', alignItems: 'center', gap: '0' }} className="hidden-mobile">
          {entradas.map((e) =>
            e.items.length ? (
              <div
                key={e.clave}
                style={{ position: 'relative' }}
                onPointerEnter={(ev) => { if (ev.pointerType === 'mouse') setSub(e.clave) }}
                onPointerLeave={(ev) => { if (ev.pointerType === 'mouse') setSub(null) }}
              >
                <Link
                  href={e.href}
                  aria-haspopup="true"
                  aria-expanded={sub === e.clave}
                  onPointerDown={(ev) => { tactil.current = ev.pointerType !== 'mouse' }}
                  onClick={(ev) => {
                    if (tactil.current && sub !== e.clave) {
                      ev.preventDefault()
                      setSub(e.clave)
                    } else {
                      setSub(null)
                    }
                  }}
                  className="nav-link"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '9px 11px', fontSize: '14px', letterSpacing: '0.01em',
                    color: color(e), borderRadius: '10px', textDecoration: 'none',
                    whiteSpace: 'nowrap', transition: 'color 0.2s',
                  }}
                >
                  {e.label}
                  <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: sub === e.clave ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </Link>

                {/* Desplegable — paddingTop crea el espacio visual sin perder el paso del mouse */}
                <div style={{
                  position: 'absolute', top: '100%', ...(e.aLaDerecha ? { right: '-8px' } : { left: '-8px' }),
                  transform: sub === e.clave ? 'translateY(0)' : 'translateY(6px)',
                  paddingTop: '12px',
                  width: e.items.length > 5 ? '560px' : '320px',
                  opacity: sub === e.clave ? 1 : 0,
                  visibility: sub === e.clave ? 'visible' : 'hidden',
                  transition: 'opacity 0.18s ease, transform 0.18s ease, visibility 0.18s',
                  pointerEvents: sub === e.clave ? 'auto' : 'none',
                  zIndex: 200,
                }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.99)',
                    border: '1px solid rgba(0,0,0,0.09)',
                    borderRadius: '16px',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.13)',
                    padding: '14px',
                    maxHeight: 'calc(100vh - 110px)',
                    overflowY: 'auto',
                  }}>
                    <div style={{ display: 'grid', gridTemplateColumns: e.items.length > 5 ? '1fr 1fr' : '1fr', gap: '2px 8px' }}>
                      {e.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSub(null)}
                          style={{
                            display: 'block', padding: '9px 10px', borderRadius: '10px',
                            textDecoration: 'none',
                            background: pathname === item.href ? 'rgba(184,145,42,0.08)' : 'transparent',
                            transition: 'background 0.15s',
                          }}
                          className="mega-item"
                        >
                          <span style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: pathname === item.href ? 'var(--gold-dark)' : 'var(--text)', lineHeight: 1.2, marginBottom: '2px' }}>
                            {item.nombre}
                          </span>
                          <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-3)', lineHeight: 1.3 }}>
                            {item.menu}
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div style={{ marginTop: '8px', paddingTop: '10px', borderTop: '1px solid rgba(0,0,0,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '10px 10px 0' }}>
                      <Link href={e.href} onClick={() => setSub(null)} style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gold)', textDecoration: 'none' }}>
                        {e.verTodo}
                      </Link>
                      {e.otro && (
                        <Link href={e.otro.href} onClick={() => setSub(null)} style={{ fontSize: '12px', color: 'var(--text-3)', textDecoration: 'none' }}>
                          {e.otro.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={e.clave} href={e.href} style={{
                padding: '9px 11px', fontSize: '14px', letterSpacing: '0.01em',
                color: color(e), borderRadius: '10px', textDecoration: 'none',
                whiteSpace: 'nowrap', transition: 'color 0.2s',
              }}
              className="nav-link">
                {e.label}
              </Link>
            )
          )}
        </nav>

        {/* Botón de cotizar (computador) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="hidden-mobile">
          <Link href="/cotizar" className="btn-primary" style={{ padding: '11px 22px', fontSize: '14px', whiteSpace: 'nowrap' }}>
            Cotizar
          </Link>
        </div>

        {/* Botón del menú (celular) */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          aria-label={open ? 'Cerrar el menú' : 'Abrir el menú'}
          aria-expanded={open}
          style={{
            background: 'var(--gold)',
            border: 'none',
            boxShadow: '0 4px 12px rgba(184,145,42,0.4)',
            cursor: 'pointer', padding: '10px', borderRadius: '12px',
            color: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, order: 0
          }}
        >
          {open ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
        </button>

        {/* Logo (a la derecha) */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1, gap: '2px', flexShrink: 1, minWidth: 0, order: 1 }}>
          <span className="text-gold-gradient logo-text" style={{ fontWeight: 800, letterSpacing: '0.02em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            Fábrica de Cortinas
          </span>
          <span className="logo-sub" style={{
            textTransform: 'uppercase', fontWeight: 400,
            color: sobreOscuro ? 'rgba(243,239,230,0.7)' : 'var(--text-3)',
            textAlign: 'right'
          }}>
            Girardot · Colombia
          </span>
        </Link>
      </div>

      {/* Menú del celular */}
      <div style={{
        overflow: 'hidden',
        // El panel arranca en top:84px, así que 100vh se sale 84px por debajo de la pantalla
        // y las últimas opciones quedaban fuera de alcance al hacer scroll.
        maxHeight: open ? 'calc(100vh - 84px)' : '0',
        transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        background: 'var(--surface)',
        borderTop: open ? '1px solid rgba(0,0,0,0.07)' : 'none',
        position: 'absolute', top: '84px', left: 0, right: 0,
        boxShadow: open ? '0 20px 40px rgba(0,0,0,0.1)' : 'none',
        overflowY: 'auto',
      }}>
        <div className="container-site" style={{ padding: '8px 24px 32px' }}>
          {entradas.map((e) => {
            const abierta = movilSub === e.clave
            return (
              <div key={e.clave} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                {e.items.length ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={abierta}
                      onClick={() => setMovilSub(abierta ? null : e.clave)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',
                        padding: '16px 0', fontSize: '17px', fontFamily: 'inherit', textAlign: 'left',
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: activa(e) ? 'var(--gold-dark)' : 'var(--text)',
                        fontWeight: activa(e) || abierta ? 600 : 400,
                      }}
                    >
                      {e.nombre}
                      <ChevronDown size={18} color="var(--text-3)" style={{ transform: abierta ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', flexShrink: 0 }} />
                    </button>
                    <div style={{
                      maxHeight: abierta ? '900px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.4s ease-in-out',
                      background: 'rgba(0,0,0,0.02)',
                      margin: '0 -24px',
                      padding: abierta ? '6px 24px 12px' : '0 24px',
                    }}>
                      {e.items.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{
                          display: 'block', padding: '10px 12px', fontSize: '15px', borderRadius: '8px',
                          color: pathname === item.href ? 'var(--gold-dark)' : 'var(--text-2)',
                          background: pathname === item.href ? 'rgba(184,145,42,0.06)' : 'transparent',
                          textDecoration: 'none',
                        }}>
                          <span style={{ fontWeight: 600, display: 'block' }}>{item.nombre}</span>
                          <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{item.menu}</span>
                        </Link>
                      ))}
                      <Link href={e.href} onClick={() => setOpen(false)} style={{ display: 'block', padding: '12px', color: 'var(--gold)', fontWeight: 600, fontSize: '14px', textDecoration: 'none', borderTop: '1px solid rgba(0,0,0,0.05)', marginTop: '6px' }}>
                        {e.verTodo}
                      </Link>
                    </div>
                  </>
                ) : (
                  <Link
                    href={e.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'block', padding: '16px 0', fontSize: '17px',
                      color: activa(e) ? 'var(--gold-dark)' : 'var(--text)',
                      textDecoration: 'none',
                      fontWeight: activa(e) ? 600 : 400,
                    }}
                  >
                    {e.nombre}
                  </Link>
                )}
              </div>
            )
          })}

          <div style={{ marginTop: '24px' }}>
            <Link href="/cotizar" onClick={() => setOpen(false)} className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '16px', padding: '16px' }}>
              Cotizar
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 18px', marginTop: '20px' }}>
            {secundarios.map((s) => (
              <Link key={s.href} href={s.href} onClick={() => setOpen(false)} style={{
                fontSize: '14px', padding: '6px 2px', textDecoration: 'none',
                color: pathname === s.href ? 'var(--gold-dark)' : 'var(--text-3)',
              }}>
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1200px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile   { display: none !important; }
          .logo-text { fontSize: 26px; }
          .logo-sub { fontSize: 11px; letterSpacing: 0.5em; }
        }
        @media (max-width: 1199px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
          .logo-text { fontSize: clamp(14px, 4.5vw, 20px); }
          .logo-sub { fontSize: 9px; letterSpacing: 0.15em; }
        }
        @media (max-width: 360px) {
          .logo-sub { display: none; }
        }
        .nav-link:hover { color: var(--text) !important; }
        .mega-item:hover { background: rgba(0,0,0,0.04) !important; }
      `}</style>
    </header>
  )
}
