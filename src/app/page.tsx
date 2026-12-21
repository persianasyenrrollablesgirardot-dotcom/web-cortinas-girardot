import { getImagesConfig } from '@/lib/getImagesConfig'
import HomeDashboard from './HomeDashboard'
import { cargarGaleriaDia } from '@/lib/galeriaDia'

// El inicio conserva el título general del sitio; solo declara su dirección oficial.
export const metadata = { alternates: { canonical: '/' } }

export default async function Page() {
  const [cfg, dias] = await Promise.all([getImagesConfig(), cargarGaleriaDia(7)])
  return <HomeDashboard cfg={cfg} dias={dias} />
}
