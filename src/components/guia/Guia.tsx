import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FondoIA from '@/components/FondoIA'
import { AUTOR, EMPRESA, ZONAS, fechaGuia, formularioGuia, guias, guiasDe, whatsappGuia, type Fuente, type Guia, type PreguntaFrecuente, type VideoGuia } from '@/lib/guias'
import { preguntasDeProducto, rutaPregunta } from '@/lib/preguntas'
import styles from './guia.module.css'

export { styles as estilosGuia }

/** Cabecera oscura: la pregunta del cliente como título, y quién responde. */
export function CabeceraGuia({ guia }: { guia: Guia }) {
  return (
    <header className={`page-top hero-ia ${styles.cabecera}`}>
      <FondoIA densidad={30} />
      <div className={`container-site ${styles.dentro}`}>
        <nav aria-label="Ruta de navegación" className={styles.ruta}>
          <Link href="/guias">Guías</Link>
          <span aria-hidden="true">/</span>
          <span>{guia.tipo}</span>
        </nav>
        <span className="badge">{guia.tipo === 'Elegir' ? 'Guía para elegir' : 'Guía de reparación'}</span>
        <h1>{guia.pregunta}</h1>
        <p className={styles.firma}>
          <span>Por <b>{AUTOR}</b>, {EMPRESA}</span>
          <span>Revisada el {fechaGuia(guia.revisada)}</span>
        </p>
      </div>
    </header>
  )
}

/** Lo primero que se lee: la respuesta en pocas frases. */
export function RespuestaCorta({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.respuesta}>
      <span className={styles.rotulo}>Respuesta corta</span>
      {children}
    </div>
  )
}

export function Indice({ items }: { items: { id: string; titulo: string }[] }) {
  return (
    <nav aria-label="En esta guía" className={styles.indice}>
      <b>En esta guía</b>
      <ol>
        {items.map((i) => <li key={i.id}><a href={`#${i.id}`}>{i.titulo}</a></li>)}
      </ol>
    </nav>
  )
}

/** Video con su texto debajo: el video explica; el texto es lo que un buscador puede leer. */
export function VideoDeGuia({ video, pie, ancho }: { video: VideoGuia; pie?: string; /** Video horizontal (16:9). */ ancho?: boolean }) {
  return (
    <figure className={ancho ? `${styles.video} ${styles.videoAncho}` : styles.video}>
      <video controls playsInline preload="none" poster={video.poster} aria-label={video.nombre}>
        <source src={video.archivo} type="video/mp4" />
      </video>
      <figcaption>{pie || video.nombre}</figcaption>
      <details>
        <summary>Leer lo que dice el video</summary>
        <p>{video.transcripcion}</p>
      </details>
    </figure>
  )
}

export function Figura({ src, alt, pie, ancho, alto }: { src: string; alt: string; pie: string; ancho: number; alto: number }) {
  return (
    <figure className={styles.figura}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={ancho} height={alto} loading="lazy" decoding="async" />
      <figcaption>{pie}</figcaption>
    </figure>
  )
}

export function Preguntas({ items }: { items: PreguntaFrecuente[] }) {
  return (
    <div className={styles.preguntas}>
      {items.map((f) => (
        <details key={f.p}>
          <summary>{f.p}</summary>
          <p>{f.r}</p>
        </details>
      ))}
    </div>
  )
}

/** Cierre: dónde atendemos y las dos formas de pedirlo. El mensaje nombra la guía. */
export function CierreGuia({ guia, titulo, texto, mensaje, boton, sistema, formulario, nota }: {
  guia: Guia
  titulo: string
  texto: string
  mensaje: string
  boton: string
  sistema: string
  formulario: string
  /** Frase final (por ejemplo, que la visita para medir no tiene costo). Solo lo que esté confirmado. */
  nota?: string
}) {
  return (
    <section className={styles.cierre} aria-label="Dónde atendemos">
      <h2>{titulo}</h2>
      <p>{texto}</p>
      <ul className={styles.zonas}>
        {ZONAS.map((z) => <li key={z}>{z}</li>)}
      </ul>
      <div className={styles.botones}>
        <a className={styles.wa} href={whatsappGuia(mensaje)} target="_blank" rel="noopener noreferrer">{boton}</a>
        <Link className={styles.sec} href={formularioGuia(guia, sistema)}>{formulario} <ArrowRight size={15} /></Link>
      </div>
      <p className={styles.pie}>{EMPRESA} · Fábrica de Cortinas Girardot.{nota ? ` ${nota}` : ''}</p>
    </section>
  )
}

export function FuentesGuia({ items }: { items: Fuente[] }) {
  return (
    <section className={styles.fuentes} aria-label="Fuentes">
      <h2>De dónde sale lo que dice esta guía</h2>
      <ul>
        {items.map((f) => (
          <li key={f.texto}>{f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{f.texto}</a> : f.texto}</li>
        ))}
      </ul>
    </section>
  )
}

export function Siguientes({ guia }: { guia: Guia }) {
  const otras = guias.filter((g) => g.slug !== guia.slug)
  return (
    <div className={styles.siguientes}>
      {guia.lleva.map((l) => <Link key={l.href} href={l.href}><small>Producto</small>{l.label}</Link>)}
      {otras.map((g) => <Link key={g.slug} href={g.ruta}><small>Otra guía</small>{g.titulo}</Link>)}
    </div>
  )
}

export function DatosEstructurados({ datos }: { datos: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
}

/** Bloque para las páginas de producto: las guías que conducen a ese producto. */
export function GuiasRelacionadas({ href, titulo = 'Guías relacionadas' }: { href: string; titulo?: string }) {
  const lista = guiasDe(href)
  // Preguntas del mismo producto que no son ya una guía completa de la lista.
  const sueltas = preguntasDeProducto(href, 8).filter((q) => !lista.some((g) => g.ruta === q.guia)).slice(0, 5)
  if (!lista.length && !sueltas.length) return null
  return (
    <aside className={styles.relacionadas}>
      <h2>{titulo}</h2>
      <ul>
        {lista.map((g) => (
          <li key={g.slug}><Link href={g.ruta}>{g.pregunta} <ArrowRight size={16} /></Link></li>
        ))}
      </ul>
      {sueltas.length > 0 && (
        <>
          <h3>Preguntas frecuentes</h3>
          <ul>
            {sueltas.map((q) => (
              <li key={q.id}><Link href={rutaPregunta(q)}>{q.p} <ArrowRight size={16} /></Link></li>
            ))}
          </ul>
          <p style={{ margin: '10px 0 0', fontSize: '15px' }}><Link href="/guias" style={{ color: 'var(--gold-dark)', fontWeight: 600 }}>Ver todas las guías</Link></p>
        </>
      )}
    </aside>
  )
}
