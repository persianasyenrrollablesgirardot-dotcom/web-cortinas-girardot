import { getImagesConfig } from '@/lib/getImagesConfig'
import HomeClient from '../HomeClient'
import { metaPagina } from '@/lib/catalogo'

export const metadata = metaPagina(
  '/persianas',
  'Persianas y cortinas',
  'Enrollables, Sheer Elegance, verticales, romanas y motorización. Fabricación e instalación en Girardot, Melgar, Ricaurte y Flandes. Garantía por escrito.',
)

// Entrada de la familia «Persianas y cortinas» (la página que antes era el inicio).
export default async function PersianasPage() {
  const cfg = await getImagesConfig()
  return <HomeClient cfg={cfg} />
}
