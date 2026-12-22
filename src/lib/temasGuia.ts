/**
 * Los problemas del centro de guías, dichos por el cliente. Van aparte de las respuestas
 * para que el menú y el inicio los lean sin cargar todo el banco de preguntas.
 */

export type Tema = {
  slug: string
  /** El problema, dicho por el cliente. */
  titulo: string
  corto: string
  /** Renglón pequeño del menú: de qué trata. */
  pista: string
  /** Título para la pestaña y para Google. */
  google: string
  intro: string
}

export const temas: Tema[] = [
  { slug: 'calor-y-resplandor', titulo: 'Entra mucho sol y calor', corto: 'Sol y calor', pista: 'Screen, apertura de la tela, por fuera del vidrio', google: 'Sol y calor en la ventana: qué persiana poner en clima cálido', intro: 'El sol de la tarde calienta el cuarto y encandila. Aquí está qué poner en cada ventana, qué significa la apertura de una tela y cuándo conviene instalar por fuera.' },
  { slug: 'privacidad', titulo: 'No quiero que me vean', corto: 'Privacidad', pista: 'De día, de noche y sistema dúo', google: 'Privacidad con persianas: qué se ve de día y de noche', intro: 'Qué tanto se ve hacia adentro depende de la tela, de la luz y de la hora. Aquí está qué esperar de día y de noche, y cuándo hace falta una segunda persiana.' },
  { slug: 'oscuridad', titulo: 'Necesito oscurecer el cuarto', corto: 'Oscuridad', pista: 'Blackout, cenefa y tapaluz', google: 'Blackout y oscuridad: por dónde entra la luz y qué hacer', intro: 'Para dormir o ver televisión. Aquí está por dónde entra la luz en un blackout, qué es normal y qué se puede corregir.' },
  { slug: 'fallas', titulo: 'Mi persiana tiene una falla', corto: 'Fallas y reparación', pista: 'Se baja sola, tela caída, cadena dura', google: 'Fallas de persianas: se baja sola, se cayó la tela, cadena dura', intro: 'Se baja sola, se cayó la tela, la cadena está dura. Aquí está qué hacer mientras la revisamos y qué se puede conservar.' },
  { slug: 'cuidado', titulo: 'Cómo cuidarla y limpiarla', corto: 'Cuidado', pista: 'Limpieza, cadena y mantenimiento', google: 'Cuidado y limpieza de persianas en clima cálido', intro: 'Lo que alarga la vida de una persiana en clima cálido: cómo usar la cadena, cómo limpiarla y cada cuánto hacerle mantenimiento.' },
  { slug: 'antes-de-comprar', titulo: 'Antes de comprar', corto: 'Antes de comprar', pista: 'Medidas, tiempos, instalación y garantía', google: 'Antes de comprar persianas: medidas, tiempos, instalación y garantía', intro: 'Dónde atendemos, quién mide, cuánto se demora, qué incluye la instalación y qué garantía tiene.' },
]
