'use client'

import { useEffect, useRef, useState } from 'react'
import { sistemasAccesorios, totalAccesorios } from '@/lib/sistemas-accesorios'
import { repuestos, acabadosPorSistema } from './repuestos'
import styles from './accesorios.module.css'

const funciones = ['Estructura', 'Accionamiento', 'Desplazamiento', 'Montaje', 'Acabados', 'Insumos']
const consejos: Record<string, string> = {
  enrollable: 'Compare el diámetro y las ranuras del tubo con la serie del control y del soporte.',
  'sheer-elegance': 'Distinga el perfil inferior de la tapa que cierra su extremo. Revise la forma y el diámetro del mando.',
  'panel-japons': 'Cuente las vías del riel y mida la altura de la cenefa antes de elegir las tapas o los topes.',
  'panel-japons-renovado': 'Identifique la serie M y verifique el número de vías y la altura de la cenefa.',
  vertical: 'Mida el ancho de la lama y compruebe si requiere un refuerzo de 89 o 127 mm.',
  'vertical-premium': 'Verifique la serie Premium del riel y la forma de encaje del pin, el refuerzo o la pesa.',
  hanna: 'Revise el tipo de mando y el punto de unión de la lanzadera con el pantógrafo.',
  romana: 'Identifique el mando y compare el diámetro del cordón, las guías y el freno.',
  rieles: 'Compare el canal del riel y la forma de la rueda. Verifique si el soporte se fija a techo o muro.',
  'riel-luxury': 'Verifique si el carro lleva brazo y distinga las uniones de las poleas laterales.',
  flexiriel: 'Compruebe la forma de la rodachina y si el soporte es de techo o de muro.',
  macromadera: 'Mida el ancho de la tableta e identifique el mecanismo de giro o de elevación.',
}

function normalizar(texto: string) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

const busqueda: Record<string, string> = {}
for (const [codigo, p] of Object.entries(repuestos)) {
  busqueda[codigo] = normalizar([codigo, p.nombre, p.funcion, p.medidas, ...Object.values(p.ficha ?? {})].join(' '))
}

const totalFichas = Object.values(repuestos).filter(p => p.ficha).length
const colores = (id: string, codigo: string) => acabadosPorSistema[id]?.[codigo] ?? repuestos[codigo].colores ?? []
const cantidad = (n: number) => n === 1 ? '1 referencia' : n + ' referencias'

function Tarjeta({ codigo, sistema }: { codigo: string, sistema: string }) {
  const p = repuestos[codigo]
  const identificador = /^\d/.test(codigo) ? '#' + codigo : codigo
  return (
    <article className={styles.card} data-codigo={codigo}>
      {p.img ? (
        <a className={styles.photo} href={p.img} target="_blank" rel="noopener noreferrer"
          aria-label={`Ampliar foto de ${p.nombre} · ${identificador}`}>
          {/* La miniatura y la ampliación deben corresponder al mismo archivo. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={p.nombre} loading="lazy" decoding="async" width="210" height="128" />
        </a>
      ) : (
        <div className={styles.pending}>
          <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M10 6v5m0 2v1" />
          </svg>
          <span>{p.pendiente}</span>
        </div>
      )}
      <div className={styles.info}>
        <div className={styles.code}><span>{identificador}</span>{p.unidad && <span>{p.unidad}</span>}</div>
        <h3>{p.nombre}</h3>
        {p.medidas && <p>{p.medidas}</p>}
        {colores(sistema, codigo).length > 0 && <p>{colores(sistema, codigo).join(' · ')}</p>}
        {p.nota && <p className={styles.note}>{p.nota}</p>}
        {p.ficha && (
          <details>
            <summary>Ficha técnica</summary>
            <dl>
              {Object.entries(p.ficha).map(([clave, valor]) => (
                <div key={clave}><dt>{clave}</dt><dd>{valor}</dd></div>
              ))}
            </dl>
          </details>
        )}
      </div>
    </article>
  )
}

export default function Catalogo() {
  const [texto, setTexto] = useState('')
  const [sistema, setSistema] = useState('')
  const [funcion, setFuncion] = useState('')
  const inicio = useRef<HTMLDivElement>(null)

  // Mantener los enlaces que ya circulan por WhatsApp y el historial del navegador.
  useEffect(() => {
    function leerEnlace() {
      const id = window.location.hash.slice(1)
      if (id && !sistemasAccesorios.some(s => s.id === id)) return
      setSistema(id)
      setTexto('')
      setFuncion('')
      if (id) inicio.current?.scrollIntoView({ block: 'start' })
    }
    leerEnlace()
    window.addEventListener('hashchange', leerEnlace)
    return () => window.removeEventListener('hashchange', leerEnlace)
  }, [])

  function elegir(id: string, volver = false) {
    setSistema(id)
    if (window.location.hash.slice(1) !== id) {
      const base = window.location.pathname + window.location.search
      window.history.pushState(null, '', id ? base + '#' + id : base)
    }
    if (volver) inicio.current?.scrollIntoView({ block: 'start' })
  }

  function limpiar() {
    setTexto('')
    setFuncion('')
    elegir('', true)
  }

  const compartir = sistema !== ''
  const grupos = sistemasAccesorios.filter(s => !sistema || s.id === sistema)
  const tokens = normalizar(texto).split(' ').filter(Boolean)
  const codigoExacto = tokens.length === 1 && /^\d+$/.test(tokens[0]) && repuestos[tokens[0]]
  const resultados = grupos.map(s => {
    const codigos = compartir ? [...s.propios, ...s.compartidos] : s.propios
    const filtrados = codigos.filter(c => {
      if (funcion && repuestos[c].funcion !== funcion) return false
      if (codigoExacto) return c.split(/\D+/).includes(tokens[0])
      if (!tokens.length) return true
      const clave = busqueda[c] + ' ' + normalizar(s.nombre + ' ' + colores(s.id, c).join(' '))
      return tokens.every(t => clave.includes(t))
    })
    return { ...s, filtrados }
  }).filter(s => s.filtrados.length > 0)
  const n = resultados.reduce((a, s) => a + s.filtrados.length, 0)
  const filtroActivo = Boolean(texto || sistema || funcion)

  return (
    <div ref={inicio} className={styles.catalog} id="catalogo">
      <div className={styles.filters} role="search" aria-label="Buscar repuestos">
        <label>Buscar repuesto
          <input type="search" placeholder="Ej. control R8, rodachina o 40867" value={texto}
            onChange={event => setTexto(event.target.value)} />
        </label>
        <label>Sistema
          <select value={sistema} onChange={event => elegir(event.target.value)}>
            <option value="">Todos los sistemas</option>
            {sistemasAccesorios.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
          </select>
        </label>
        <label>Función
          <select value={funcion} onChange={event => setFuncion(event.target.value)}>
            <option value="">Todas las funciones</option>
            {funciones.map(f => <option key={f}>{f}</option>)}
          </select>
        </label>
        <button type="button" disabled={!filtroActivo} onClick={limpiar}>Limpiar</button>
      </div>
      <nav className={styles.systems} aria-label="Filtrar por sistema">
        {sistemasAccesorios.map(s => (
          <a key={s.id} href={'#' + s.id} aria-current={sistema === s.id ? 'true' : undefined}
            onClick={e => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
              e.preventDefault()
              elegir(sistema === s.id ? '' : s.id)
            }}>{s.nombre} <span>{s.propios.length + s.compartidos.length}</span></a>
        ))}
      </nav>
      <div className={styles.count}>
        <p role="status">{filtroActivo ? cantidad(n) : cantidad(totalAccesorios) + ' · ' + totalFichas + ' fichas técnicas'}</p>
        {sistema ? <button type="button" onClick={() => elegir('')}>Todos los sistemas</button>
          : <span>Elija un sistema para incluir sus repuestos compartidos.</span>}
      </div>
      {n === 0 && (
        <div className={styles.empty}>
          <h2>Sin coincidencias</h2>
          <p>Pruebe con el código de la pieza o quite uno de los filtros.</p>
          <button type="button" onClick={limpiar}>Ver todos los repuestos</button>
        </div>
      )}
      {resultados.map(s => (
        <section key={s.id} id={s.id} className={styles.system} aria-label={s.nombre}>
          <div className={styles.sectionHead}>
            <h2>{s.nombre}</h2>
            <p>{consejos[s.id]}</p>
            {!sistema && !texto && !funcion && s.compartidos.length > 0 &&
              <button onClick={() => elegir(s.id, true)} type="button">
                Ver {cantidad(s.propios.length + s.compartidos.length)} de {s.nombre}, incluidas las compartidas
              </button>}
          </div>
          {funciones.map(f => {
            const items = s.filtrados.filter(c => repuestos[c].funcion === f)
            if (!items.length) return null
            return (
              <div key={f} className={styles.family}>
                <h3>{f} <span>{items.length}</span></h3>
                <div className={styles.grid}>
                  {items.map(codigo => <Tarjeta key={codigo} codigo={codigo} sistema={s.id} />)}
                </div>
              </div>
            )
          })}
          <button type="button" className={styles.back} onClick={() => inicio.current?.scrollIntoView({ block: 'start' })}>
            Volver a los filtros ↑
          </button>
        </section>
      ))}
    </div>
  )
}
