import Link from 'next/link'
import { CheckCircle, Clock, MapPin, Phone } from 'lucide-react'
import { getImagesConfig } from '@/lib/getImagesConfig'
import CotizarForm from './CotizarForm'

const sistemasGrupos = [
  {
    grupo: 'Pérgolas metálicas · clima cálido (fabricación propia)',
    items: [
      'Pérgola adosada con policarbonato',
      'Pérgola abierta de lamas fijas',
      'Pérgola bioclimática',
      'Marquesina de entrada y ventanas',
      'Corredor y pasillo cubierto',
      'Pérgola autoportante con policarbonato',
      'Gazebo y pabellón de jardín',
      'Carport de diseño',
      'Cubierta de parqueadero',
      'Quiebrasol vertical de fachada',
      'Celosía y cerramiento',
      'Deck sobre estructura metálica',
      'Proyecto exterior a medida',
    ],
  },
  {
    grupo: 'Estructuras metálicas (construcción, con diseño firmado)',
    items: [
      'Escaleras metálicas',
      'Mezzanines y altillos',
      'Domos y claraboyas',
      'Cubiertas de locales, salones y bodegas',
      'Ampliaciones y segundos pisos',
      'Locales comerciales y fachadas',
      'Pasarelas y puentes peatonales',
      'Naves y pórticos estructurales',
      'Otra estructura — necesito visita técnica',
    ],
  },
  {
    grupo: 'Sistemas enrollables',
    items: ['Persiana Enrollable Blackout', 'Persiana Enrollable Screen', 'Persiana Enrollable Traslúcida', 'Persiana Enrollable Premium (cabezal metálico)', 'Panel Japonés'],
  },
  {
    grupo: 'Sistemas de franjas',
    items: ['Sheer Elegance Estándar', 'Sheer Elegance Premium', 'Sheer Elegance con Blackout', 'Sistema Hanas Fantasía', 'Sistema Hanas Royal', 'Sistema Vintage'],
  },
  {
    grupo: 'Persianas y panel',
    items: ['Persiana Vertical Manual', 'Panel Simple', 'Panel Dúo', 'Romana Tradicional', 'Romana Top Down Premium'],
  },
  {
    grupo: 'Cortinas y textiles',
    items: ['Colección Cortina 2026', 'Papel de Colgadura Safra Living', 'Línea Lienzo'],
  },
  {
    grupo: 'Tecnología y protección',
    items: ['Motorización (motor Wi-Fi)', 'Películas de Protección Solar', 'Películas de Seguridad'],
  },
  {
    grupo: 'Toldos y pérgolas de lona',
    items: ['Toldo de brazos extensibles', 'Toldo romano corredizo', 'Pérgola de lona (Palillería)'],
  },
  {
    grupo: 'Otros',
    items: ['Varios sistemas — necesito asesoría', 'No sé — necesito orientación'],
  },
]

const beneficios = [
  { Icon: CheckCircle, t: 'Sin costo',        d: 'La cotización y visita de medición son completamente gratuitas.' },
  { Icon: Clock,       t: 'Respuesta rápida', d: 'Te contactamos el mismo día en horario de atención.' },
  { Icon: MapPin,      t: 'Visita a domicilio', d: 'Vamos a tu hogar u oficina en Girardot, Melgar y toda la zona.' },
  { Icon: Phone,       t: 'Sin compromiso',   d: 'Recibes la cotización detallada. Tú decides sin presiones.' },
]

export default async function CotizarPage({ searchParams }: { searchParams: Promise<{ sistema?: string }> }) {
  const cfg = await getImagesConfig()
  const bgImg = cfg.paginas_bg?.cotizar || ''
  const { sistema } = await searchParams
  const todos = sistemasGrupos.flatMap((g) => g.items)
  const sistemaInicial = sistema && todos.includes(sistema) ? sistema : ''
  return (
    <div className="page-top">
      <div className="container-site">

        {/* Header */}
        <div style={{ marginBottom: '48px', maxWidth: '560px' }}>
          <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Completamente gratis</span>
          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 300, lineHeight: 1.08, marginBottom: '14px' }}>
            Solicita tu <span className="text-gold-gradient">cotización</span>
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.7 }}>
            Completa el formulario y te contactamos el mismo día en horario de atención. Visitamos tu espacio, tomamos medidas y te entregamos la cotización sin ningún costo.
          </p>
        </div>

        {/* 2 columnas: beneficios + formulario */}
        <div className="cot-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: '32px', alignItems: 'start' }}>

          {/* Beneficios */}
          <div className="cot-beneficios" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {beneficios.map(({ Icon, t, d }) => (
              <div key={t} className="surface" style={{ padding: '18px 20px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Icon size={17} color="var(--gold)" style={{ flexShrink: 0, marginTop: '1px' }} />
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '3px' }}>{t}</p>
                  <p style={{ fontSize: '16px', color: 'var(--text-3)', lineHeight: 1.55 }}>{d}</p>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '8px', padding: '20px', background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.15)', borderRadius: '12px' }}>
              <p style={{ fontSize: '16px', color: '#22c55e', fontWeight: 600, marginBottom: '4px' }}>¿Prefieres WhatsApp?</p>
              <a href="https://wa.me/573202381865" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', color: '#22c55e', fontWeight: 700, textDecoration: 'none' }}>
                320 238 1865
              </a>
            </div>
          </div>

          {/* Formulario */}
          <div className="card-glass cot-form" style={{ padding: '36px' }}>
            <CotizarForm sistemasGrupos={sistemasGrupos} sistemaInicial={sistemaInicial} />
          </div>

        </div>

      </div>

      {/* Móvil: una sola columna, el formulario primero y los campos en una columna */}
      <style>{`
        @media (max-width: 900px) {
          .cot-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
          .cot-form { order: -1; padding: 22px 18px !important; }
          .cot-form .input { font-size: 16px; } /* evita el zoom automático de iOS al enfocar */
          .cot-beneficios { display: grid !important; grid-template-columns: 1fr 1fr; gap: 10px; }
          .cot-beneficios > div:last-child { grid-column: 1 / -1; }
        }
        @media (max-width: 520px) {
          .cot-2col { grid-template-columns: 1fr !important; }
          .cot-beneficios { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
