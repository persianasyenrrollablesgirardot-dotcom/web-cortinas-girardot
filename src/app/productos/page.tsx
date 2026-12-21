import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FondoIA from '@/components/FondoIA'
import { familias, totalProductos, metaPagina } from '@/lib/catalogo'

export const metadata = metaPagina(
  '/productos',
  'Todos los productos',
  'El catálogo completo en cinco familias: persianas y cortinas, toldos y pérgolas, estructuras metálicas, vidrio y decoración, y repuestos. Girardot y la región.',
)

const NUMEROS = ['Una', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez']

// La numeración es corrida y sale de la posición: no se escribe a mano, así no se salta.
let consecutivo = 0
const grupos = familias.map((f) => ({
  ...f,
  productos: f.productos.map((p) => ({ ...p, num: String(++consecutivo).padStart(2, '0') })),
}))

export default async function ProductosPage() {
  return (
    <div>
      {/* Cabecera oscura con el fondo vivo y el mapa de familias */}
      <section className="page-top hero-ia" style={{ paddingBottom: '36px' }}>
        <FondoIA densidad={40} />
        <div className="container-site" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '680px', marginBottom: '28px' }}>
            <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Catálogo 2026</span>
            <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '12px' }}>
              Todos los <span className="text-gold-gradient">productos</span>
            </h1>
            <p style={{ fontSize: '16px', lineHeight: 1.65 }}>
              {NUMEROS[familias.length - 1] || familias.length} familias y {totalProductos} productos. Toque una familia para ir directo a ella.
            </p>
          </div>
          <div className="mapa-grid">
            {grupos.map((g) => (
              <a key={g.slug} href={`#${g.slug}`} className="mapa-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.img} alt="" loading="lazy" />
                <span className="mapa-shade" />
                <span className="mapa-body">
                  <b>{g.nombre}</b>
                  <small>{g.productos.length} {g.productos.length === 1 ? 'producto' : 'productos'}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container-site" style={{ paddingTop: '48px', paddingBottom: '72px' }}>

        {/* Familias */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {grupos.map((grupo) => (
            <div key={grupo.slug} id={grupo.slug} style={{ scrollMarginTop: '100px' }}>
              {/* Encabezado de la familia */}
              <div style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
                <div>
                  <h2 style={{ fontSize: 'clamp(20px, 2.4vw, 28px)', fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', marginBottom: '3px' }}>{grupo.nombre}</h2>
                  <p style={{ fontSize: '15px', color: 'var(--text-3)' }}>{grupo.desc}</p>
                </div>
                {!grupo.href.includes('#') && grupo.productos.length > 1 && (
                  <Link href={grupo.href} style={{ fontSize: '14px', fontWeight: 600, color: 'var(--gold)', textDecoration: 'none', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    Ver la familia <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              {/* Filas de productos */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {grupo.productos.map((cat, i) => (
                  <div key={cat.href}>
                    <Link href={cat.href} style={{ textDecoration: 'none' }}>
                      <div className="card-glass grid-cols-products" style={{
                        padding: '28px 32px',
                        borderColor: cat.featured ? 'rgba(201,169,110,0.3)' : undefined,
                        cursor: 'pointer',
                        borderRadius: grupo.productos.length === 1 ? '16px' : i === 0 ? '16px 16px 6px 6px' : i === grupo.productos.length - 1 && !cat.ademas ? '6px 6px 16px 16px' : '6px',
                        background: cat.featured ? 'rgba(184,145,42,0.04)' : undefined,
                      }}>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>
                          {cat.num}
                        </span>
                        <div>
                          <p style={{ fontSize: '12px', color: 'var(--gold)', letterSpacing: '0.08em', marginBottom: '4px' }}>{cat.sub}</p>
                          <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.15, marginBottom: '7px' }}>{cat.nombre}</h3>
                          <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.6 }}>{cat.desc}</p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {cat.features.map((f) => (
                            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                              <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                              <span style={{ fontSize: '15px', color: 'var(--text-3)' }}>{f}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                          <span className="tag" style={{ fontSize: '12px', whiteSpace: 'nowrap' }}>{cat.tag}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--gold)', fontSize: '15px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                            Ver detalle <ArrowRight size={13} />
                          </div>
                        </div>
                      </div>
                    </Link>
                    {cat.ademas && (
                      <Link href={cat.ademas.href} className="card-glass prod-ademas" style={{ borderRadius: i === grupo.productos.length - 1 ? '6px 6px 16px 16px' : '6px' }}>
                        <span>También: <b>{cat.ademas.label}</b></span>
                        <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid-cols-cta" style={{ marginTop: '48px', background: 'linear-gradient(135deg, rgba(184,145,42,0.08) 0%, rgba(184,145,42,0.03) 100%)', border: '1px solid rgba(184,145,42,0.22)', borderRadius: '16px', padding: '28px 36px' }}>
          <div>
            <p style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text)', marginBottom: '4px' }}>¿No sabe qué sistema necesita?</p>
            <p style={{ fontSize: '15px', color: 'var(--text-3)' }}>Visitamos su espacio sin costo y le asesoramos personalmente.</p>
          </div>
          <Link href="/cotizar" className="btn-primary" style={{ fontSize: '15px', padding: '11px 22px' }}>
            Solicitar asesoría gratuita <ArrowRight size={14} />
          </Link>
        </div>

      </div>
      <style>{`
        .mapa-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
        .mapa-tile { position: relative; display: block; height: 150px; border-radius: 16px; overflow: hidden; text-decoration: none; background: #1a1612; border: 1px solid rgba(232,199,106,0.18); transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; isolation: isolate; }
        .mapa-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.75; transition: transform .5s ease, opacity .3s ease; }
        .mapa-shade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,8,6,0.9) 10%, rgba(10,8,6,0.2) 70%); }
        .mapa-body { position: absolute; left: 14px; right: 14px; bottom: 12px; color: #fff; display: flex; flex-direction: column; gap: 2px; }
        .mapa-body b { font-size: 16px; font-weight: 700; letter-spacing: -0.01em; line-height: 1.15; }
        .mapa-body small { font-size: 11px; color: #E8C76A; letter-spacing: .08em; text-transform: uppercase; }
        .mapa-tile:hover { transform: translateY(-2px); border-color: rgba(232,199,106,0.6); box-shadow: 0 0 28px rgba(232,199,106,0.18); }
        .mapa-tile:hover img { transform: scale(1.05); opacity: 0.9; }
        .prod-ademas { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 2px; padding: 13px 32px; font-size: 14px; color: var(--text-3); text-decoration: none; }
        .prod-ademas b { color: var(--gold-dark); font-weight: 600; }
        .prod-ademas svg { color: var(--gold); flex-shrink: 0; }
        @media (max-width: 1100px) { .mapa-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 900px) { .mapa-grid { grid-template-columns: repeat(2, 1fr); } .mapa-tile { height: 120px; } .mapa-tile:last-child:nth-child(odd) { grid-column: 1 / -1; } .prod-ademas { padding: 13px 24px; } }
        @media (max-width: 480px) { .mapa-grid { grid-template-columns: 1fr 1fr; gap: 8px; } .mapa-tile { height: 104px; } .mapa-body b { font-size: 14px; } }
      `}</style>
    </div>
  )
}
