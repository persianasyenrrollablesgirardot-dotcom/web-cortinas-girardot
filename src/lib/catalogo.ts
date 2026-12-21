import type { Metadata } from 'next'
import { totalAccesorios, totalSistemas } from '@/lib/sistemas-accesorios'

/**
 * EL CATÁLOGO, UNA SOLA VEZ.
 *
 * Antes el mismo catálogo estaba escrito a mano en seis sitios (menú, inicio, pie,
 * página de productos, «Persianas y cortinas» y formulario de cotización) y ninguno
 * coincidía con otro en nombres, orden ni cantidad de grupos.
 *
 * Ahora todos leen de aquí: cinco familias, siempre con los mismos nombres y en el
 * mismo orden. Para agregar, mover o renombrar un producto se cambia este archivo y
 * el cambio aparece en todas partes.
 *
 * `nombre` es EL nombre del producto: el mismo en el menú, en la tarjeta, en el
 * título grande de su página y en la pestaña del navegador. El lema va en segunda línea.
 */

// La dirección que de verdad responde es la que lleva www (la otra solo redirige).
export const SITE_URL = 'https://www.persianasgirardot.info'
export const SITE_NAME = 'Fábrica de Cortinas Girardot'
export const IMAGEN_SITIO = '/portada-sitio.jpg'

export type Producto = {
  /** Ruta de su página. */
  href: string
  /** El único nombre del producto. */
  nombre: string
  /** Segunda línea del título grande. */
  lema: string
  /** Línea corta para el menú. */
  menu: string
  /** Línea dorada pequeña de la tarjeta del catálogo. */
  sub: string
  /** Texto de la tarjeta del catálogo. */
  desc: string
  /** Texto para Google (hasta unos 160 caracteres). */
  google: string
  tag: string
  features: string[]
  featured?: boolean
  /** Variantes que el cliente puede escoger en el formulario de cotización. */
  tipos?: string[]
  /** Página hermana que se enlaza desde la tarjeta. */
  ademas?: { label: string; href: string }
}

export type Familia = {
  slug: string
  /** Nombre de la familia: igual en menú, inicio, pie, catálogo y formulario. */
  nombre: string
  /** Nombre corto para la barra de arriba. */
  corto: string
  /** Página de entrada de la familia. */
  href: string
  kicker: string
  desc: string
  img: string
  productos: Producto[]
}

export const familias: Familia[] = [
  {
    slug: 'persianas-y-cortinas',
    nombre: 'Persianas y cortinas',
    corto: 'Persianas y cortinas',
    href: '/persianas',
    kicker: 'Control de luz · lo nuestro desde el primer día',
    desc: 'Lo que fabricamos e instalamos todos los días: enrollables, franjas, verticales, panel, cortina y persianas estampadas, manuales o motorizadas.',
    img: IMAGEN_SITIO,
    productos: [
      {
        href: '/productos/enrollables',
        nombre: 'Enrollables',
        lema: 'Control total de luz y privacidad',
        menu: 'Blackout · Screen · Traslúcida',
        sub: 'Estándar · Premium con cabezal metálico',
        desc: 'La solución más versátil. Sistema Estándar para uso cotidiano y versión Premium con cabezal metálico para mayor sofisticación. Garantía por escrito.',
        google: 'Persianas enrollables blackout, screen y traslúcidas, en versión Estándar o Premium con cabezal metálico. Fabricación e instalación en Girardot y la región.',
        tag: 'Garantía por escrito',
        features: ['Blackout · Screen · Traslúcida', 'Cabezal metálico Premium', 'Manual o motorizado'],
        tipos: ['Blackout', 'Screen', 'Traslúcida', 'Premium con cabezal metálico'],
      },
      {
        href: '/productos/sheer-elegance',
        nombre: 'Sheer Elegance',
        lema: 'Elegancia y luz en perfecta armonía',
        menu: 'Franjas que abren y cierran la luz',
        sub: 'Franjas opacas + malla traslúcida',
        desc: 'Sistema de doble función: franjas opacas rectangulares y malla traslúcida. Triple acción: cerrada, semi abierta o totalmente abierta. Disponible con blackout.',
        google: 'Sheer Elegance: persiana de franjas opacas y malla traslúcida, cerrada, semi abierta o abierta. También con blackout y motorizada. Instalación en Girardot.',
        tag: 'Premium',
        features: ['Triple acción', 'Disponible blackout nocturno', 'Motorizable'],
        tipos: ['Estándar', 'Premium', 'Con blackout'],
      },
      {
        href: '/productos/verticales',
        nombre: 'Verticales',
        lema: 'Para los grandes ventanales',
        menu: 'Grandes ventanales · hasta 6,0 m de ancho',
        sub: 'Manual · Lamas 9 cm · Riel aluminio',
        desc: 'Lengüetas traslapadas suspendidas en riel de aluminio. Desplazamiento uniforme y equidistante. Versátil, funcional y estética para grandes espacios.',
        google: 'Persianas verticales de lamas de 9 cm en riel de aluminio, hasta 6,0 m de ancho y 3,20 m de alto. Fabricación e instalación en Girardot y la región.',
        tag: 'Hasta 6.0 m',
        features: ['Lamas 9 cm de ancho', 'Riel aluminio blanco', 'Ancho máx. 6.0 m · Alto máx. 3.20 m', 'Combinada irregular disponible'],
      },
      {
        href: '/productos/panel',
        nombre: 'Panel japonés',
        lema: 'La solución para espacios amplios',
        menu: 'Puertas corredizas · Panel y Panel Dúo',
        sub: 'Panel simple y Panel Dúo',
        desc: 'Solución ideal para espacios amplios, puertas ventana o corredizas. Telos con variedad de agrupamiento. Cenefa metálica o en tela según el ambiente.',
        google: 'Panel japonés simple y Panel Dúo para puertas corredizas y espacios amplios, con cenefa metálica o en tela. Fabricación e instalación en Girardot.',
        tag: 'Espacios amplios',
        features: ['Panel simple y Panel Dúo', 'Cenefa metálica o en tela', 'Ideal puertas corredizas'],
        tipos: ['Panel simple', 'Panel Dúo'],
      },
      {
        href: '/productos/romana',
        nombre: 'Romana',
        lema: 'Tradicional y Top Down',
        menu: 'Pliegues clásicos · Tradicional y Top Down',
        sub: 'Tradicional · Top Down Premium',
        desc: 'Sistema clásico con módulos plegables de diseño simétrico. Disponible en Romana Tradicional y Romana Top Down con apertura desde arriba hacia abajo.',
        google: 'Persiana romana de módulos plegables: Tradicional y Top Down con apertura desde arriba. Cabezal metálico opcional. Instalación en Girardot y la región.',
        tag: 'Clásico',
        features: ['Módulos plegables', 'Cabezal metálico opcional', 'Top Down (apertura inversa)'],
        tipos: ['Tradicional', 'Top Down Premium'],
      },
      {
        href: '/productos/hanas',
        nombre: 'Hanas',
        lema: 'Curvas en S, estilo y sofisticación',
        menu: 'Curvas en S · Fantasía y Royal',
        sub: 'Curvas uniformes en S',
        desc: 'Franjas verticales opacas y traslúcidas con curvas uniformes en forma de S. Crea ambientes con estilo diferente y sofisticado. 100% poliéster, 13 lamas por metro.',
        google: 'Hanas: franjas verticales opacas y traslúcidas con curvas en S, colecciones Fantasía y Royal, hasta 6,0 m de ancho, manual o motorizada. Girardot.',
        tag: 'Sofisticado',
        features: ['Colores: Blanco, Beige, Gris', 'Fantasía y Royal', 'Hasta 6.0 m de ancho', 'Manual y motorizado'],
        tipos: ['Fantasía', 'Royal'],
      },
      {
        href: '/productos/vintage',
        nombre: 'Vintage',
        lema: 'La elegancia de una cortina, la función de una vertical',
        menu: 'Lamas plegables · cortina y persiana en una',
        sub: 'Lamas verticales plegables',
        desc: 'Combina el estilo de una persiana vertical con el look y elegancia de una cortina tradicional. Lamas plegables con caída suave y sofisticada.',
        google: 'Vintage: lamas verticales plegables con la caída de una cortina y la función de una persiana vertical. Hasta 6,0 m de ancho. Instalación en Girardot.',
        tag: 'Elegante',
        features: ['Hasta 6.0 m de ancho', 'Alto máximo 5.85 m', 'Cenefa PVC'],
      },
      {
        href: '/productos/cortina',
        nombre: 'Cortinas',
        lema: 'Luxury · Brisa · LaMar, tres colecciones',
        menu: 'Luxury · Brisa · LaMar',
        sub: '100% Poliéster · Lanzamiento 2026',
        desc: 'Colección de cortinas de lanzamiento 2026. Modernidad y elegancia para decorar sus ambientes. Composición 100% poliéster capas exteriores. Alto mínimo 2.20 m.',
        google: 'Cortinas en tres colecciones (Luxury, Brisa y LaMar): onda moderna, pliegue francés, blackout, dimout y velo. Instalación en Girardot y la región.',
        tag: 'Nuevo 2026',
        features: ['100% Poliéster', 'Alto mínimo 2.20 m', 'Lanzamiento 2026', 'Instalación profesional'],
      },
      {
        href: '/productos/estampados',
        nombre: 'Persianas estampadas',
        lema: 'Impresión digital personalizada',
        menu: '+400 diseños o su propia imagen',
        sub: 'Impresión digital · Catálogo de diseños',
        desc: 'Más de 400 diseños en 7 categorías: Deportes, Flor, Infantil, Música, Teens, Paisaje y Animales. Impresión HD sobre tela Blackout, Screen o Traslúcida. También con imagen propia.',
        google: 'Persianas estampadas con impresión digital: más de 400 diseños en 7 categorías o su propia imagen, sobre tela blackout, screen o traslúcida. Girardot.',
        tag: 'Personalizado',
        features: ['+400 diseños licenciados', '7 categorías temáticas', 'Blackout · Screen · Traslúcida', 'Imagen personalizada disponible'],
      },
      {
        href: '/productos/motorizacion',
        nombre: 'Motorización',
        lema: 'Su hogar, inteligente',
        menu: 'Wi-Fi, app y voz · riel con motor',
        sub: 'Wi-Fi · App · Voz',
        desc: 'Motores silenciosos con Wi-Fi integrado. Compatible con todos los sistemas del catálogo. Control por app móvil, voz (Alexa, Google) o sensores automáticos.',
        google: 'Motorización de persianas y cortinas: motores con Wi-Fi, control por app, voz o sensores, y riel con motor para cortina y panel. Instalación en Girardot.',
        tag: 'Smart Home',
        features: ['App iOS & Android', 'Alexa · Google', 'Sensor luminosidad', 'Riel motor cortina/panel'],
        featured: true,
        ademas: { label: 'Riel con motor para cortina y panel', href: '/productos/riel-motor' },
      },
    ],
  },
  {
    slug: 'toldos-y-pergolas',
    nombre: 'Toldos y pérgolas',
    corto: 'Toldos y pérgolas',
    href: '/exteriores',
    kicker: 'Sombra y techo para vivir afuera',
    desc: 'Pérgolas metálicas de fabricación propia para el clima de Girardot y sombra retráctil: pérgola de lona, toldo de brazos y toldo romano.',
    img: '/pergolas-metalicas/adosada-policarbonato.jpg',
    productos: [
      {
        href: '/productos/pergolas-metalicas',
        nombre: 'Pérgolas metálicas',
        lema: 'Sombra y techo para el sol de Girardot',
        menu: '14 sistemas · fabricación propia en acero',
        sub: 'Clima cálido · Fabricación propia · Girardot',
        desc: 'Catorce sistemas en acero estructural ordenados por el problema que resuelven: terraza, jardín y piscina, vehículos, fachada y piso. Policarbonato bronce u opal, teja o lamas. Anclaje según el piso y prueba de agua antes de entregar.',
        google: 'Pérgolas metálicas para clima cálido: 14 sistemas en acero para terraza, jardín, piscina, parqueadero y fachada. Fabricación propia en Girardot.',
        tag: 'Clima cálido · Fabricación propia',
        features: ['Adosada · autoportante · gazebo', 'Carport · cubierta de parqueadero', 'Quiebrasol · celosía · deck', 'Catálogo de 108 accesorios'],
        featured: true,
      },
      {
        href: '/productos/pergolas',
        nombre: 'Pérgola de lona',
        lema: 'Cubierta para exteriores con lona acrílica retráctil',
        menu: 'Paredón · Lobby · Doble Lobby',
        sub: 'Paredón · Lobby · Doble Lobby',
        desc: 'Cubierta de lona acrílica retráctil con estructura de aluminio. Tres tipos según la instalación: entre dos muros (Paredón), semi-adosada (Lobby) o autoportante (Doble Lobby). Proyección hasta 7 m.',
        google: 'Pérgola de lona acrílica retráctil con estructura de aluminio: Paredón, Lobby o Doble Lobby, proyección hasta 7 m, con motor disponible. Girardot.',
        tag: 'Exteriores',
        features: ['Lona acrílica UV · resistente lluvia', 'Motor disponible', 'Herraje blanco o negro', 'Proyección hasta 7 m'],
        tipos: ['Paredón', 'Lobby', 'Doble Lobby'],
      },
      {
        href: '/productos/toldos-brazos',
        nombre: 'Toldo de brazos',
        lema: 'Sombra que se recoge',
        menu: 'Vértice · Octopus · Aqua Rain · Mykonos',
        sub: 'Vértice · Octopus · Aqua Rain · Mykonos',
        desc: 'Toldo de pared con brazos articulados que se recoge cuando no hace falta. Vértice hasta 5 m de ancho y 3,5 m de proyección; Octopus hasta 14 m y 4 m; Aqua Rain para lluvia con proyección fija; Mykonos vertical con guaya. Lona acrílica Acrysun, manual o motorizado.',
        google: 'Toldo de brazos extensibles para terrazas, balcones y fachadas: Vértice, Octopus, Aqua Rain y Mykonos, con lona acrílica, manual o motorizado. Girardot.',
        tag: 'Lona Acrysun: garantía 5 años',
        features: ['Proyección 1,5 a 4,0 m', 'Lona Acrysun · multilona Brincaflex', 'Motor 50/100 NW con control', 'Inclinación 30–60°'],
        tipos: ['Vértice', 'Octopus', 'Aqua Rain', 'Mykonos'],
      },
      {
        href: '/productos/toldo-romano',
        nombre: 'Toldo romano',
        lema: 'Sombra elegante para terrazas y patios',
        menu: 'Corredizo · Solar Screen · 3 acabados',
        sub: 'Manual · Motorizado · Solar Screen',
        desc: 'Sistema de plegado romano para uso exterior. Tela Solar Screen que reduce la radiación solar directa. Tres niveles de acabado (Premium, Plus, Básico) con estructura de aluminio anodizado. Manual o motorizado.',
        google: 'Toldo romano corredizo para terrazas y patios: tela Solar Screen de exterior, tres acabados, estructura de aluminio, manual o motorizado. Girardot.',
        tag: 'Exterior',
        features: ['Tela Solar Screen exterior', 'Premium · Plus · Básico', 'Manual o motorizado', 'Garantía por escrito'],
      },
    ],
  },
  {
    slug: 'estructuras-metalicas',
    nombre: 'Estructuras metálicas',
    corto: 'Estructuras',
    href: '/estructuras',
    kicker: 'Acero con cálculo · diseño firmado',
    desc: 'Escaleras, mezzanines, cubiertas y ampliaciones con diseño firmado.',
    img: '/estructuras/naves-porticos.jpg',
    productos: [
      {
        href: '/estructuras',
        nombre: 'Estructuras metálicas',
        lema: 'Acero con cálculo, de la escalera a la nave',
        menu: 'Escaleras, mezzanines y cubiertas',
        sub: 'Escaleras · mezzanines · cubiertas · ampliaciones',
        desc: 'Ocho tipos de obra en acero con diseño firmado por ingeniero: escaleras, mezzanines y altillos, domos y claraboyas, cubiertas comerciales, ampliación de segundo piso, locales y fachadas, pasarelas y naves. Memoria de cálculo, planos de taller y montaje propio.',
        google: 'Estructuras metálicas en Girardot: escaleras, mezzanines, cubiertas, ampliaciones y naves, con diseño firmado por ingeniero, fabricación y montaje.',
        tag: 'Con diseño firmado',
        features: ['Memoria de cálculo NSR-10', 'Fabricación en taller, montaje en obra', 'Soldadores calificados', 'Documentos de entrega'],
      },
    ],
  },
  {
    slug: 'vidrio-y-decoracion',
    nombre: 'Vidrio y decoración',
    corto: 'Vidrio y decoración',
    href: '/productos#vidrio-y-decoracion',
    kicker: 'Baño, vidrio y pared',
    desc: 'Divisiones de baño en vidrio templado, películas para el vidrio, papel de colgadura y lienzos.',
    img: '/divisiones-bano/frameless.jpg',
    productos: [
      {
        href: '/productos/divisiones-bano',
        nombre: 'Divisiones de baño',
        lema: 'Vidrio con norma, sellado que no gotea',
        menu: 'Vidrio templado · 7 sistemas',
        sub: '7 sistemas · NTC 1578 · herrajes inoxidables',
        desc: 'Fija walk-in, corredera, abatible, plegable, esquinera, frameless sin marco y mampara para tina. Vidrio templado de seguridad certificado, herrajes en acero inoxidable 304/316 y sellado con silicona neutra antihongos. No fabricamos el sistema con marco de aluminio en los cuatro lados.',
        google: 'Divisiones de baño en vidrio templado en Girardot: fija, corredera, abatible, plegable, esquinera, frameless y para tina, con herrajes inoxidables.',
        tag: 'Línea nueva',
        features: ['Vidrio templado NTC 1578', 'De 6 mm a 10 mm según el sistema', 'Herrajes acero inoxidable 304/316', 'Sellado antihongos + prueba de agua'],
        featured: true,
      },
      {
        href: '/productos/peliculas',
        nombre: 'Películas solares',
        lema: 'Protección solar y seguridad para sus vidrios',
        menu: 'Calor, rayos UV y seguridad',
        sub: 'Seguridad · UV · Control solar',
        desc: 'Películas de protección solar y seguridad para vidrios. Venta por m² o por rollo (rollos de 1.52 m × 46 m² y 1.82 m × 55 m²).',
        google: 'Películas de protección solar y de seguridad para vidrios: control de calor y rayos UV sin tapar la vista. Instalación en Girardot y la región.',
        tag: 'Para vidrios',
        features: ['Control solar UV', 'Seguridad en vidrios', 'Rollos 1.52 m y 1.82 m', '3% descuento por rollo'],
        tipos: ['Protección solar', 'Seguridad'],
      },
      {
        href: '/productos/papel',
        nombre: 'Papel de colgadura',
        lema: 'Colección Safra Living, tres líneas de diseño',
        menu: 'Colección Safra Living',
        sub: 'Colección Safra Living',
        desc: 'Diseños y texturas que inspiran desde lo convencional hasta lo más arriesgado, sin perder calidez y elegancia. Ver fichas técnicas por referencia en catálogo.',
        google: 'Papel de colgadura de la colección Safra Living: Living I, Living II y Nuevas Tendencias, en rollos de 52 cm × 10 m. Instalación en Girardot.',
        tag: 'Decoración',
        features: ['Colección Safra Living', 'Amplia gama de diseños', 'Texturas variadas', 'Por rollo según referencia'],
      },
      {
        href: '/productos/lienzo',
        nombre: 'Lienzos',
        lema: 'Arte digital para espacios de tendencia',
        menu: 'Arte digital · 4 formatos',
        sub: 'Arte digital · Impresión de alta resolución',
        desc: 'Arte e inspiración en lienzos, estampados con tecnología digital. Espacios de última tendencia. Disponible en 4 formatos: 50×50, 60×90, 80×120 y 100×150 cm.',
        google: 'Lienzos decorativos con impresión digital de alta resolución en cuatro formatos, de 50×50 a 100×150 cm, sobre bastidor de madera. Girardot.',
        tag: 'Arte & Deco',
        features: ['Impresión digital HD', '4 formatos disponibles', 'Hasta 100×150 cm', 'Tendencia en interiores'],
      },
    ],
  },
  {
    slug: 'repuestos',
    nombre: 'Repuestos',
    corto: 'Repuestos',
    href: '/productos#repuestos',
    kicker: 'Piezas con foto y referencia',
    desc: 'Repuestos, rieles y ferretería de persianas, toldos y pérgolas.',
    img: '/repuestos-portada.jpg',
    productos: [
      {
        href: '/productos/accesorios-pel',
        nombre: 'Repuestos de persianas',
        lema: 'Busque por nombre, referencia o sistema',
        menu: `${totalAccesorios} referencias · ${totalSistemas} sistemas`,
        sub: `${totalSistemas} sistemas · ${totalAccesorios} referencias`,
        desc: 'Encuentre controles, soportes, tubos, topes y rodachinas por sistema, función o referencia. Compare las piezas para enrollables, Sheer Elegance, panel japonés, verticales, romanas y rieles.',
        google: 'Repuestos de persianas con foto y referencia: controles, soportes, tubos, topes y rodachinas por sistema, función o nombre. Girardot.',
        tag: `${totalAccesorios} referencias`,
        features: ['Enrollable · Panel japonés · Romana', 'Rieles · Macromadera · Vertical', 'Hanas · Flexiriel · Riel Luxury', 'Sheer Elegance'],
      },
      {
        href: '/productos/riel-cortina',
        nombre: 'Rieles para cortina',
        lema: 'Armados y listos para instalar',
        menu: 'Super · Pesado · Luxury · Flexi',
        sub: 'Super Riel · Pesado · Luxury · Flexiriel',
        desc: 'Sistema de riel para cortinas tradicionales vendido por metro lineal. Cuatro tipos según el peso de la cortina y nivel de acabado. Disponible sencillo o doble.',
        google: 'Rieles para cortina armados y listos para instalar: Super Riel, Tráfico Pesado, Luxury y Flexiriel, sencillos o dobles, por metro lineal. Girardot.',
        tag: 'Por metro lineal',
        features: ['Super Riel · Tráfico Pesado', 'Luxury · Flexiriel', 'Sencillo o doble', 'Curvas 90° disponibles'],
        ademas: { label: 'Riel con motor', href: '/productos/riel-motor' },
      },
      {
        href: '/productos/accesorios-toldos',
        nombre: 'Repuestos de toldo',
        lema: 'Brazos, motores, perfiles y telas',
        menu: 'Brazos · motores · lonas',
        sub: 'Brazos · Motores · Estructuras · Telas',
        desc: 'Insumos completos para toldos Octopus y Vértice: brazos de lujo en 6 longitudes, casquillos, empalmes, motores 50/100NW, controles remotos, perfiles frontales P-02, tejadillos y telas Acrysun/SUNPRO.',
        google: 'Repuestos de toldo: brazos Octopus y Vértice, casquillos, empalmes, motores, controles, perfiles y lonas acrílicas. Girardot y la región.',
        tag: '+60 referencias',
        features: ['Brazos Octopus 1.5–4.0m', 'Brazos Vértice 1.5–3.5m', 'Motores 50NW y 100NW', 'Telas Acrysun · SUNPRO · Clear Cristal'],
      },
      {
        href: '/productos/accesorios-pergolas',
        nombre: 'Repuestos de pérgola de lona',
        lema: 'Tubos, guías, bridas, poleas y kits',
        menu: 'Tubos · bridas · poleas',
        sub: 'Tubos · Guías · Bridas · Poleas · Kits',
        desc: 'Referencias de insumos y accesorios para instalación de pérgolas palillería: tubos estructurales 80×80 y 80×40, guías, palillos dobles, soportes de pared, poleas, bridas con rodamiento y kits de unión.',
        google: 'Repuestos de pérgola de lona: tubos estructurales, guías, palillos, soportes de pared, poleas, bridas y kits de unión, en blanco o negro. Girardot.',
        tag: '25 referencias',
        features: ['Tubos y guías aluminio', 'Bridas 90mm / 60mm / 30mm', 'Poleas dobles blanco y negro', 'Kit Unión Derecha 80×80'],
      },
      {
        href: '/productos/pergolas-metalicas/accesorios',
        nombre: 'Ferretería de pérgola metálica',
        lema: 'Del chazo a la tapa del perfil',
        menu: '108 piezas con foto · perfilería y anclajes',
        sub: '108 referencias · 12 grupos · cada una con foto',
        desc: 'Todo lo que lleva una pérgola metálica, del chazo a la tapa del perfil: perfilería estructural (tubo cuadrado y rectangular, IPE, canal, ángulo), anclajes químicos y expansivos, pernos y tornillería inoxidable, herrajes, policarbonato y teja, canal y bajante, sellado, acabado, eléctrico y confort. Con el kit de referencia para una pérgola de 3 × 4 m.',
        google: 'Ferretería de pérgola metálica: 108 piezas con foto en 12 grupos, de la perfilería y los anclajes a la tornillería inoxidable y el policarbonato.',
        tag: 'Con foto · sin precios',
        features: ['Perfilería: tubo A500, IPE, canal, ángulo', 'Anclaje químico y expansivo', 'Tornillería y pernos inoxidables', 'Kit 3 × 4 m y 9 reglas de fijación'],
      },
    ],
  },
]

export const totalProductos = familias.reduce((n, f) => n + f.productos.length, 0)

/** Ruta sin el ancla (#...). */
export const sinAncla = (href: string) => href.split('#')[0]

export function buscarProducto(href: string): { familia: Familia; producto: Producto } | null {
  for (const familia of familias) {
    const producto = familia.productos.find((p) => p.href === href)
    if (producto) return { familia, producto }
  }
  return null
}

/** Familia a la que pertenece una ruta (por su producto o por su página de entrada). */
export function familiaDeRuta(pathname: string): Familia | null {
  const porProducto = familias.find((f) => f.productos.some((p) => p.href === pathname))
  if (porProducto) return porProducto
  return familias.find((f) => !f.href.includes('#') && f.href === pathname) || null
}

/* ─── Lo que ve Google ─────────────────────────────────────────────── */

/**
 * Título, descripción y dirección oficial PROPIOS de una página.
 *
 * Antes el diseño general declaraba la portada como dirección oficial de todas las
 * páginas y 19 de las 25 de producto salían con el mismo título de pestaña.
 */
export function metaPagina(ruta: string, titulo: string, descripcion: string, extra: Partial<Metadata> = {}): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: `${titulo} | ${SITE_NAME}`,
      description: descripcion,
      url: ruta,
      siteName: SITE_NAME,
      locale: 'es_CO',
      type: 'website',
      images: [{ url: IMAGEN_SITIO, width: 1920, height: 1080, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${titulo} | ${SITE_NAME}`,
      description: descripcion,
      images: [IMAGEN_SITIO],
    },
    ...extra,
  }
}

/** Lo mismo, para una página de producto: el título de la pestaña es el nombre del producto. */
export function metaProducto(href: string): Metadata {
  const encontrado = buscarProducto(href)
  if (!encontrado) throw new Error(`catalogo: no existe el producto ${href}`)
  return metaPagina(href, encontrado.producto.nombre, encontrado.producto.google)
}

/* ─── Formulario de cotización ─────────────────────────────────────── */

export const OPCIONES_ASESORIA = ['Varios productos — necesito asesoría', 'No sé — necesito orientación']

/** Nombres que usaban los enlaces viejos del formulario, llevados al nombre actual. */
export const NOMBRES_VIEJOS: Record<string, string> = {
  'Toldo de brazos extensibles': 'Toldo de brazos',
  'Toldo romano corredizo': 'Toldo romano',
  'Pérgola de lona (Palillería)': 'Pérgola de lona',
  'Panel Japonés': 'Panel japonés',
  'Sistema Vintage': 'Vintage',
  'Colección Cortina 2026': 'Cortinas',
  'Línea Lienzo': 'Lienzos',
  'Papel de Colgadura Safra Living': 'Papel de colgadura',
  'Motorización (motor Wi-Fi)': 'Motorización',
  'Persiana Vertical Manual': 'Verticales',
}
