import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { totalAccesorios, totalSistemas } from '@/lib/sistemas-accesorios'
import Catalogo from './Catalogo'
import styles from './accesorios.module.css'

export const metadata = {
  title: 'Repuestos y accesorios para persianas | Persianas Girardot',
  description: 'Busque controles, soportes, rieles, topes y otros repuestos por sistema o referencia. Suministro e instalación en Girardot y alrededores.',
  alternates: { canonical: '/productos/accesorios-pel' },
}

export default function AccesoriosPelPage() {
  return (
    <div className="page-top">
      <div className={`container-site ${styles.page}`}>
        <nav aria-label="Ruta de navegación" className={styles.breadcrumb}>
          <Link href="/productos">Productos</Link>
          <span aria-hidden="true">/</span>
          <span>Repuestos de persianas</span>
        </nav>
        <header className={styles.intro}>
          <div>
            <div className={styles.eyebrow}>{totalAccesorios} referencias · {totalSistemas} sistemas</div>
            <h1>Accesorios para <span>persianas</span></h1>
            <p>Busque por nombre o referencia, o elija el sistema para comparar las piezas.</p>
          </div>
          <Link className="btn-primary" href="/cotizar">Solicitar cotización <ArrowRight size={16} /></Link>
        </header>
        <Catalogo />
        <aside className={styles.help}>
          <h2>¿Necesita ayuda para identificar una pieza?</h2>
          <p>Envíenos una foto del accesorio y otra del sitio donde va instalado. Le ayudaremos a confirmar la referencia, el acabado y la disponibilidad.</p>
          <p>Todos los accesorios e insumos se suministran con instalación incluida.</p>
          <div>
            <Link className="btn-primary" href="/cotizar">Solicitar cotización <ArrowRight size={16} /></Link>
            <Link href="/productos"><ArrowLeft size={15} /> Todos los productos</Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
