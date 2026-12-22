import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FondoIA from '@/components/FondoIA'
import { SITE_URL, metaPagina } from '@/lib/catalogo'
import { AUTOR, EMPRESA, ZONAS, whatsappGuia } from '@/lib/guias'
import { preguntasDe, productosGuia, temaDe, temas } from '@/lib/preguntas'
import { DatosEstructurados, estilosGuia as s } from './Guia'

/** Fecha de la última revisión de las respuestas. */
const REVISADO = '2026-12-21'

export function metaTema(slug: string) {
  const t = temaDe(slug)
  return metaPagina(`/guias/tema/${slug}`, t.google, t.intro)
}

/**
 * Página de un problema: todas sus preguntas, cada una con su respuesta, qué hacer y en qué
 * se apoya. Aquí vive la respuesta; el centro de guías y las páginas de producto enlazan acá.
 */
export default function PaginaTema({ slug }: { slug: string }) {
  const t = temaDe(slug)
  const lista = preguntasDe(slug)
  const url = `${SITE_URL}/guias/tema/${slug}`
  const datos = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.google, description: t.intro, inLanguage: 'es-CO', dateModified: REVISADO,
        author: { '@type': 'Person', name: AUTOR, worksFor: { '@id': `${SITE_URL}/#business` } },
        publisher: { '@id': `${SITE_URL}/#business` },
        mainEntity: { '@type': 'ItemList', itemListElement: lista.map((q, i) => ({ '@type': 'ListItem', position: i + 1, name: q.p, url: `${url}#${q.id}` })) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Guías', item: `${SITE_URL}/guias` },
          { '@type': 'ListItem', position: 3, name: t.corto, item: url },
        ],
      },
    ],
  }
  return (
    <article>
      <DatosEstructurados datos={datos} />
      <header className={`page-top hero-ia ${s.cabecera}`}>
        <FondoIA densidad={30} />
        <div className={`container-site ${s.dentro}`}>
          <nav aria-label="Ruta de navegación" className={s.ruta}>
            <Link href="/guias">Guías</Link>
            <span aria-hidden="true">/</span>
            <span>{t.corto}</span>
          </nav>
          <span className="badge">{lista.length} preguntas respondidas</span>
          <h1>{t.titulo}</h1>
          <p className={s.entrada}>{t.intro}</p>
        </div>
      </header>

      <div className={`container-site ${s.cuerpo}`}>
        <nav aria-label="Preguntas de esta página" className={s.indice}>
          <b>En esta página</b>
          <ol>
            {lista.map((q) => <li key={q.id}><a href={`#${q.id}`}>{q.p}</a></li>)}
          </ol>
        </nav>

        {lista.map((q) => (
          <section key={q.id} id={q.id} className={s.qa}>
            <h2>{q.p}</h2>
            <p>{q.r}</p>
            <div className={s.hacer}>
              <p><b>Qué hacer.</b> {q.hacer}</p>
              <Link href={q.destino.href}>{q.destino.label} <ArrowRight size={15} /></Link>
            </div>
            <p className={s.apoyo}>
              Se apoya en: {q.apoyo}
              {q.productos.length > 0 && <> · Aplica a: {q.productos.map((slug) => productosGuia.find((x) => x.slug === slug)!.nombre).join(', ')}</>}
            </p>
          </section>
        ))}

        <section className={s.cierre} aria-label="Dónde atendemos">
          <h2>¿Su caso no está aquí?</h2>
          <p>Cuéntenos qué le pasa y le respondemos. Atendemos en:</p>
          <ul className={s.zonas}>{ZONAS.map((z) => <li key={z}>{z}</li>)}</ul>
          <div className={s.botones}>
            <a className={s.wa} href={whatsappGuia(`Hola, vengo de las guías («${t.titulo}»). Mi caso es: `)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
            <Link className={s.sec} href={`/cotizar?origen=tema-${slug}`}>Usar el formulario <ArrowRight size={15} /></Link>
          </div>
          <p className={s.pie}>{EMPRESA} · Fábrica de Cortinas Girardot. Respuestas revisadas por {AUTOR}.</p>
        </section>

        <div className={s.siguientes}>
          {temas.filter((x) => x.slug !== slug).map((x) => <Link key={x.slug} href={`/guias/tema/${x.slug}`}><small>Otro problema</small>{x.titulo}</Link>)}
        </div>
      </div>
    </article>
  )
}
