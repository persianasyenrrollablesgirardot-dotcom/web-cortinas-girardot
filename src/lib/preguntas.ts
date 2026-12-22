/**
 * PREGUNTAS Y RESPUESTAS — el índice de las guías.
 *
 * Cada entrada es una pregunta como la hace el cliente, la respuesta en pocas frases, qué
 * hacer y en qué se apoya. Se navega de dos maneras: por lo que le pasa (tema) o por producto.
 *
 * La respuesta vive en UN solo sitio: la página de su tema. El centro de guías y las páginas
 * de producto solo enlazan a ella, para no repetir el mismo texto en varias direcciones.
 *
 * Regla: aquí no entra una respuesta que no esté respaldada. El código entre paréntesis al
 * final de cada comentario es el hecho de la biblioteca técnica que la sostiene.
 *
 * Este archivo lo leen solo páginas del servidor. Al navegador se le pasa la lista corta
 * (pregunta, tema, productos y enlace), no este archivo.
 */

export type Tema = {
  slug: string
  /** El problema, dicho por el cliente. */
  titulo: string
  corto: string
  /** Título para la pestaña y para Google. */
  google: string
  intro: string
}

export const temas: Tema[] = [
  { slug: 'calor-y-resplandor', titulo: 'Entra mucho sol y calor', corto: 'Sol y calor', google: 'Sol y calor en la ventana: qué persiana poner en clima cálido', intro: 'El sol de la tarde calienta el cuarto y encandila. Aquí está qué poner en cada ventana, qué significa la apertura de una tela y cuándo conviene instalar por fuera.' },
  { slug: 'privacidad', titulo: 'No quiero que me vean', corto: 'Privacidad', google: 'Privacidad con persianas: qué se ve de día y de noche', intro: 'Qué tanto se ve hacia adentro depende de la tela, de la luz y de la hora. Aquí está qué esperar de día y de noche, y cuándo hace falta una segunda persiana.' },
  { slug: 'oscuridad', titulo: 'Necesito oscurecer el cuarto', corto: 'Oscuridad', google: 'Blackout y oscuridad: por dónde entra la luz y qué hacer', intro: 'Para dormir o ver televisión. Aquí está por dónde entra la luz en un blackout, qué es normal y qué se puede corregir.' },
  { slug: 'fallas', titulo: 'Mi persiana tiene una falla', corto: 'Fallas y reparación', google: 'Fallas de persianas: se baja sola, se cayó la tela, cadena dura', intro: 'Se baja sola, se cayó la tela, la cadena está dura. Aquí está qué hacer mientras la revisamos y qué se puede conservar.' },
  { slug: 'cuidado', titulo: 'Cómo cuidarla y limpiarla', corto: 'Cuidado', google: 'Cuidado y limpieza de persianas en clima cálido', intro: 'Lo que alarga la vida de una persiana en clima cálido: cómo usar la cadena, cómo limpiarla y cada cuánto hacerle mantenimiento.' },
  { slug: 'antes-de-comprar', titulo: 'Antes de comprar', corto: 'Antes de comprar', google: 'Antes de comprar persianas: medidas, tiempos, instalación y garantía', intro: 'Dónde atendemos, quién mide, cuánto se demora, qué incluye la instalación y qué garantía tiene.' },
]

export const productosGuia = [
  { slug: 'screen', nombre: 'Screen solar', href: '/productos/enrollables' },
  { slug: 'blackout', nombre: 'Blackout', href: '/productos/enrollables' },
  { slug: 'duo', nombre: 'Dúo', href: '/productos/enrollables' },
  { slug: 'sheer', nombre: 'Sheer Elegance', href: '/productos/sheer-elegance' },
  { slug: 'exterior', nombre: 'Exterior con guaya', href: '/exteriores' },
  { slug: 'peliculas', nombre: 'Películas solares', href: '/productos/peliculas' },
  { slug: 'motorizacion', nombre: 'Motorización', href: '/productos/motorizacion' },
  { slug: 'repuestos', nombre: 'Repuestos', href: '/productos/accesorios-pel' },
] as const

export type ProductoGuia = (typeof productosGuia)[number]['slug']

export type Pregunta = {
  id: string
  tema: string
  productos: ProductoGuia[]
  p: string
  r: string
  /** Qué hacer: la solución en un renglón. */
  hacer: string
  destino: { href: string; label: string }
  /** En qué se apoya la respuesta, dicho para el cliente. */
  apoyo: string
  /** Guía completa, si la hay. */
  guia?: string
}

const VENTANAL = '/guias/ventanal-calor-sin-perder-la-vista'
const BAJA = '/guias/persiana-se-baja-sola'
const BLACKOUT = '/guias/blackout-hilo-de-luz'
const ENROLLABLES = { href: '/productos/enrollables', label: 'Ver Enrollables' }
const REVISION = { href: '/cotizar?sistema=Reparaci%C3%B3n%20o%20mantenimiento', label: 'Pedir revisión' }
const VISITA = { href: '/cotizar', label: 'Pedir visita sin costo' }

export const preguntas: Pregunta[] = [
  // ── Sol y calor ──────────────────────────────────────────────────────────────────
  { id: 'ventanal-calor-vista', tema: 'calor-y-resplandor', productos: ['screen', 'duo', 'exterior'],
    p: '¿Qué pongo en un ventanal para bajar el calor de la tarde sin perder la vista?',
    r: 'Una persiana enrollable en tela screen solar: una malla que frena el resplandor y buena parte del sol, y deja ver el paisaje con la persiana abajo. Si de noche necesita privacidad, se acompaña con un blackout. Si hay balcón o alero donde anclar, la persiana exterior con guaya frena el sol antes del vidrio.',
    hacer: 'Envíenos una foto del ventanal y dígame a qué hora le pega el sol.', destino: { href: VENTANAL, label: 'Leer la guía completa' },
    apoyo: 'Fichas del fabricante de las telas y tres estudios publicados.', guia: VENTANAL }, // POR-018, POR-087, PG-TER-0008
  { id: 'screen-5-no-es-95', tema: 'calor-y-resplandor', productos: ['screen'],
    p: '¿Un screen de 5 % detiene el 95 % del calor?',
    r: 'No. La apertura mide los huecos del tejido, no el calor que pasa. En una medición de laboratorio, una tela screen clara de 5 % dejó pasar el 16 % de la energía del sol y devolvió el 75 %.',
    hacer: 'Escoja la tela por su ficha técnica, no por lo tupida que se vea.', destino: { href: VENTANAL + '#apertura', label: 'Cómo influye la apertura' },
    apoyo: 'Medición de laboratorio publicada en ASHRAE Transactions, 2009.' }, // PG-TER-0003
  { id: 'que-apertura', tema: 'calor-y-resplandor', productos: ['screen'],
    p: '¿Qué apertura de screen me conviene?',
    r: 'Una tela más cerrada (1 % a 3 %) corta más el resplandor y da más privacidad de día, pero se ve menos hacia afuera. Una más abierta (5 % a 10 %) deja ver mejor el paisaje y deja pasar más resplandor. La apertura exacta sale de la referencia de la tela.',
    hacer: 'Se decide con la muestra puesta en su ventana.', destino: { href: VENTANAL + '#apertura', label: 'Cómo influye la apertura' },
    apoyo: 'Catálogo del fabricante y una prueba con 32 personas publicada en 2022.' }, // ING-146, ING-068, PG-TER-0005
  { id: 'dentro-o-fuera', tema: 'calor-y-resplandor', productos: ['exterior', 'screen'],
    p: '¿Rinde más la persiana por dentro o por fuera del vidrio?',
    r: 'Por fuera. Por dentro, el sol ya calentó el vidrio cuando llega a la tela. En un estudio hecho en clima cálido y seco, la protección interior redujo la necesidad de enfriamiento en un 25 % y la exterior móvil en más del 60 %.',
    hacer: 'Si tiene balcón, terraza o alero, pregunte por la persiana exterior con guaya.', destino: { href: VENTANAL + '#exterior', label: 'Por dentro o por fuera' },
    apoyo: 'Estudio publicado en la revista Buildings, 2024.' }, // PG-TER-0008
  { id: 'tela-para-este-clima', tema: 'calor-y-resplandor', productos: ['screen', 'blackout'],
    p: '¿Qué tela aguanta el clima de Girardot y Melgar?',
    r: 'En clima cálido recomendamos telas técnicas: screen solar o blackout técnico. Las telas de poliéster las recomendamos en espacios interiores protegidos del sol directo y prolongado, para reducir el riesgo de que el material se deteriore antes de tiempo.',
    hacer: 'Cuéntenos si la ventana recibe sol directo antes de escoger la tela.', destino: VISITA,
    apoyo: 'Condiciones comerciales de la empresa para clima cálido.' }, // COM-026, POR-156
  { id: 'nada-colgado', tema: 'calor-y-resplandor', productos: ['peliculas'],
    p: 'No quiero nada colgado en la ventana, ¿qué opción hay?',
    r: 'Una película solar sobre el vidrio. Hay desde muy claras hasta de efecto espejo: la más oscura es la que más calor y resplandor corta. Los valores de cada una salen de su ficha técnica.',
    hacer: 'Se escoge según cuánta claridad quiere conservar.', destino: { href: '/productos/peliculas', label: 'Ver Películas solares' },
    apoyo: 'Ficha oficial del fabricante de las películas.' }, // ING-128, ING-077
  { id: 'blackout-para-el-calor', tema: 'calor-y-resplandor', productos: ['blackout', 'duo'],
    p: '¿El blackout sirve para el calor de la tarde?',
    r: 'El blackout es para oscurecer y dar privacidad. Si va a recibir sol directo, el fabricante de la tela pide acompañarlo con una película solar. En un ventanal de sala, el dúo permite usar el screen de día y bajar el blackout cuando hace falta oscuridad.',
    hacer: 'Si el blackout va a recibir sol directo, lo revisamos según la referencia.', destino: ENROLLABLES,
    apoyo: 'Carta de garantías del fabricante de las telas.' }, // COM-072

  // ── Privacidad ───────────────────────────────────────────────────────────────────
  { id: 'screen-de-dia', tema: 'privacidad', productos: ['screen'],
    p: '¿Con una persiana screen me ven desde afuera durante el día?',
    r: 'De día suele verse menos hacia adentro, porque afuera hay más luz que adentro. Cuánto menos depende de la luz de cada lado, de qué tan cerrado es el tejido y de qué tan cerca está quien mira. En un día oscuro, o con las luces encendidas adentro, la diferencia se reduce.',
    hacer: 'Si su ventana da a un pasillo o a un vecino cercano, compruébelo desde ese punto con la muestra de la tela.', destino: { href: VENTANAL + '#privacidad', label: 'Privacidad de día y de noche' },
    apoyo: 'Aviso de privacidad que damos antes de vender y carta de garantías del fabricante.' }, // POR-087, POR-052, POR-157
  { id: 'screen-de-noche', tema: 'privacidad', productos: ['screen', 'duo'],
    p: 'Si prendo la luz de noche, ¿desde afuera se ve hacia adentro?',
    r: 'Sí. El screen no da privacidad de noche: con la luz encendida la relación se invierte y desde afuera se ve hacia adentro. Se lo decimos antes de vender.',
    hacer: 'Si necesita privacidad de noche, acompañe el screen con un blackout.', destino: { href: VENTANAL + '#privacidad', label: 'Privacidad de día y de noche' },
    apoyo: 'Aviso de privacidad nocturna que damos antes de vender.' }, // POR-087
  { id: 'dia-y-noche', tema: 'privacidad', productos: ['duo', 'screen', 'blackout'],
    p: '¿Hay una persiana que sirva de día y de noche?',
    r: 'En una sola tela, no. En un sistema dúo, sí: son dos persianas enrollables independientes en la misma ventana. De día baja el screen para graduar la luz y conservar la vista; de noche baja el blackout.',
    hacer: 'Revisamos el espacio y el montaje de su ventana.', destino: VISITA,
    apoyo: 'Definición del sistema dictada por la dirección técnica de la empresa.' }, // ING-118, POR-071
  { id: 'duo-por-separado', tema: 'privacidad', productos: ['duo'],
    p: '¿El screen y el blackout del dúo se bajan por separado?',
    r: 'Sí. Cada persiana tiene su propio mando, o su propio motor si va motorizada. Usted puede usar solo una, solo la otra, las dos o ninguna.',
    hacer: 'En la entrega le mostramos cuál mando mueve cada persiana.', destino: ENROLLABLES,
    apoyo: 'Explicación técnica del sistema, de la dirección de la empresa.' }, // POR-071
  { id: 'duo-o-sheer', tema: 'privacidad', productos: ['duo', 'sheer'],
    p: '¿Un dúo es lo mismo que una Sheer Elegance?',
    r: 'No. La Sheer Elegance es una sola persiana: una tela de franjas que pasa por delante y por detrás, y gradúa la luz según coincidan las franjas. El dúo son dos persianas distintas en la misma ventana.',
    hacer: 'Si quiere oscuridad para dormir, el camino es el dúo.', destino: { href: '/productos/sheer-elegance', label: 'Ver Sheer Elegance' },
    apoyo: 'Explicación técnica de los dos sistemas, de la dirección de la empresa.' }, // POR-069, POR-063
  { id: 'sheer-privacidad', tema: 'privacidad', productos: ['sheer'],
    p: '¿La Sheer Elegance da privacidad?',
    r: 'Da privacidad gradual: cuando las franjas opacas se cruzan, baja el paso de luz y aumenta la privacidad. No es una solución de oscuridad total ni de privacidad absoluta en cualquier condición.',
    hacer: 'Si busca oscuridad para dormir, se combina con un blackout.', destino: { href: '/productos/sheer-elegance', label: 'Ver Sheer Elegance' },
    apoyo: 'Explicación técnica del sistema, de la dirección de la empresa.' }, // POR-070, POR-059
  { id: 'agregar-segunda', tema: 'privacidad', productos: ['duo'],
    p: 'Ya tengo una enrollable, ¿puedo agregar otra en la misma ventana?',
    r: 'Se puede, como dos persianas independientes, si el espacio y el montaje lo permiten. Lo revisamos en la visita antes de ofrecerle la segunda.',
    hacer: 'Envíenos una foto de la ventana donde se vea el muro alrededor.', destino: VISITA,
    apoyo: 'Regla de pedido de la empresa para dos enrollables en una ventana.' }, // ING-118
  { id: 'pelicula-privacidad', tema: 'privacidad', productos: ['peliculas'],
    p: '¿La película solar da privacidad?',
    r: 'La de efecto espejo da privacidad de día. Las más claras dejan pasar más luz y tienen un espejo más discreto.',
    hacer: 'Se escoge la referencia según la privacidad y la claridad que busca.', destino: { href: '/productos/peliculas', label: 'Ver Películas solares' },
    apoyo: 'Ficha oficial del fabricante de las películas.' }, // ING-128

  // ── Oscuridad ────────────────────────────────────────────────────────────────────
  { id: 'blackout-hilo-de-luz', tema: 'oscuridad', productos: ['blackout'],
    p: 'Pedí blackout y me entra un hilo de luz por la orilla, ¿es normal?',
    r: 'La tela blackout no deja pasar la luz. Si lo que ve es una raya junto al muro, la luz entra por el borde: la franja entre la tela y la pared. Pasa en cualquier persiana enrollable y se reduce con cenefa, tapaluz o un montaje que cubra más.',
    hacer: 'Envíenos una foto de la ventana completa con la persiana abajo.', destino: { href: BLACKOUT, label: 'Leer la guía completa' },
    apoyo: 'Ficha técnica del fabricante y reglas de instalación de la empresa.', guia: BLACKOUT }, // ING-083, ING-066, ING-198
  { id: 'borde-costura-o-pano', tema: 'oscuridad', productos: ['blackout'],
    p: '¿Cómo sé si la luz pasa por la tela o por el espacio junto al muro?',
    r: 'Mire dónde aparece. Una raya a los lados o arriba es el borde. Puntos de luz abajo, donde va el perfil, son la costura. Claridad a través de la tela, lejos de los bordes, es el paño: eso no es normal en un blackout y se revisa.',
    hacer: 'Baje la persiana del todo, de día y con la luz apagada, y mire dónde aparece la luz.', destino: { href: BLACKOUT + '#ubique', label: 'Ubique la luz' },
    apoyo: 'Ficha técnica del fabricante de la persiana.' }, // ING-198, POR-039
  { id: 'cenefa-y-raya', tema: 'oscuridad', productos: ['blackout'],
    p: '¿Una cenefa me quita la raya de luz?',
    r: 'La cenefa cubre el rollo y tapa la luz que entra por arriba. La de los costados la tapa el tapaluz. La tela es la misma con cenefa y sin cenefa.',
    hacer: 'Para los costados, pregunte por el tapaluz.', destino: { href: BLACKOUT + '#cenefa-y-tapaluz', label: 'Cenefa y tapaluz' },
    apoyo: 'Regla de instalación dictada por la dirección técnica de la empresa.' }, // ING-083, POR-085
  { id: 'que-es-tapaluz', tema: 'oscuridad', productos: ['blackout'],
    p: '¿Qué es el tapaluz?',
    r: 'Un perfil que va a los costados de la persiana, y abajo si se pide, y tapa la luz lateral. Lo instalamos con felpa por dentro para que la tela no se marque. En puertas balcón generalmente no se usa, porque los perfiles estorban el paso.',
    hacer: 'Se define en la visita, según la ventana.', destino: { href: BLACKOUT + '#cenefa-y-tapaluz', label: 'Cenefa y tapaluz' },
    apoyo: 'Reglas de instalación dictadas por la dirección técnica de la empresa.' }, // ING-083, ING-085, ING-093
  { id: 'puntos-en-la-costura', tema: 'oscuridad', productos: ['blackout'],
    p: 'Veo puntos de luz en la costura de abajo, ¿es un defecto?',
    r: 'En los blackout decorativos con recubrimiento en tela, la costura puede dejar pasar pequeños puntos de luz, sobre todo abajo: en ese tipo de tela no se puede termosellar. El fabricante lo declara comportamiento normal.',
    hacer: 'Si la oscuridad total es lo que más le importa, dígalo antes de escoger la tela.', destino: { href: BLACKOUT + '#ubique', label: 'Ubique la luz' },
    apoyo: 'Ficha técnica y política de garantía del fabricante.' }, // ING-198, POR-039
  { id: 'antes-cerraba-mejor', tema: 'oscuridad', productos: ['blackout', 'repuestos'],
    p: 'Antes cerraba mejor y ahora entra luz por un lado, ¿se movió algo?',
    r: 'Si antes cerraba bien, algo cambió: puede haber un desnivel o la tela estar enrollando hacia un lado. No lo corrija halando la tela.',
    hacer: 'Pida una revisión del montaje.', destino: REVISION,
    apoyo: 'Protocolo de cuidado del mecanismo aprobado por la dirección de la empresa.' }, // POR-162

  // ── Fallas y reparación ──────────────────────────────────────────────────────────
  { id: 'se-baja-sola', tema: 'fallas', productos: ['repuestos', 'screen', 'blackout'],
    p: 'Mi persiana se baja sola, ¿qué hago?',
    r: 'Deje de usarla y pida una revisión. Si una enrollable de cadena baja al soltarla, el mando ya no la sostiene como debería: el freno puede estar gastado o la persiana pesar más de lo que ese mando sostiene.',
    hacer: 'Envíenos una foto de la persiana y otra del extremo por donde pasa la cadena. No la accione para grabarla.', destino: { href: BAJA, label: 'Leer la guía completa' },
    apoyo: 'Ficha técnica del fabricante y videos técnicos de la empresa.', guia: BAJA }, // ING-198, PRO-070
  { id: 'se-cayo-la-tela', tema: 'fallas', productos: ['repuestos'],
    p: 'Se cayó la tela y el tubo sigue arriba, ¿basta con volver a pegarla?',
    r: 'No se decide antes de revisar. Deje el conjunto quieto. Revisamos la tela, su unión al tubo, el mando y el tope de la cadena. Si antes de caerse la persiana bajaba sola, cuéntenoslo: ese antecedente indica qué más hay que mirar.',
    hacer: 'Envíenos una foto del conjunto tomada desde el piso.', destino: REVISION,
    apoyo: 'Videos técnicos de la empresa y despiece del fabricante.' }, // ING-203
  { id: 'que-foto-mando', tema: 'fallas', productos: ['repuestos'],
    p: '¿Qué foto les mando si la persiana ya no funciona?',
    r: 'Una foto de la persiana completa, tomada desde el piso, y otra del extremo por donde pasa la cadena. No la accione ni se suba a nada para grabarla. Si ya tenía un video de la falla, también sirve.',
    hacer: 'Envíelas por WhatsApp con lo que ocurrió y el municipio.', destino: REVISION,
    apoyo: 'Forma de recibir un caso de reparación en la empresa.' },
  { id: 'cambiar-toda', tema: 'fallas', productos: ['repuestos'],
    p: '¿Tengo que cambiar toda la persiana?',
    r: 'No necesariamente. El mando, la cadena y los topes son repuestos que se cambian por separado; la cadena se vende por metros en el local. La tela y el tubo se conservan si están en buen estado.',
    hacer: 'La foto nos ayuda a identificar el mando; antes de escoger el repuesto confirmamos el tubo, el acople y la capacidad.', destino: { href: '/productos/accesorios-pel', label: 'Ver Repuestos de persianas' },
    apoyo: 'Catálogo de repuestos de la empresa.' }, // POR-104
  { id: 'cadena-dura', tema: 'fallas', productos: ['repuestos'],
    p: 'La cadena está dura o trabada, ¿la halo más fuerte?',
    r: 'No. Si la cadena ofrece resistencia, no la fuerce: puede haber un tope corrido o algo trabando el tubo. Forzarla puede dañar el freno.',
    hacer: 'Pida mantenimiento si hay ruidos, desniveles o dificultad para accionarla.', destino: REVISION,
    apoyo: 'Recomendaciones de uso que entregamos con cada persiana y ficha del fabricante.' }, // PRO-070, POR-162, ING-198
  { id: 'aceite-al-mecanismo', tema: 'fallas', productos: ['repuestos'],
    p: '¿Le puedo echar aceite al mecanismo?',
    r: 'No aplique lubricantes sin una evaluación técnica, y no desmonte ni manipule el mecanismo.',
    hacer: 'Pida una revisión.', destino: REVISION,
    apoyo: 'Protocolo de cuidado del mecanismo aprobado por la dirección de la empresa.' }, // POR-162
  { id: 'ondas-y-forma-de-v', tema: 'fallas', productos: ['screen', 'blackout'],
    p: 'Mi persiana ancha hace ondas o se ve en forma de V, ¿está mala?',
    r: 'No. El fabricante lo declara comportamiento normal: la gravedad pandea levemente el tubo y forma la V, y desde 2,50 m de ancho pueden aparecer ondas, arrugas o el «efecto sonrisa», en todos los tipos de tela.',
    hacer: 'En ventanas muy anchas se puede dividir en varios paños.', destino: ENROLLABLES,
    apoyo: 'Ficha técnica y política de garantía del fabricante.' }, // ING-198, POR-039
  { id: 'motores-desiguales', tema: 'fallas', productos: ['motorizacion'],
    p: 'Mis dos persianas con motor no suben exactamente al tiempo, ¿es un daño?',
    r: 'No. Con motores distintos es normal que no suban al mismo tiempo; con el mismo motor la diferencia existe, pero es leve. El fabricante lo declara así en su política de garantía.',
    hacer: 'Si la diferencia apareció de un día para otro, pida revisión.', destino: { href: '/productos/motorizacion', label: 'Ver Motorización' },
    apoyo: 'Política de garantía del fabricante.' }, // ING-183
  { id: 'garantia-reparacion', tema: 'fallas', productos: ['repuestos'],
    p: '¿La reparación tiene garantía?',
    r: 'Sí. Una reparación o mantenimiento integral queda con 6 meses de garantía sobre lo reparado. Si se cambia una sola pieza, la garantía cubre esa pieza.',
    hacer: 'Pregunte en la revisión qué tipo de intervención necesita su persiana.', destino: REVISION,
    apoyo: 'Política de garantía de reparaciones de la empresa.' }, // COM-088

  // ── Cuidado ──────────────────────────────────────────────────────────────────────
  { id: 'como-limpiar', tema: 'cuidado', productos: ['screen', 'blackout', 'sheer'],
    p: '¿Cómo limpio la persiana?',
    r: 'Con un paño seco o ligeramente húmedo. No use disolventes, vapor ni productos abrasivos.',
    hacer: 'Si la tela tiene manchas, pregunte antes de mojarla.', destino: REVISION,
    apoyo: 'Condiciones de uso y mantenimiento de la empresa.' }, // COM-033
  { id: 'cada-cuanto-mantenimiento', tema: 'cuidado', productos: ['screen', 'blackout', 'sheer'],
    p: '¿Cada cuánto se le hace mantenimiento?',
    r: 'Dos veces al año. Es el ritmo que le indicamos al entregar la persiana, para cualquier tela.',
    hacer: 'Pida el mantenimiento por WhatsApp o por el formulario.', destino: REVISION,
    apoyo: 'Indicación de entrega de la empresa.' }, // POR-119
  { id: 'como-usar-la-cadena', tema: 'cuidado', productos: ['screen', 'blackout', 'repuestos'],
    p: '¿Cómo se usa la cadena para que dure?',
    r: 'Hálela en dirección vertical y con fuerza moderada. Nunca en diagonal ni de un jalón: el jalón puede dañar el freno o desprender la persiana del soporte, y el uso en diagonal rasga la tela con el tiempo.',
    hacer: 'Enséñeselo a quien use la persiana en la casa.', destino: { href: BAJA + '#cuidado', label: 'Cómo evitar que falle' },
    apoyo: 'Recomendaciones de uso que entregamos con cada persiana.' }, // PRO-070
  { id: 'ventana-abierta', tema: 'cuidado', productos: ['screen'],
    p: '¿Puedo abrir la ventana con la persiana abajo?',
    r: 'No. El viento entra directo contra la tela, sobre todo en screen y telas livianas. Para ventilar, primero suba la persiana y después abra la ventana.',
    hacer: 'Suba la persiana antes de abrir.', destino: ENROLLABLES,
    apoyo: 'Recomendaciones de uso que entregamos con cada persiana.' }, // PRO-070
  { id: 'cadena-y-ninos', tema: 'cuidado', productos: ['screen', 'blackout', 'sheer'],
    p: '¿La cadena es un riesgo si hay niños en la casa?',
    r: 'Por eso toda persiana de cadena o cordón lleva un dispositivo de seguridad, la cornamusa: es obligatoria por la Resolución 12667 de 2013 de la Superintendencia de Industria y Comercio. En ella se enrolla el sobrante de la cadena.',
    hacer: 'Compruebe que su persiana la tenga instalada y úsela siempre.', destino: REVISION,
    apoyo: 'Resolución 12667 de 2013 de la Superintendencia de Industria y Comercio.' }, // COM-044

  // ── Antes de comprar ─────────────────────────────────────────────────────────────
  { id: 'donde-atienden', tema: 'antes-de-comprar', productos: [],
    p: '¿Atienden en mi municipio?',
    r: 'Atendemos Girardot, Ricaurte, Flandes y Melgar. El local está en Girardot, en la Carrera 5 # 35-186, frente a Homecenter, y hay sede en Melgar. Un trabajo en Melgar no tiene recargo de desplazamiento solo por estar allí.',
    hacer: 'Si está en otro municipio de la región, pregúntenos.', destino: { href: '/contacto', label: 'Ver contacto' },
    apoyo: 'Datos y política comercial de la empresa.' }, // IDE-018, COM-060
  { id: 'quien-mide', tema: 'antes-de-comprar', productos: [],
    p: '¿Quién toma las medidas?',
    r: 'Nuestro equipo técnico, en una visita sin costo. Las medidas para fabricar las toma el equipo o las confirma usted bajo su responsabilidad.',
    hacer: 'Pida la visita.', destino: VISITA,
    apoyo: 'Condiciones comerciales de la empresa.' }, // COM-024
  { id: 'cuanto-se-demora', tema: 'antes-de-comprar', productos: ['motorizacion'],
    p: '¿En cuánto me la entregan?',
    r: 'El tiempo estimado de fabricación es de 4 días hábiles en persianas manuales, 5 en motorizadas y 7 en estampadas y toldos, contados desde la aprobación, el anticipo y la confirmación del material. La instalación se programa cuando el producto está listo.',
    hacer: 'Si tiene una fecha límite, dígala antes de aprobar.', destino: VISITA,
    apoyo: 'Condiciones comerciales de la empresa. Son plazos estimados.' }, // COM-087, COM-018, COM-056
  { id: 'que-incluye-instalacion', tema: 'antes-de-comprar', productos: [],
    p: '¿Qué incluye la instalación?',
    r: 'Montaje del sistema, nivelación, ajustes finales y pruebas de funcionamiento. No incluye obras civiles, adecuaciones eléctricas ni correcciones de la estructura del lugar.',
    hacer: 'Si la ventana necesita una adecuación, se lo decimos en la visita.', destino: VISITA,
    apoyo: 'Condiciones comerciales de la empresa.' }, // COM-019
  { id: 'que-garantia', tema: 'antes-de-comprar', productos: ['screen', 'blackout', 'motorizacion'],
    p: '¿Qué garantía tiene?',
    r: 'La tela screen solar tiene 3 años y la tela blackout 1 año. Los perfiles, mecanismos y herrajes tienen 1 año, igual que los motores y la instalación.',
    hacer: 'La garantía va por escrito con su pedido.', destino: VISITA,
    apoyo: 'Política de garantía de la empresa.' }, // POR-034, POR-036, COM-040, COM-041
  { id: 'que-necesita-el-motor', tema: 'antes-de-comprar', productos: ['motorizacion'],
    p: '¿Qué necesito para motorizar una persiana?',
    r: 'Una instalación eléctrica adecuada en el punto donde va el motor. Los motores Wi-Fi se manejan con control, con la aplicación del celular o con un altavoz inteligente.',
    hacer: 'En la visita revisamos el punto eléctrico.', destino: { href: '/productos/motorizacion', label: 'Ver Motorización' },
    apoyo: 'Condiciones comerciales de la empresa y catálogo del fabricante de los motores.' }, // COM-028, ING-144
]

export const temaDe = (slug: string) => temas.find((t) => t.slug === slug)!
export const preguntasDe = (tema: string) => preguntas.filter((q) => q.tema === tema)
export const rutaPregunta = (q: Pregunta) => `/guias/tema/${q.tema}#${q.id}`
/** Preguntas que tocan una página de producto (para enlazarlas desde esa página). */
export function preguntasDeProducto(href: string, max = 6) {
  const slugs = productosGuia.filter((p) => p.href === href).map((p) => p.slug) as ProductoGuia[]
  return preguntas.filter((q) => q.productos.some((s) => slugs.includes(s))).slice(0, max)
}
/** Lista corta para el buscador del navegador: sin respuestas ni fuentes. */
export const indicePreguntas = () => preguntas.map((q) => ({ id: q.id, p: q.p, tema: q.tema, productos: q.productos as string[], href: q.guia || rutaPregunta(q), guia: !!q.guia }))
