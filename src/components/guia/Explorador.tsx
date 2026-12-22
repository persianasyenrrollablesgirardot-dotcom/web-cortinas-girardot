'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import styles from './guia.module.css'

type Item = { id: string; p: string; tema: string; productos: string[]; href: string; guia: boolean }
type Opcion = { slug: string; nombre: string }

const limpio = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/**
 * Buscador del centro de guías: el cliente escribe lo que le pasa, o toca un producto o un
 * problema, y ve las preguntas que le sirven. Sin nada escogido se ven todas, por problema.
 */
export default function Explorador({ items, temas, productos }: { items: Item[]; temas: Opcion[]; productos: Opcion[] }) {
  const [texto, setTexto] = useState('')
  const [producto, setProducto] = useState('')
  const [tema, setTema] = useState('')

  const visibles = useMemo(() => {
    const palabras = limpio(texto).split(/\s+/).filter((w) => w.length > 2)
    return items.filter((it) => {
      if (producto && !it.productos.includes(producto)) return false
      if (tema && it.tema !== tema) return false
      if (!palabras.length) return true
      const donde = limpio(it.p)
      return palabras.every((w) => donde.includes(w))
    })
  }, [items, texto, producto, tema])

  const filtrando = !!(texto.trim() || producto || tema)

  return (
    <div className={styles.explorador}>
      <label className={styles.buscar}>
        <span>Escriba lo que le pasa</span>
        <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Por ejemplo: se baja sola, hilo de luz, calor…" />
      </label>

      <div className={styles.filtros}>
        <b>Por problema</b>
        <div>
          {temas.map((t) => (
            <button key={t.slug} type="button" aria-pressed={tema === t.slug} onClick={() => setTema(tema === t.slug ? '' : t.slug)}>{t.nombre}</button>
          ))}
        </div>
      </div>
      <div className={styles.filtros}>
        <b>Por producto</b>
        <div>
          {productos.map((p) => (
            <button key={p.slug} type="button" aria-pressed={producto === p.slug} onClick={() => setProducto(producto === p.slug ? '' : p.slug)}>{p.nombre}</button>
          ))}
        </div>
      </div>

      <p className={styles.cuenta} aria-live="polite">
        {filtrando ? `${visibles.length} ${visibles.length === 1 ? 'pregunta' : 'preguntas'}` : `${items.length} preguntas respondidas`}
        {filtrando && <button type="button" onClick={() => { setTexto(''); setProducto(''); setTema('') }}>Ver todas</button>}
      </p>

      {temas.map((t) => {
        const grupo = visibles.filter((it) => it.tema === t.slug)
        if (!grupo.length) return null
        return (
          <section key={t.slug} className={styles.grupo}>
            <h3><Link href={`/guias/tema/${t.slug}`}>{t.nombre}</Link></h3>
            <ul>
              {grupo.map((it) => (
                <li key={it.id}><Link href={it.href}>{it.p}{it.guia && <em>Guía completa</em>}</Link></li>
              ))}
            </ul>
          </section>
        )
      })}
      {!visibles.length && <p className={styles.vacio}>No hay una respuesta escrita para eso todavía. Escríbanos por WhatsApp y se la damos.</p>}
    </div>
  )
}
