import Link from 'next/link'
import { Cpu, ArrowLeft } from 'lucide-react'

// Página en desarrollo, sin enlace desde el sitio: no se le ofrece a Google.
export const metadata = { title: 'Configurador 3D', robots: { index: false, follow: false } }

export default async function Configurador3DPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
      <div className="max-w-xl mx-auto px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[rgba(201,169,110,0.1)] flex items-center justify-center mx-auto mb-6 border border-[rgba(201,169,110,0.2)]">
          <Cpu className="w-8 h-8 text-[#c9a96e]" />
        </div>
        <span className="badge-soon mb-4 inline-block">En desarrollo</span>
        <h1 className="text-3xl font-light text-[#f0f0f0] mb-4">
          Configurador <span className="gold-text font-semibold">3D</span>
        </h1>
        <p className="text-[#555] leading-relaxed mb-8">
          Próximamente podrá visualizar sus persianas en un entorno 3D interactivo,
          elegir colores, materiales y ver cómo quedan en su espacio antes de comprar.
        </p>
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#555] hover:text-[#c9a96e] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver al inicio
        </Link>
      </div>
    </div>
  )
}
