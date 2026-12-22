import Link from 'next/link'
import { buscarGuia, datosGuia, metaGuia, type Fuente, type PreguntaFrecuente, type VideoGuia } from '@/lib/guias'
import { CabeceraGuia, CierreGuia, DatosEstructurados, Figura, FuentesGuia, Indice, Preguntas, RespuestaCorta, Siguientes, VideoDeGuia, estilosGuia as s } from '@/components/guia/Guia'

const G = buscarGuia('ventanal-calor-sin-perder-la-vista')
export const metadata = metaGuia(G)

const indice = [
  { id: 'preguntas-clave', titulo: 'Tres preguntas que cambian la respuesta' },
  { id: 'opciones', titulo: 'Las opciones y qué resuelve cada una' },
  { id: 'apertura', titulo: 'Cómo influye la apertura de la tela' },
  { id: 'privacidad', titulo: 'Privacidad: de día y de noche' },
  { id: 'exterior', titulo: 'Por dentro o por fuera del vidrio' },
  { id: 'casos', titulo: 'Qué recomendamos según el caso' },
  { id: 'clima', titulo: 'Lo que cambia en clima cálido' },
  { id: 'frecuentes', titulo: 'Preguntas frecuentes' },
]

const opciones = [
  { nombre: 'Screen solar', href: '/productos/enrollables', vista: 'Sí, con la persiana abajo.', sol: 'Frena el resplandor y buena parte del sol. Cuánto, depende de la apertura y del color de la tela.', noche: 'No: con la luz encendida se ve hacia adentro.', cuando: 'Salas, comedores y estudios con vista.' },
  { nombre: 'Dúo: screen + blackout', href: '/productos/enrollables', vista: 'Sí, de día, con el screen abajo.', sol: 'Lo mismo del screen, y oscuridad cuando baja el blackout.', noche: 'Sí, con el blackout abajo.', cuando: 'Alcobas y salas de televisión con ventanal.' },
  { nombre: 'Sheer Elegance', href: '/productos/sheer-elegance', vista: 'Sí, al alinear las franjas de malla.', sol: 'Gradúa la luz. No es una solución de oscuridad total.', noche: 'Más privacidad al cerrar las franjas; no es privacidad absoluta.', cuando: 'Salas donde quiere graduar la luz con un acabado más decorativo.' },
  { nombre: 'Película solar', href: '/productos/peliculas', vista: 'Sí, siempre: no hay nada colgado.', sol: 'Según la referencia: de la más clara a la que más calor y resplandor corta.', noche: 'La de efecto espejo da privacidad de día.', cuando: 'Si no quiere nada colgado, o como complemento de la persiana.' },
  { nombre: 'Screen exterior con guaya', href: '/exteriores', vista: 'Sí, con una tela screen apta para exterior.', sol: 'Detiene el sol antes de que toque el vidrio.', noche: 'No: es tela screen.', cuando: 'Balcones, terrazas y ventanales con alero donde se pueda anclar.' },
]

const casos = [
  { caso: 'Sala con vista y sin vecinos al frente', va: 'Screen solar. La apertura se escoge según cuánto resplandor entra y cuánta vista quiere conservar.' },
  { caso: 'Sala o alcoba que de noche necesita privacidad', va: 'Dúo: un screen para el día y un blackout para la noche, cada uno con su mando.' },
  { caso: 'Ventanal con balcón, terraza o alero', va: 'Screen exterior con guaya, solo o junto con una persiana interior.' },
  { caso: 'No quiere nada colgado en la ventana', va: 'Película solar sobre el vidrio. Hay desde muy claras hasta de efecto espejo.' },
  { caso: 'Quiere graduar la luz con un acabado decorativo', va: 'Sheer Elegance en tela Sheer Screen.' },
  { caso: 'Ventanal muy ancho o muy alto', va: 'Se divide en varios paños o se motoriza. Se define con la medida en la mano.' },
]

const faq: PreguntaFrecuente[] = [
  { p: '¿Un screen de 5 % bloquea el 95 % del calor?', r: 'No. La apertura mide los huecos del tejido, no el calor que pasa. En una medición de laboratorio, una tela screen clara de 5 % de apertura dejó pasar el 16 % de la energía del sol y devolvió el 75 %. La cifra que importa está en la ficha técnica de cada tela.' },
  { p: '¿Con una persiana screen me ven desde afuera?', r: 'De día suele verse menos hacia adentro, porque afuera hay más luz: depende de la luz de cada lado, de qué tan cerrado es el tejido y de qué tan cerca está quien mira. De noche, con la luz encendida, sí se ve hacia adentro. Si necesita privacidad de noche, el screen se acompaña con un blackout en la misma ventana.' },
  { p: '¿Qué rinde más contra el calor: el screen por dentro o por fuera?', r: 'Por fuera rinde más, porque frena el sol antes de que caliente el vidrio. Se puede cuando hay balcón, terraza o alero donde anclar la persiana exterior con guaya.' },
  { p: '¿El blackout sirve para el calor de la tarde?', r: 'El blackout es para oscurecer y dar privacidad. En un ventanal de sala, el dúo le permite usar el screen de día y bajar el blackout cuando necesita oscuridad. Si el blackout va a recibir sol directo, el fabricante de la tela pide acompañarlo con una película solar; lo revisamos según la referencia.' },
  { p: '¿Instalan en Peñalisa y en el resto de Ricaurte?', r: 'Sí. Atendemos Ricaurte, incluidos los condominios de la zona de Peñalisa, y también Girardot, Flandes y Melgar. La visita para medir y la cotización no tienen costo.' },
]

const reel: VideoGuia = {
  nombre: 'Screen exterior con guaya en un balcón',
  descripcion: 'Una persiana exterior de tela screen con guaya en un balcón: filtra el sol y se sigue viendo el paisaje.',
  archivo: '/guias/screen-exterior-balcon.mp4',
  poster: '/guias/screen-exterior-balcon.jpg',
  duracion: 'PT19S',
  transcripcion: 'Video sin voz. Textos en pantalla: «¿Te da el sol de frente en el balcón? El screen filtra la luz. El paisaje sigue ahí. Baja solo el paño que necesitas. La barra se desliza por la guaya. Envíanos una foto de tu balcón.»',
}

const fuentes: Fuente[] = [
  { texto: 'Kotey, Wright y Collins. «Determining Off-Normal Solar Optical Properties of Roller Blinds». ASHRAE Transactions, vol. 115, parte 1, 2009. Mediciones de laboratorio de telas de enrollable.', href: 'http://hdl.handle.net/10012/11551' },
  { texto: '«User assessment of fabric shading devices with a low openness factor». Building and Environment, 2022. Prueba con 32 personas sobre apertura, deslumbramiento y vista.', href: 'https://doi.org/10.1016/j.buildenv.2022.109707' },
  { texto: 'Pérez-Carramiñana, González-Avilés, Castilla y Galiano-Garrigós. «Influence of Sun Shading Devices on Energy Efficiency, Thermal Comfort and Lighting Comfort in a Warm Semi-Arid Dry Mediterranean Climate». Buildings, 14(2), 556, 2024.', href: 'https://doi.org/10.3390/buildings14020556' },
  { texto: 'Fichas técnicas y carta de garantías del fabricante de las telas: apertura por referencia, visibilidad según el color y uso del blackout frente al sol directo.' },
  { texto: 'Criterios de asesoría e instalación de Persianas y Enrollables Girardot para clima cálido.' },
]

// Dibujos sencillos, sin texto adentro: la explicación va debajo, en letra que se lee en el celular.
function DiaNoche({ noche }: { noche?: boolean }) {
  const afuera = noche ? '#16233A' : '#D9EAFB'
  const adentro = noche ? '#FFE7A3' : '#ECE5D8'
  const tinta = noche ? '#F3EFE6' : '#1A1816'
  return (
    <svg viewBox="0 0 380 210" role="img" aria-label={noche ? 'De noche, con la luz encendida, desde afuera se ve hacia adentro' : 'De día, con más luz afuera, se ve hacia afuera y desde afuera se ve menos hacia adentro'}>
      <rect x="0" y="0" width="190" height="210" fill={afuera} />
      <rect x="190" y="0" width="190" height="210" fill={adentro} />
      <rect x="0" y="178" width="380" height="32" fill={noche ? '#0E1726' : '#B9CFAE'} opacity={noche ? 1 : 0.7} />
      {noche ? (
        <g>
          <circle cx="52" cy="46" r="17" fill="#F3EFE6" />
          <circle cx="60" cy="40" r="15" fill={afuera} />
          <path d="M300 22 h34 l10 26 h-54 z" fill="#E8B93C" />
          <rect x="315" y="48" width="4" height="22" fill="#8A6A1A" />
          <circle cx="317" cy="52" r="46" fill="#FFF6D6" opacity="0.55" />
        </g>
      ) : (
        <g stroke="#F0B43A" strokeWidth="4" strokeLinecap="round">
          <circle cx="52" cy="46" r="19" fill="#F6C544" stroke="none" />
          <path d="M52 14v-9M52 87v-9M20 46h-9M93 46h-9M29 23l-6-6M81 75l-6-6M29 69l-6 6M81 17l-6 6" />
        </g>
      )}
      {/* la persiana screen */}
      <rect x="184" y="14" width="12" height="8" rx="2" fill="#6B6257" />
      <line x1="190" y1="22" x2="190" y2="178" stroke="#8A6A1A" strokeWidth="6" strokeDasharray="2.5 3.5" />
      {/* persona afuera y persona adentro */}
      <g fill={tinta}>
        <circle cx="96" cy="112" r="10" /><rect x="88" y="124" width="16" height="42" rx="7" />
        <circle cx="292" cy="112" r="10" fill="#1A1816" /><rect x="284" y="124" width="16" height="42" rx="7" fill="#1A1816" />
      </g>
      {noche ? (
        <g stroke="#E0652A" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M112 112 H268" /><path d="M256 104 l12 8 l-12 8" />
        </g>
      ) : (
        <g strokeWidth="4" fill="none" strokeLinecap="round">
          <g stroke="#2F8F6B"><path d="M276 106 H122" /><path d="M134 98 l-12 8 l12 8" /></g>
          <g stroke="#B5482A"><path d="M112 132 H170" /><path d="M172 122 v20" /></g>
        </g>
      )}
    </svg>
  )
}

function DentroFuera({ fuera }: { fuera?: boolean }) {
  const tela = fuera ? 118 : 236
  return (
    <svg viewBox="0 0 380 210" role="img" aria-label={fuera ? 'Con la tela por fuera, el sol se frena antes de tocar el vidrio' : 'Con la tela por dentro, el sol calienta el vidrio antes de llegar a la tela'}>
      <rect x="0" y="0" width="190" height="210" fill="#D9EAFB" />
      <rect x="190" y="0" width="190" height="210" fill={fuera ? '#EEF1EA' : '#F7E3D2'} />
      <rect x="0" y="178" width="380" height="32" fill="#B9CFAE" opacity="0.7" />
      <g stroke="#F0B43A" strokeWidth="4" strokeLinecap="round">
        <circle cx="42" cy="42" r="18" fill="#F6C544" stroke="none" />
        <path d="M42 12v-8M42 80v-8M12 42H4M80 42h-8M21 21l-6-6M69 69l-6-6M21 63l-6 6M69 15l-6 6" />
      </g>
      {/* el vidrio */}
      <rect x="184" y="16" width="12" height="162" fill="#7FB4D9" opacity="0.75" />
      <rect x="184" y="16" width="12" height="162" fill="none" stroke="#3F7FA8" strokeWidth="1.5" />
      {/* la tela screen */}
      <line x1={tela} y1="22" x2={tela} y2="178" stroke="#8A6A1A" strokeWidth="6" strokeDasharray="2.5 3.5" />
      <rect x={tela - 6} y="14" width="12" height="8" rx="2" fill="#6B6257" />
      {/* el sol que llega */}
      <g stroke="#E58A1F" strokeWidth="4" fill="none" strokeLinecap="round">
        {[78, 112, 146].map((y) => (
          <g key={y}>
            <path d={`M66 ${y - 14} L${fuera ? tela - 10 : 178} ${y}`} />
            <path d={`M${(fuera ? tela - 10 : 178) - 12} ${y - 9} l12 9 l-14 3`} />
          </g>
        ))}
      </g>
      {/* el calor que queda adentro */}
      <g stroke="#CC4A2A" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity={fuera ? 0.35 : 1}>
        {(fuera ? [112] : [70, 104, 138]).map((y) => (
          <path key={y} d={`M${fuera ? 206 : 204} ${y} q8 -9 16 0 t16 0 ${fuera ? '' : 't16 0 t16 0'}`} />
        ))}
      </g>
    </svg>
  )
}

export default function GuiaVentanal() {
  return (
    <article>
      <DatosEstructurados datos={datosGuia(G, { videos: [reel], fuentes })} />
      <CabeceraGuia guia={G} />

      <div className={`container-site ${s.cuerpo}`}>
        <RespuestaCorta>
          <p>
            Para un ventanal con sol de la tarde en el que usted quiere seguir viendo hacia afuera, recomendamos una{' '}
            <strong>persiana enrollable en tela screen solar</strong>: una malla que frena el resplandor y buena parte del sol, y deja ver el paisaje con la persiana abajo.
            Si de noche necesita privacidad, el screen se acompaña con un blackout en la misma ventana (<strong>sistema dúo</strong>).
            Y si el ventanal tiene balcón o alero donde anclar, la <strong>persiana exterior con guaya</strong> detiene el sol antes de que toque el vidrio.
          </p>
        </RespuestaCorta>

        <Figura
          src="/guias/ventanal-screen-sala.jpg" ancho={1448} alto={1086}
          alt="Ventanal de sala con persianas enrollables en tela screen solar: con las persianas abajo se ven las montañas"
          pie="Screen solar en un ventanal de sala: con la persiana abajo se sigue viendo el paisaje. Trabajo nuestro; a la foto se le mejoró la luz y la nitidez."
        />

        <Indice items={indice} />

        <h2 id="preguntas-clave">Tres preguntas que cambian la respuesta</h2>
        <p>Antes de hablar de telas, en la visita miramos tres cosas:</p>
        <ol className={s.pasos}>
          <li><strong>A qué hora y de qué lado entra el sol.</strong> El sol de la tarde llega bajo y de frente por las ventanas que miran al occidente. Ahí el problema es calor y resplandor al mismo tiempo.</li>
          <li><strong>Qué quiere conservar.</strong> La vista, la claridad, la privacidad de noche y la oscuridad para dormir no se resuelven con la misma tela.</li>
          <li><strong>Si se puede instalar por fuera.</strong> Un balcón, una terraza cubierta o un alero permiten poner la tela antes del vidrio, que es donde más rinde.</li>
        </ol>

        <h2 id="opciones">Las opciones y qué resuelve cada una</h2>
        <table className={s.tabla}>
          <thead>
            <tr><th>Opción</th><th>Vista hacia afuera</th><th>Sol y calor</th><th>Privacidad de noche</th><th>Cuándo la recomendamos</th></tr>
          </thead>
          <tbody>
            {opciones.map((o) => (
              <tr key={o.nombre}>
                <th scope="row"><Link href={o.href}>{o.nombre}</Link></th>
                <td data-rotulo="¿Deja ver hacia afuera?">{o.vista}</td>
                <td data-rotulo="Sol y calor">{o.sol}</td>
                <td data-rotulo="Privacidad de noche">{o.noche}</td>
                <td data-rotulo="Cuándo la recomendamos">{o.cuando}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          El <strong>blackout</strong> solo, sin screen, es para oscurecer y dar privacidad: alcobas y salas de cine. El <strong>dúo</strong> le permite usar el screen de día y bajar el blackout cuando necesita oscuridad.
          Si el blackout va a recibir sol directo, el fabricante de la tela pide acompañarlo con una película solar; eso lo revisamos según la referencia.
        </p>

        <h2 id="apertura">Cómo influye la apertura de la tela</h2>
        <p>
          La apertura es el porcentaje de huecos que deja el tejido. En las telas screen que manejamos va del 1 % al 14 %, y sale de la referencia exacta de la tela, no del nombre «screen».
        </p>
        <ul>
          <li><strong>Más cerrada (1 % a 3 %):</strong> corta más el resplandor y da más privacidad de día. A cambio, se ve menos hacia afuera.</li>
          <li><strong>Más abierta (5 % a 10 %):</strong> deja ver mejor el paisaje y entra más claridad. A cambio, pasa más resplandor.</li>
        </ul>
        <p>
          Una prueba con 32 personas en una oficina encontró ese mismo intercambio: las telas de menos de 3 % protegían bien del deslumbramiento, pero la vista no convencía; una tela oscura de más de 6 % daba mejor vista y menos protección.
        </p>
        <p>
          <strong>El color también cuenta.</strong> Con la misma apertura, una tela oscura deja ver mejor hacia afuera que una clara, porque absorbe la luz en lugar de reflejarla. Así lo explica el fabricante de las telas.
        </p>
        <div className={s.nota}>
          <p>
            <strong>Apertura no es lo mismo que calor.</strong> Que una tela tenga 5 % de apertura no significa que detenga el 95 % del calor. En una medición de laboratorio, una tela screen clara de 5 % dejó pasar el 16 % de la energía del sol y devolvió el 75 %; una tela sin ningún hueco dejó pasar el 24 %.
            Por eso la tela se escoge por su ficha técnica, no por lo tupida que se vea.
          </p>
        </div>

        <h2 id="privacidad">Privacidad: de día y de noche</h2>
        <p>
          <strong>De día</strong> suele verse menos hacia adentro, porque afuera hay más luz que adentro. Cuánto menos depende de tres cosas:
        </p>
        <ul>
          <li><strong>La luz de cada lado.</strong> Entre más luz haya afuera y menos adentro, menos se ve hacia adentro. En un día oscuro, o con las luces encendidas adentro, la diferencia se reduce.</li>
          <li><strong>Qué tan cerrado es el tejido.</strong> Una tela de 1 % a 3 % de apertura da más privacidad; una de 5 % a 10 % deja ver más en los dos sentidos.</li>
          <li><strong>Qué tan cerca está quien mira.</strong> Si su ventana da a un pasillo o a un vecino cercano, conviene comprobar la privacidad desde ese punto, con la muestra de la tela puesta en la ventana.</li>
        </ul>
        <p>
          <strong>De noche</strong>, con la luz encendida, la relación se invierte y desde afuera sí se ve hacia adentro. Se lo decimos antes de vender, no después de instalar.
        </p>
        <div className={s.duo}>
          <figure className={s.panel}>
            <DiaNoche />
            <figcaption><b>De día, con más luz afuera</b>Desde adentro se ve el paisaje. Desde afuera se ve menos hacia adentro.</figcaption>
          </figure>
          <figure className={s.panel}>
            <DiaNoche noche />
            <figcaption><b>De noche, con la luz encendida</b>Desde afuera se ve hacia adentro.</figcaption>
          </figure>
        </div>
        <p>
          Si su ventanal da a un vecino, a una zona común o a la calle, la solución es el <strong>dúo</strong>: dos persianas enrollables independientes en la misma ventana, un screen para el día y un blackout para la noche, cada una con su mando.
        </p>

        <h2 id="exterior">Por dentro o por fuera del vidrio</h2>
        <p>
          Una tela screen rinde distinto según el lado del vidrio en el que se instale. Por dentro, el sol ya calentó el vidrio cuando llega a la tela, y parte de ese calor queda en el cuarto. Por fuera, la tela lo frena antes.
        </p>
        <div className={s.duo}>
          <figure className={s.panel}>
            <DentroFuera />
            <figcaption><b>Tela por dentro</b>El sol calienta el vidrio antes de llegar a la tela.</figcaption>
          </figure>
          <figure className={s.panel}>
            <DentroFuera fuera />
            <figcaption><b>Tela por fuera</b>El sol se frena antes de tocar el vidrio.</figcaption>
          </figure>
        </div>
        <p>
          Un estudio hecho en clima cálido y seco encontró que la protección solar interior redujo la necesidad de enfriamiento en un 25 %, y la exterior móvil en más del 60 %.
          Es otro clima y otra construcción, así que no son las cifras de su casa. Lo que sí se mantiene es el orden: lo que se detiene afuera no hay que sacarlo después con ventilador o aire acondicionado.
        </p>
        <p>
          La <strong>persiana exterior con guaya</strong> es un enrollable de tela screen guiado por un cable de acero a cada lado, que mantiene la tela en su sitio. En nuestras instalaciones, la manual va hasta 4 m de alto y 4,20 m de ancho; por encima de esas medidas va motorizada.
          En cada caso confirmamos dimensiones, accionamiento, exposición al viento y anclajes antes de vender; en fachadas altas o muy abiertas se especifican soportes reforzados.
        </p>
        <VideoDeGuia video={reel} pie="Screen exterior con guaya en un balcón (19 segundos, sin voz)." />

        <h2 id="casos">Qué recomendamos según el caso</h2>
        <div className={s.casos}>
          {casos.map((c) => (
            <div key={c.caso} className={s.caso}>
              <em>Si su caso es</em>
              <b>{c.caso}</b>
              <span>{c.va}</span>
            </div>
          ))}
        </div>

        <h2 id="clima">Lo que cambia en clima cálido</h2>
        <p>En Girardot, Ricaurte, Flandes y Melgar el sol pega fuerte casi todo el año, y eso cambia qué tela conviene:</p>
        <ul>
          <li><strong>Para ventanas con sol directo recomendamos telas screen.</strong> Las telas de poliéster las recomendamos en espacios interiores protegidos del sol directo y prolongado, para reducir el riesgo de que el material se deteriore antes de tiempo.</li>
          <li><strong>En Sheer Elegance,</strong> para una sala en este clima preferimos las referencias Sheer Screen.</li>
          <li><strong>No abra la ventana con la persiana abajo.</strong> El viento pega directo contra la tela. Para ventilar, primero se sube la persiana y después se abre la ventana.</li>
        </ul>

        <h2 id="frecuentes">Preguntas frecuentes</h2>
        <Preguntas items={faq} />

        <CierreGuia
          guia={G}
          titulo="Lo vemos en su ventanal"
          texto="Envíenos una foto del ventanal y cuéntenos a qué hora le pega el sol. Con eso le decimos qué opción le conviene y agendamos la visita para medir."
          mensaje="Hola, leí la guía del ventanal con sol de la tarde. Le envío una foto de mi ventana. Estoy en: "
          boton="Enviar foto por WhatsApp"
          sistema="Enrollables"
          formulario="Pedir visita sin costo"
          nota="La visita para medir y la cotización no tienen costo."
        />

        <FuentesGuia items={fuentes} />
        <Siguientes guia={G} />
      </div>
    </article>
  )
}
