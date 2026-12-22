import Link from 'next/link'
import { buscarGuia, datosGuia, metaGuia, type Fuente, type PreguntaFrecuente, type VideoGuia } from '@/lib/guias'
import { CabeceraGuia, CierreGuia, DatosEstructurados, FuentesGuia, Indice, Preguntas, RespuestaCorta, Siguientes, VideoDeGuia, estilosGuia as s } from '@/components/guia/Guia'

const G = buscarGuia('blackout-hilo-de-luz')
export const metadata = metaGuia(G)

const indice = [
  { id: 'ubique', titulo: 'Primero, ubique la luz: borde, costura o paño' },
  { id: 'cenefa-y-tapaluz', titulo: 'Qué cambia con cenefa y con tapaluz' },
  { id: 'cambio', titulo: 'Si antes cerraba bien y ahora entra luz' },
  { id: 'luz-y-calor', titulo: 'La luz que despierta y el calor junto al vidrio' },
  { id: 'que-hacer', titulo: 'Qué hacer' },
  { id: 'frecuentes', titulo: 'Preguntas frecuentes' },
]

const lugares = [
  {
    n: '1', nombre: 'Por el borde', ve: 'Una raya de luz junto al muro: a los lados o arriba.',
    es: 'Es normal en cualquier persiana enrollable. La tela es un poco más angosta que el conjunto, porque el mando y el soporte ocupan los extremos, y por esa franja entra luz.',
    hace: 'Se reduce con cenefa arriba, con tapaluz a los costados o montando la persiana de modo que cubra más muro.',
  },
  {
    n: '2', nombre: 'Por la costura', ve: 'Puntos pequeños de luz abajo, donde va el perfil.',
    es: 'En los blackout decorativos con recubrimiento en tela, la costura puede dejar pasar pequeños puntos de luz: en ese tipo de tela no se puede termosellar. El fabricante lo declara comportamiento normal. En persianas muy anchas, de más de 3,90 m con perfil estándar, el perfil inferior también va cosido.',
    hace: 'Si la oscuridad total es lo que más le importa, dígalo antes de escoger la tela.',
  },
  {
    n: '3', nombre: 'Por el paño', ve: 'Claridad o puntos de luz a través de la tela, lejos de los bordes.',
    es: 'Un blackout en buen estado no deja pasar luz por la tela. Si la ve, la tela puede estar deteriorada o no ser blackout.',
    hace: 'Esto sí se revisa. Envíenos la foto.',
  },
]

const video: VideoGuia = {
  nombre: 'Blackout enrollable con cenefa y sin cenefa',
  descripcion: 'Jhon Cubides muestra por dentro un blackout enrollable: cómo recoge la tela el tubo, qué sostiene la persiana y qué cambia entre el acabado con cenefa y sin cenefa.',
  archivo: '/guias/blackout-con-y-sin-cenefa.mp4',
  poster: '/guias/blackout-con-y-sin-cenefa.jpg',
  duracion: 'PT1M16S',
  transcripcion:
    'Son las dos de la tarde. Ya tienes las crispetas y la película lista, pero en la pantalla se refleja toda la piscina. ¿Qué hacemos con esa luz? En Persianas y Enrollables Girardot te mostramos cómo cambia esta sala al bajar un blackout enrollable. Cuando tiras de la cadena, la polea hace girar el tubo. El embrague sostiene la persiana donde la dejes. Y aquí abajo, el contrapeso mantiene la tela extendida. Ahora mira la parte de arriba. Sin cenefa, ves el rollo de tela y el mecanismo. Suele ser la alternativa más económica. Con cenefa, una cubierta los oculta y le da un acabado más uniforme a la ventana. ¿Cuál de las dos oscurece más? Las dos llevan la misma tela. Si te preocupa esa línea de luz que ves al lado, revisemos cuánto espacio hay para cubrir los bordes. ¿Te gustaría comparar las dos en tu casa? Mándame una foto donde se vea también la pared alrededor de la ventana y te cotizo ambas opciones.',
}

const faq: PreguntaFrecuente[] = [
  { p: 'Pedí blackout y veo una raya de luz al lado, ¿eso es normal?', r: 'Sí, si la raya está junto al muro. La tela blackout no deja pasar la luz; lo que se ve entra por la franja entre la tela y la pared. Pasa en cualquier persiana enrollable y se puede reducir.' },
  { p: '¿Cómo sé si la luz pasa por la tela o por el espacio junto al muro?', r: 'Baje la persiana del todo, de día y con la luz del cuarto apagada. Una raya a los lados o arriba es el borde. Puntos abajo, en el perfil, son la costura. Claridad a través de la tela, lejos de los bordes, es el paño, y eso se revisa.' },
  { p: '¿Una cenefa me quita esa raya de luz?', r: 'La cenefa tapa la luz que entra por arriba. La de los costados la tapa el tapaluz. La tela es la misma con cenefa y sin cenefa.' },
  { p: 'Antes cerraba mejor y ahora entra luz por un lado, ¿se movió algo?', r: 'Si antes cerraba bien, algo cambió: puede haber un desnivel o la tela estar enrollando hacia un lado. No lo corrija halando la tela; pida una revisión del montaje.' },
  { p: '¿Pueden revisar la que tengo o tengo que cambiar toda la persiana?', r: 'La revisamos. Cenefa y tapaluz se pueden evaluar sobre una persiana existente según el espacio y el montaje; cambiar toda la persiana no es el punto de partida.' },
]

const fuentes: Fuente[] = [
  { texto: 'Ficha técnica de enrollables del fabricante de la persiana: comportamiento normal del producto, incluidas las costuras de los blackout decorativos.' },
  { texto: 'Política de garantía del fabricante: los puntos de luz de las costuras del blackout decorativo no son defecto.' },
  { texto: 'Reglas de instalación de Persianas y Enrollables Girardot sobre cenefa y tapaluz.' },
  { texto: 'Patente EP 3382138 B1, «Perimeter light blockout system»: la entrada de luz por el perímetro de una persiana enrollable es un problema reconocido en la industria.', href: 'https://patents.google.com/patent/EP3382138B1/en' },
  { texto: 'Video técnico de Persianas y Enrollables Girardot sobre el blackout enrollable con cenefa y sin cenefa.' },
]

// Dónde puede aparecer la luz. Los números se explican debajo, en letra legible.
function TresLugares() {
  const marca = (x: number, y: number, n: string) => (
    <g key={n}>
      <circle cx={x} cy={y} r="13" fill="#B8912A" stroke="#fff" strokeWidth="2" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">{n}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 380 250" role="img" aria-label="Los tres lugares por donde puede verse luz en un blackout: el borde, la costura y el paño">
      <rect width="380" height="250" fill="#E9E2D5" />
      {/* el vano, con la luz de afuera */}
      <rect x="70" y="28" width="240" height="186" fill="#FFE08A" />
      <rect x="70" y="28" width="240" height="186" fill="none" stroke="#8C8577" strokeWidth="3" />
      {/* el rollo y la tela blackout */}
      <rect x="76" y="28" width="228" height="12" fill="#8C8577" />
      <rect x="86" y="40" width="208" height="160" fill="#23262F" />
      {/* claridad a través del paño */}
      <ellipse cx="205" cy="104" rx="30" ry="20" fill="#FFE08A" opacity="0.28" />
      {/* perfil inferior y costura */}
      <rect x="86" y="194" width="208" height="8" fill="#5E574C" />
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={100 + i * 15} cy="189" r="1.8" fill="#FFE08A" />)}
      {marca(54, 110, '1')}
      {marca(326, 110, '1')}
      {marca(190, 172, '2')}
      {marca(205, 104, '3')}
    </svg>
  )
}

export default function GuiaBlackout() {
  return (
    <article>
      <DatosEstructurados datos={datosGuia(G, { videos: [video], fuentes })} />
      <CabeceraGuia guia={G} />

      <div className={`container-site ${s.cuerpo}`}>
        <RespuestaCorta>
          <p>
            La tela blackout no deja pasar la luz. Si lo que usted ve es una raya junto al muro, la luz entra <strong>por el borde</strong>: la franja entre la tela y la pared. Pasa en cualquier persiana enrollable y se reduce con cenefa, tapaluz o un montaje que cubra más.
            Si ve puntos de luz <strong>en la costura</strong> de abajo, depende del tipo de tela y suele ser normal. Si ve claridad <strong>a través del paño</strong>, hay que revisarla.
          </p>
        </RespuestaCorta>

        <Indice items={indice} />

        <h2 id="ubique">Primero, ubique la luz: borde, costura o paño</h2>
        <p>Baje la persiana del todo, de día y con la luz del cuarto apagada. Mire dónde aparece la luz, sin desmontar nada.</p>
        <figure className={s.figura}>
          <TresLugares />
          <figcaption>1: el borde, a los lados y arriba. 2: la costura, abajo. 3: el paño, la tela misma.</figcaption>
        </figure>
        <div className={s.casos} style={{ gridTemplateColumns: '1fr' }}>
          {lugares.map((l) => (
            <div key={l.n} className={s.caso}>
              <em>{l.n} · {l.nombre}</em>
              <b>{l.ve}</b>
              <span>{l.es} <strong>Qué se hace:</strong> {l.hace}</span>
            </div>
          ))}
        </div>

        <h2 id="cenefa-y-tapaluz">Qué cambia con cenefa y con tapaluz</h2>
        <ul>
          <li><strong>La cenefa</strong> cubre el rollo y tapa la luz que entra por arriba. La tela es la misma con cenefa y sin cenefa.</li>
          <li><strong>El tapaluz</strong> es un perfil que va a los costados de la persiana, y abajo si se pide, y tapa la luz lateral. Lo instalamos con felpa por dentro para que la tela no se marque.</li>
          <li><strong>Van juntos.</strong> Una persiana con tapaluz lleva cenefa: el tapaluz tapa los costados y la cenefa tapa arriba. Si su ventana ya tiene un cajón que bloquea la luz de arriba, la cenefa puede no hacer falta.</li>
          <li><strong>Dónde no se usa.</strong> En puertas balcón el tapaluz generalmente no se instala, porque los perfiles estorban el paso; se decide en cada caso.</li>
        </ul>
        <div className={s.nota}>
          <p>Cenefa y tapaluz reducen la luz del borde. No prometemos oscuridad total: cuánto se reduce depende de la ventana y del montaje.</p>
        </div>
        <VideoDeGuia video={video} ancho pie="Blackout enrollable por dentro, con cenefa y sin cenefa (1 minuto y 16 segundos)." />

        <h2 id="cambio">Si antes cerraba bien y ahora entra luz</h2>
        <p>
          Si la raya apareció con el tiempo, o ahora entra más luz por un lado que por el otro, algo cambió: puede haber un desnivel o la tela estar enrollando hacia un lado.
          No lo corrija halando la tela. Pida una revisión del montaje.
        </p>

        <h2 id="luz-y-calor">La luz que despierta y el calor junto al vidrio</h2>
        <p>
          Son dos problemas distintos. La raya de luz molesta para dormir o para ver televisión, y se trata en el borde. El calor que se siente junto al vidrio es otro tema: el blackout es para oscurecer y dar privacidad.
          Si la ventana recibe sol directo, el fabricante de la tela pide acompañar el blackout con una película solar; lo revisamos según la referencia. Para el calor, lea la guía del <Link href="/guias/ventanal-calor-sin-perder-la-vista">ventanal con sol de la tarde</Link>.
        </p>

        <h2 id="que-hacer">Qué hacer</h2>
        <ol className={s.pasos}>
          <li><strong>Baje la persiana del todo,</strong> de día y con la luz del cuarto apagada.</li>
          <li><strong>Ubique la luz:</strong> borde, costura o paño.</li>
          <li><strong>Tome una foto de la ventana completa</strong> con la persiana abajo, donde se vea también el muro alrededor.</li>
          <li><strong>Envíenosla por WhatsApp</strong> y cuéntenos dónde ve la luz y en qué municipio está.</li>
        </ol>

        <h2 id="frecuentes">Preguntas frecuentes</h2>
        <Preguntas items={faq} />

        <CierreGuia
          guia={G}
          titulo="Revisamos por dónde entra la luz"
          texto="Envíenos una foto de la ventana completa con la persiana abajo. Le decimos si es el borde, la costura o el paño, y qué se puede hacer en su ventana."
          mensaje="Hola, leí la guía del blackout. Quiero revisar por dónde entra la luz. Le envío una foto de la ventana completa con la persiana abajo. Estoy en: "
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
