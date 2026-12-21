import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cargarFotosProyectos } from '@/lib/galeriaDia'
import GaleriaProyectos from '@/components/GaleriaProyectos'
import { metaPagina } from '@/lib/catalogo'

export const metadata = metaPagina(
  '/proyectos',
  'Proyectos',
  'Fotos de instalaciones nuestras en Girardot, Melgar, Ricaurte y la región: enrollables, Sheer Elegance, verticales, panel japonés, toldos y más.',
)

const stats = [
  { num: '+500', label: 'Proyectos instalados' },
  { num: '4',    label: 'Ciudades de cobertura' },
  { num: '3',    label: 'Años de garantía en tela Screen Solar' },
  { num: '100%', label: 'Instalación profesional' },
]

export default async function ProyectosPage() {
  // Las fotos salen de la galería del día: solo las que parten de un trabajo real nuestro.
  const fotos = await cargarFotosProyectos()
  return (
    <div className="page-top">
      <div className="container-site">

        {/* Encabezado */}
        <div className="pr-cabeza">
          <div>
            <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Galería de instalaciones</span>
            <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 300, lineHeight: 1.08, marginBottom: '14px' }}>
              <span className="text-gold-gradient">Proyectos</span>
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.7 }}>
              Instalaciones reales en Girardot, Melgar, Ricaurte y toda la zona. Cada proyecto es único y ejecutado con total profesionalismo.
            </p>
          </div>

          {/* Cifras */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {stats.map(({ num, label }) => (
              <div key={label} className="surface" style={{ padding: '20px', textAlign: 'center' }}>
                <div className="text-gold-gradient" style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1, marginBottom: '6px', display: 'block' }}>{num}</div>
                <p style={{ fontSize: '16px', color: 'var(--text-3)', lineHeight: 1.4 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fotos */}
        {fotos.length > 0 ? (
          <>
            <GaleriaProyectos fotos={fotos} />
            <p style={{ fontSize: '13px', color: 'var(--text-3)', marginTop: '16px', marginBottom: '36px' }}>
              Fotos de trabajos nuestros; se les mejoró la luz y la nitidez para verlos mejor.
            </p>
          </>
        ) : (
          <div className="card-glass" style={{ padding: '28px', textAlign: 'center', color: 'var(--text-3)', marginBottom: '36px' }}>
            En este momento no pudimos cargar las fotos. Mire la <Link href="/galeria-del-dia" style={{ color: 'var(--gold-dark)' }}>galería del día</Link> o escríbanos por WhatsApp y le enviamos trabajos como el suyo.
          </div>
        )}

        {/* Llamado */}
        <div style={{ background: 'linear-gradient(135deg, rgba(184,145,42,0.08) 0%, rgba(184,145,42,0.03) 100%)', border: '1px solid rgba(184,145,42,0.22)', borderRadius: '16px', padding: '28px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text)', marginBottom: '4px' }}>¿Su proyecto podría estar aquí?</p>
            <p style={{ fontSize: '15px', color: 'var(--text-3)' }}>Solicite su cotización gratuita y únase a nuestros clientes satisfechos.</p>
          </div>
          <Link href="/cotizar" className="btn-primary" style={{ fontSize: '15px', padding: '11px 22px' }}>
            Solicitar cotización <ArrowRight size={14} />
          </Link>
        </div>

      </div>
      <style>{`
        .pr-cabeza { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end; margin-bottom: 40px; }
        @media (max-width: 900px) { .pr-cabeza { grid-template-columns: 1fr; gap: 24px; } }
      `}</style>
    </div>
  )
}
