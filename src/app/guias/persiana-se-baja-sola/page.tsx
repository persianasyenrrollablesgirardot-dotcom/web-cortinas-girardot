import Link from 'next/link'
import { buscarGuia, datosGuia, metaGuia, type Fuente, type PreguntaFrecuente, type VideoGuia } from '@/lib/guias'
import { CabeceraGuia, CierreGuia, DatosEstructurados, FuentesGuia, Indice, Preguntas, RespuestaCorta, Siguientes, VideoDeGuia, estilosGuia as s } from '@/components/guia/Guia'

const G = buscarGuia('persiana-se-baja-sola')
export const metadata = metaGuia(G)

const indice = [
  { id: 'como-se-sostiene', titulo: 'Cómo se sostiene una persiana de cadena' },
  { id: 'causas', titulo: 'Por qué empieza a bajarse sola' },
  { id: 'riesgo', titulo: 'Qué puede pasar si la sigue usando' },
  { id: 'que-hacer', titulo: 'Qué hacer mientras la revisamos' },
  { id: 'revision', titulo: 'Qué revisamos y qué se cambia' },
  { id: 'cuidado', titulo: 'Cómo evitar que vuelva a pasar' },
  { id: 'frecuentes', titulo: 'Preguntas frecuentes' },
]

// Cargas máximas que publica el fabricante del mando en su guía de la serie R.
const cargas = [
  { mando: 'R8', tubo: '32 mm (1¼″)', carga: '3,3 kg' },
  { mando: 'R8', tubo: '38 mm (1½″)', carga: '2,7 kg' },
  { mando: 'R16', tubo: '38 mm (1½″)', carga: '7,3 kg' },
  { mando: 'R16', tubo: '50 mm (2″), con adaptador', carga: '5,5 kg' },
  { mando: 'R24', tubo: '50 mm (2″), con adaptador', carga: '8,2 kg' },
]

const videoSostiene: VideoGuia = {
  nombre: 'Por qué la persiana se queda donde usted la deja: el mando R16 por dentro',
  descripcion: 'Animación del mando R16 de una persiana enrollable: cómo los resortes del freno sostienen el peso de la tela y cómo cambia la carga máxima según el diámetro del tubo.',
  archivo: '/guias/r16-como-se-sostiene.mp4',
  poster: '/guias/r16-como-se-sostiene.jpg',
  duracion: 'PT45S',
  transcripcion:
    'Sueltas la cadena. ¿Por qué la persiana se queda justo ahí? La respuesta está dentro del R16. Al tirar de la cadena, las esferas hacen girar la polea. Ese giro abre ligeramente los resortes y permite que el tubo enrolle la tela. Ahora suelta. El peso de la persiana intenta girar el tubo en sentido contrario. Los resortes se aprietan alrededor del eje y frenan el movimiento. ¿Y si cambiamos el tubo? Con 38 milímetros, RollEase indica hasta 7,3 kilos. Con 50 milímetros y adaptador, baja a 5,5 kilos. Por eso, en Persianas y Enrollables Girardot, elegimos el mecanismo según el diámetro del tubo y el peso de tu persiana.',
}

const videoDesprende: VideoGuia = {
  nombre: 'Por qué se cayó la tela de la persiana y por qué no basta con pegarla',
  descripcion: 'Animación de lo que puede pasar cuando una persiana enrollable baja sola: falla del freno, fractura del tope de la cadena, última vuelta de tela y desprendimiento de la unión adhesiva.',
  archivo: '/guias/r16-por-que-se-desprende.mp4',
  poster: '/guias/r16-por-que-se-desprende.jpg',
  duracion: 'PT1M2S',
  transcripcion:
    'La tela está en el piso y el tubo sigue arriba. ¿Basta con volver a pegarla? Hay una pista clave. Antes de desprenderse, la persiana bajaba sola al soltar la cadena. En el R16, los resortes del freno mantienen la persiana en posición. Si el freno pierde capacidad de retención, el peso de la tela y del perfil inferior puede hacer girar el tubo. El tope de la cadena limita el recorrido de bajada. En un descenso brusco, el impacto puede fracturar ese tope. Si el tubo sigue girando, se desenrolla hasta la última vuelta de tela. La cinta de doble cara queda expuesta y la unión adhesiva soporta directamente la carga. Con el calor de Girardot, algunos adhesivos pueden perder resistencia. Si la unión cede, la tela se desprende y cae. Si tu persiana baja sola, deja de usarla y solicita una revisión. En Persianas y Enrollables Girardot verificamos el freno, el tope y la fijación al tubo. Si solo pegamos la tela, la falla puede repetirse.',
}

const faq: PreguntaFrecuente[] = [
  { p: '¿Por qué mi persiana enrollable no se sostiene y se baja sola?', r: 'Porque el freno de resortes que va dentro del mando de cadena dejó de retener el peso de la tela: por desgaste, por uso brusco de la cadena o porque la persiana pesa más de lo que ese mando sostiene.' },
  { p: '¿Puedo seguir usándola mientras tanto?', r: 'No conviene. Si la persiana baja de golpe puede romper el tope de la cadena y desenrollarse hasta desprender la tela del tubo. Déjela quieta y pida una revisión.' },
  { p: 'Se cayó la tela de la persiana: ¿basta con volver a pegarla?', r: 'No. Si antes de caerse la persiana bajaba sola, el origen está en el freno y en el tope de la cadena. Si solo se pega la tela, la falla puede repetirse.' },
  { p: '¿Hay que cambiar toda la persiana?', r: 'No necesariamente. El mando, la cadena y los topes son repuestos que se cambian por separado. La tela y el tubo se conservan si están en buen estado.' },
  { p: '¿En qué municipios hacen la revisión?', r: 'En Girardot, Ricaurte, Flandes y Melgar. Envíenos por WhatsApp un video corto de la persiana bajando y una foto del mando, y le decimos qué revisar.' },
]

const fuentes: Fuente[] = [
  { texto: 'Videos técnicos de Persianas y Enrollables Girardot sobre el mando R16 (diciembre de 2026).' },
  { texto: 'Ficha técnica de enrollables del fabricante de la persiana: la cadena se acciona con velocidad y fuerza moderadas, porque el uso brusco puede dañar el freno o desprender la persiana.' },
  { texto: 'Guía de referencia de la serie R del fabricante del mando: carga máxima por serie y por diámetro de tubo. Son cargas máximas, no cargas cómodas de uso.' },
  { texto: 'Patente US 5,375,643 (1994), «Spring clutch assembly with reduced radial bearing forces»: describe el embrague de resortes que sostiene el peso colgante de una persiana enrollable.', href: 'https://patents.google.com/patent/US5375643A/en' },
]

export default function GuiaBajaSola() {
  return (
    <article>
      <DatosEstructurados datos={datosGuia(G, { videos: [videoSostiene, videoDesprende], fuentes })} />
      <CabeceraGuia guia={G} />

      <div className={`container-site ${s.cuerpo}`}>
        <RespuestaCorta>
          <p>
            Una persiana enrollable de cadena se queda donde usted la deja gracias a un <strong>freno de resortes</strong> que va dentro del mando, la pieza por donde pasa la cadena.
            Si la persiana baja sola al soltar la cadena, ese freno dejó de retener el peso de la tela.{' '}
            <strong>Deje de usarla y pida una revisión:</strong> si sigue bajando sin control, el tope de la cadena puede romperse y la tela puede terminar desprendiéndose del tubo.
          </p>
        </RespuestaCorta>

        <Indice items={indice} />

        <h2 id="como-se-sostiene">Cómo se sostiene una persiana de cadena</h2>
        <p>El mando es la pieza del extremo del tubo por donde pasa la cadena. Adentro tiene unos resortes que abrazan un eje fijo:</p>
        <ul>
          <li><strong>Cuando usted hala la cadena,</strong> las esferas hacen girar la polea. Ese giro afloja un poco los resortes y deja que el tubo enrolle o desenrolle la tela.</li>
          <li><strong>Cuando suelta,</strong> el peso de la tela trata de girar el tubo al revés. Los resortes se aprietan sobre el eje y frenan el movimiento. Por eso la persiana se queda quieta a la altura que usted escoja.</li>
        </ul>
        <VideoDeGuia video={videoSostiene} pie="El mando R16 por dentro: cómo el freno de resortes sostiene la persiana (45 segundos)." />
        <p>Cada mando sostiene hasta cierto peso, y ese peso baja cuando el tubo es más grueso:</p>
        <table className={s.tablita}>
          <thead>
            <tr><th>Mando</th><th>Tubo</th><th>Sostiene hasta</th></tr>
          </thead>
          <tbody>
            {cargas.map((c) => (
              <tr key={c.mando + c.tubo}>
                <th scope="row">{c.mando}</th>
                <td>{c.tubo}</td>
                <td>{c.carga}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Son las cargas máximas que publica el fabricante del mando; cerca del límite, la cadena ya se siente pesada.
          Por eso el mando se escoge según el diámetro del tubo y el peso de la persiana: ancho, alto y tipo de tela.
        </p>

        <h2 id="causas">Por qué empieza a bajarse sola</h2>
        <p>No todas las persianas que se bajan solas tienen el mismo daño. Estas son las causas que revisamos:</p>
        <ul>
          <li><strong>El freno perdió agarre.</strong> Pasa con el uso y, sobre todo, cuando la cadena se hala de un jalón o en diagonal: el fabricante de la persiana advierte que el uso brusco puede dañar el freno.</li>
          <li><strong>La persiana pesa más de lo que el mando sostiene.</strong> Una persiana ancha o alta, o en una tela pesada, necesita un mando de mayor capacidad.</li>
          <li><strong>Si su persiana es motorizada, la causa es otra:</strong> la programación de los límites o el motor. Ahí no aplica lo del freno de cadena.</li>
        </ul>
        <p>Por eso, antes de dar un diagnóstico, le pedimos un video corto de la persiana bajando.</p>

        <h2 id="riesgo">Qué puede pasar si la sigue usando</h2>
        <div className={s.aviso}>
          <p><strong>Una persiana que baja sola es una señal de alerta, no una simple molestia.</strong></p>
        </div>
        <p>
          El tope de la cadena limita hasta dónde baja la persiana. Si la persiana cae de golpe, el impacto puede partir ese tope. Sin tope, el tubo sigue girando hasta la última vuelta de tela.
          Ahí queda a la vista la cinta de doble cara que une la tela al tubo, y esa unión pasa a cargar todo el peso de la tela y del perfil inferior.
          Con el calor de esta zona, algunos adhesivos pueden perder resistencia. Si la unión cede, la tela se desprende y cae.
        </p>
        <VideoDeGuia video={videoDesprende} pie="De la persiana que baja sola a la tela en el piso (1 minuto)." />
        <p>Por eso volver a pegar la tela no basta. Si no se corrigen el freno y el tope, la falla puede repetirse.</p>

        <h2 id="que-hacer">Qué hacer mientras la revisamos</h2>
        <ol className={s.pasos}>
          <li><strong>Deje de usarla.</strong> No la suba ni la baje hasta que se revise.</li>
          <li><strong>No fuerce la cadena.</strong> Si ofrece resistencia, no insista.</li>
          <li><strong>No pegue la tela ni desarme el mando.</strong> Si la causa sigue ahí, el arreglo no dura.</li>
          <li><strong>Grabe un video de 10 segundos</strong> donde se vea la persiana bajando sola, y tome una foto del mando: el extremo por donde pasa la cadena.</li>
          <li><strong>Envíenos el video y la foto por WhatsApp,</strong> con el ancho y el alto aproximados de la persiana y el municipio donde está.</li>
        </ol>

        <h2 id="revision">Qué revisamos y qué se cambia</h2>
        <p>En la revisión miramos tres cosas: <strong>el freno del mando, el tope de la cadena y la fijación de la tela al tubo.</strong></p>
        <p>
          El mando, la cadena y los topes son repuestos que se cambian por separado. La tela y el tubo se conservan si están en buen estado.
          El mando nuevo debe ser de la misma serie y para el mismo diámetro de tubo; si no sabe cuál tiene, nos basta la foto.
        </p>
        <p>
          En el <Link href="/productos/accesorios-pel">catálogo de repuestos de persianas</Link> están los mandos R8, R16 y R24 con su foto y el tubo al que corresponden. Los repuestos se suministran con instalación incluida.
        </p>

        <h2 id="cuidado">Cómo evitar que vuelva a pasar</h2>
        <ul>
          <li><strong>Hale la cadena en vertical y con fuerza moderada.</strong> Nunca de un jalón ni en diagonal.</li>
          <li><strong>Si la cadena se pone dura, no la fuerce.</strong> Puede haber un tope corrido o algo trabando el tubo.</li>
          <li><strong>No abra la ventana con la persiana abajo.</strong> El viento pega directo contra la tela. Para ventilar, primero suba la persiana.</li>
          <li><strong>Si cambia la tela por una más pesada,</strong> o pasa a un tubo más grueso, pida que le revisen si el mando alcanza.</li>
        </ul>

        <h2 id="frecuentes">Preguntas frecuentes</h2>
        <Preguntas items={faq} />

        <CierreGuia
          guia={G}
          titulo="Revisamos su persiana"
          texto="Envíenos un video corto de la persiana bajando y una foto del mando. Le decimos qué puede estar pasando y agendamos la revisión."
          mensaje="Hola, leí la guía de la persiana que se baja sola. Le envío un video de mi persiana. Mide aproximadamente (ancho x alto): . Estoy en: "
          boton="Enviar video por WhatsApp"
          sistema="Reparación o mantenimiento"
          formulario="Pedir revisión"
        />

        <FuentesGuia items={fuentes} />
        <Siguientes guia={G} />
      </div>
    </article>
  )
}
