import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FondoIA from '@/components/FondoIA'
import { metaPagina, SITE_URL } from '@/lib/catalogo'
import { EMPRESA, ZONAS, guias, whatsappGuia } from '@/lib/guias'
import { indicePreguntas, preguntas, preguntasDe, productosGuia, temas } from '@/lib/preguntas'
import Explorador from '@/components/guia/Explorador'
import { DatosEstructurados, estilosGuia as s } from '@/components/guia/Guia'

export const metadata = metaPagina(
  '/guias',
  'Guías de persianas y protección solar para clima cálido',
  'Encuentre su caso por problema o por producto: sol y calor, privacidad, oscuridad, fallas, cuidado y compra. Respuestas con su respaldo, para Girardot, Ricaurte, Flandes y Melgar.',
)

const datos = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/guias#coleccion`,
      name: 'Guías de persianas y protección solar para clima cálido',
      inLanguage: 'es-CO',
      publisher: { '@id': `${SITE_URL}/#business` },
      hasPart: [
        ...temas.map((t) => ({ '@type': 'WebPage', name: t.google, url: `${SITE_URL}/guias/tema/${t.slug}` })),
        ...guias.map((g) => ({ '@type': 'Article', headline: g.pregunta, url: `${SITE_URL}${g.ruta}` })),
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guías', item: `${SITE_URL}/guias` },
      ],
    },
  ],
}

export default function GuiasPage() {
  return (
    <div>
      <DatosEstructurados datos={datos} />
      <section className="page-top hero-ia" style={{ paddingBottom: '44px' }}>
        <FondoIA densidad={30} />
        <div className="container-site" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px' }}>
          <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>Guías</span>
          <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 50px)', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '14px' }}>
            Encuentre <span className="text-gold-gradient">su caso</span>
          </h1>
          <p style={{ fontSize: '17px', lineHeight: 1.65, maxWidth: '660px' }}>
            {preguntas.length} preguntas de clientes de {ZONAS.slice(0, -1).join(', ')} y {ZONAS[ZONAS.length - 1]}, respondidas en pocas frases. Empiece por lo que le pasa o por el producto que tiene. Cada respuesta dice qué hacer y en qué se apoya.
          </p>
        </div>
      </section>

      <div className="container-site" style={{ paddingTop: '36px', paddingBottom: '72px', maxWidth: '1000px' }}>
        <h2 className={s.titulo}>¿Qué le pasa?</h2>
        <div className={s.temas}>
          {temas.map((t) => (
            <Link key={t.slug} href={`/guias/tema/${t.slug}`}>
              <b>{t.titulo}</b>
              <span>{preguntasDe(t.slug).length} preguntas <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>

        <h2 className={s.titulo}>Busque su pregunta</h2>
        <Explorador
          items={indicePreguntas()}
          temas={temas.map((t) => ({ slug: t.slug, nombre: t.corto }))}
          productos={productosGuia.map((p) => ({ slug: p.slug, nombre: p.nombre }))}
        />

        <h2 className={s.titulo}>Guías completas</h2>
        <div className={s.lista}>
          {guias.map((g) => (
            <Link key={g.slug} href={g.ruta} className={s.tarjeta}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.imagen} alt="" loading="lazy" />
              <div>
                <em>{g.tipo === 'Elegir' ? 'Para elegir' : 'Para reparar'}</em>
                <h3>{g.pregunta}</h3>
                <p>{g.resumen}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid-cols-cta" style={{ marginTop: '40px', background: 'linear-gradient(135deg, rgba(184,145,42,0.08) 0%, rgba(184,145,42,0.03) 100%)', border: '1px solid rgba(184,145,42,0.22)', borderRadius: '16px', padding: '26px 30px' }}>
          <div>
            <p style={{ fontSize: '17px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px' }}>¿Tiene otra pregunta?</p>
            <p style={{ fontSize: '15.5px', color: 'var(--text-2)' }}>Escríbanos a {EMPRESA}. Las preguntas que más se repiten se vuelven guía.</p>
          </div>
          <a href={whatsappGuia('Hola, tengo una pregunta sobre mis persianas: ')} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: '15px', padding: '11px 22px' }}>
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
