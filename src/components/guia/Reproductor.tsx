'use client'

/**
 * El video de una guía. Cuando empieza a sonar, pausa los demás videos de la página:
 * en una guía con dos videos, sin esto los dos audios quedaban sonando a la vez.
 */
export default function Reproductor({ src, poster, nombre }: { src: string; poster: string; nombre: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={poster}
      aria-label={nombre}
      onPlay={(e) => {
        const este = e.currentTarget
        document.querySelectorAll('video').forEach((otro) => { if (otro !== este) otro.pause() })
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
