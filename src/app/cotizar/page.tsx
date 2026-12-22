import Link from 'next/link'
import { CheckCircle, Clock, MapPin, Phone } from 'lucide-react'
import CotizarForm, { type GrupoFormulario } from './CotizarForm'
import { familias, OPCIONES_ASESORIA, NOMBRES_VIEJOS, metaPagina } from '@/lib/catalogo'
import { sistemas } from '../productos/pergolas-metalicas/sistemas'
import { estructuras } from '../estructuras/estructuras'
import { divisiones } from '../productos/divisiones-bano/divisiones'

export const metadata = metaPagina(
  '/cotizar',
  'Cotizar',
  'Pida su cotización sin costo: visitamos su espacio en Girardot, Melgar, Ricaurte, Flandes y la región, tomamos medidas y le respondemos el mismo día en horario de atención.',
)

// El formulario ofrece los productos del catálogo, con las mismas cinco familias y en el
// mismo orden que el menú. Antes era una lista suelta de 49 opciones que empezaba por
// pérgolas y estructuras, repetía el panel tres veces y no tenía divisiones de baño.
//
// Las variantes de pérgolas, estructuras y divisiones salen de las mismas fichas que
// pintan sus páginas: así el botón «Cotizar» de cada ficha siempre encuentra la suya.
const tiposDeFichas: Record<string, string[]> = {
  '/productos/pergolas-metalicas': [...sistemas.map((s) => s.nombre), 'Proyecto exterior a medida'],
  '/estructuras': [...estructuras.map((e) => e.nombre), 'Otra estructura — necesito visita técnica'],
  '/productos/divisiones-bano': divisiones.map((d) => d.nombre),
}

const sistemasGrupos: GrupoFormulario[] = [
  ...familias.map((f) => ({
    grupo: f.nombre,
    items: f.productos.map((prod) => ({ nombre: prod.nombre, tipos: tiposDeFichas[prod.href] || prod.tipos || [] })),
  })),
  // Quien llega con un daño no busca un producto: busca que se lo revisen.
  { grupo: 'Servicio técnico', items: [{ nombre: 'Reparación o mantenimiento', tipos: ['La persiana se baja sola o no se sostiene', 'Cadena o mando dañado', 'Se desprendió la tela', 'Motor o control', 'Limpieza y mantenimiento'] }] },
  { grupo: 'No estoy seguro', items: OPCIONES_ASESORIA.map((nombre) => ({ nombre, tipos: [] })) },
]

/** Lleva lo que viene en el enlace (?sistema=...) al producto y la variante del formulario. */
function resolver(valor?: string): { producto: string; tipo: string } {
  if (!valor) return { producto: '', tipo: '' }
  const buscado = NOMBRES_VIEJOS[valor] || valor
  const items = sistemasGrupos.flatMap((g) => g.items)
  const porNombre = items.find((it) => it.nombre === buscado)
  if (porNombre) return { producto: porNombre.nombre, tipo: '' }
  const porTipo = items.find((it) => it.tipos.includes(buscado))
  if (porTipo) return { producto: porTipo.nombre, tipo: buscado }
  return { producto: '', tipo: '' }
}

const beneficios = [
  { Icon: CheckCircle, t: 'Sin costo',        d: 'La cotización y visita de medición son completamente gratuitas.' },
  { Icon: Clock,       t: 'Respuesta rápida', d: 'Le contactamos el mismo día en horario de atención.' },
  { Icon: MapPin,      t: 'Visita a domicilio', d: 'Vamos a su hogar u oficina en Girardot, Melgar y toda la zona.' },
  { Icon: Phone,       t: 'Sin compromiso',   d: 'Recibe la cotización detallada. Usted decide sin presiones.' },
]

export default async function CotizarPage({ searchParams }: { searchParams: Promise<{ sistema?: string; origen?: string }> }) {
  const { sistema, origen } = await searchParams
  // De qué guía llegó: viaja con la solicitud para saber qué página la produjo.
  const llegoPor = typeof origen === 'string' && /^[a-z0-9-]{1,40}$/.test(origen) ? origen : ''
  const inicial = resolver(sistema)
  return (
    <div className="page-top">
      <div className="container-site">

        {/* Header */}
        <div style={{ marginBottom: '48px', maxWidth: '560px' }}>
          <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Completamente gratis</span>
          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 300, lineHeight: 1.08, marginBottom: '14px' }}>
            Solicite su <span className="text-gold-gradient">cotización</span>
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.7 }}>
            Complete el formulario y le contactamos el mismo día en horario de atención. Visitamos su espacio, tomamos medidas y le entregamos la cotización sin ningún costo.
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
              <p style={{ fontSize: '16px', color: '#22c55e', fontWeight: 600, marginBottom: '4px' }}>¿Prefiere WhatsApp?</p>
              <a href="https://wa.me/573202381865" target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', color: '#22c55e', fontWeight: 700, textDecoration: 'none' }}>
                320 238 1865
              </a>
            </div>
          </div>

          {/* Formulario */}
          <div className="card-glass cot-form" style={{ padding: '36px' }}>
            <CotizarForm sistemasGrupos={sistemasGrupos} sistemaInicial={inicial.producto} tipoInicial={inicial.tipo} origen={llegoPor} />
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
