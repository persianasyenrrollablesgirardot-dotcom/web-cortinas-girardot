'use client'

import { useMemo, useState } from 'react'
import type { FotoProyecto } from '@/lib/galeriaDia'

const TANDA = 24

/** Fotos de trabajos reales con filtro por producto. Se cargan por tandas para no pesar. */
export default function GaleriaProyectos({ fotos }: { fotos: FotoProyecto[] }) {
  const [filtro, setFiltro] = useState('Todos')
  const [visibles, setVisibles] = useState(TANDA)

  // Productos con foto, del que más tiene al que menos.
  const productos = useMemo(() => {
    const cuenta = new Map<string, number>()
    for (const f of fotos) cuenta.set(f.producto, (cuenta.get(f.producto) || 0) + 1)
    return [...cuenta.entries()].sort((a, b) => b[1] - a[1])
  }, [fotos])

  const lista = filtro === 'Todos' ? fotos : fotos.filter((f) => f.producto === filtro)
  const mostradas = lista.slice(0, visibles)

  const elegir = (nombre: string) => { setFiltro(nombre); setVisibles(TANDA) }

  return (
    <div>
      <div role="group" aria-label="Filtrar las fotos por producto" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {[['Todos', fotos.length] as [string, number], ...productos].map(([nombre, n]) => {
          const activo = filtro === nombre
          return (
            <button key={nombre} type="button" aria-pressed={activo} onClick={() => elegir(nombre)} style={{
              padding: '9px 16px', fontSize: '14px', borderRadius: '999px', cursor: 'pointer', fontFamily: 'inherit',
              background: activo ? 'rgba(184,145,42,0.12)' : 'rgba(0,0,0,0.04)',
              border: activo ? '1px solid rgba(184,145,42,0.45)' : '1px solid var(--border)',
              color: activo ? 'var(--gold-dark)' : 'var(--text-2)',
              fontWeight: activo ? 600 : 400,
            }}>
              {nombre} <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>{n}</span>
            </button>
          )
        })}
      </div>

      <div className="gp-grid">
        {mostradas.map((f) => (
          <a key={f.url} href={f.url} target="_blank" rel="noopener noreferrer" className="gp-foto img-zoom-wrap" aria-label={`Ver en grande: ${f.producto}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt={`${f.producto} instalado`} loading="lazy" className="img-zoom" />
            <span className="gp-rotulo">{f.producto}</span>
          </a>
        ))}
      </div>

      {lista.length > visibles && (
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button type="button" onClick={() => setVisibles(visibles + TANDA)} className="btn-secondary" style={{ padding: '12px 24px', fontSize: '15px', cursor: 'pointer', fontFamily: 'inherit' }}>
            Ver más fotos ({lista.length - visibles})
          </button>
        </div>
      )}

      <style>{`
        .gp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .gp-foto { position: relative; display: block; aspect-ratio: 3 / 2; border-radius: 14px; overflow: hidden; background: #e8e4dd; }
        .gp-rotulo { position: absolute; left: 10px; bottom: 10px; padding: 5px 10px; border-radius: 999px; background: rgba(10,8,6,0.62); color: #fff; font-size: 12px; font-weight: 600; letter-spacing: 0.02em; }
        @media (max-width: 900px) { .gp-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .gp-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  )
}
