// Arma el texto que se lee en voz alta con el botón «Escuchar».
// Lee lo mismo que la persona ve, en el mismo orden.

const LETRAS = ['A', 'B', 'C', 'D']

function terminarFrase(texto) {
  const limpio = texto?.trim()
  if (!limpio) return ''
  return /[.!?¡¿:]$/.test(limpio) ? limpio : `${limpio}.`
}

export function textoParaEscuchar(paso) {
  if (!paso) return ''
  const partes = [terminarFrase(paso.instruccion)]

  for (const recurso of paso.recursos ?? []) {
    if (recurso.tipo === 'lista') partes.push(...recurso.elementos.map(terminarFrase))
    if (recurso.tipo === 'aviso') partes.push(`Importante: ${terminarFrase(recurso.texto)}`)
    if (recurso.tipo === 'palabra') partes.push(`Palabra nueva: ${terminarFrase(recurso.termino)} ${terminarFrase(recurso.significado)}`)
  }

  const actividad = paso.actividad
  if (actividad?.tipo === 'opcion') {
    partes.push(terminarFrase(actividad.pregunta))
    actividad.opciones?.forEach((opcion, posicion) => {
      partes.push(`Opción ${LETRAS[posicion] ?? posicion + 1}: ${terminarFrase(opcion.texto)}`)
    })
  }

  if (actividad?.tipo === 'toque') {
    const titulo = actividad.pantalla?.titulo
    if (titulo) partes.push(`En el celular de práctica está la pantalla ${terminarFrase(titulo)}`)
    if (actividad.pantalla?.subtitulo) partes.push(terminarFrase(actividad.pantalla.subtitulo))
    const botones = actividad.opciones?.map((opcion) => opcion.texto.trim()).filter(Boolean) ?? []
    if (botones.length) partes.push(`Los botones son: ${botones.join(', ')}.`)
  }

  if (actividad?.tipo === 'pantallas') {
    const primera = actividad.pantallas?.[0]
    if (primera) partes.push(`En el celular de práctica está la pantalla ${terminarFrase(primera.titulo)}`)
    if (primera?.subtitulo) partes.push(terminarFrase(primera.subtitulo))
  }

  if (actividad?.tipo === 'escribir') {
    const resaltado = actividad.recibo?.datos?.find((dato) => dato.resaltado)
    if (resaltado) partes.push(`En tu recibo, el dato ${resaltado.etiqueta} es ${terminarFrase(resaltado.valor)}`)
    partes.push(`Escríbelo en el campo ${actividad.etiqueta} con el teclado de números y toca Listo.`)
  }

  if (actividad?.tipo === 'mensajes') {
    const mensaje = actividad.mensajes?.find((elemento) => elemento.id === actividad.revisar)
    if (mensaje) partes.push(`El mensaje nuevo es de ${terminarFrase(mensaje.remitente)} Dice: ${terminarFrase(mensaje.texto)}`)
    partes.push('¿Este mensaje es confiable o es un engaño?')
  }

  return partes.filter(Boolean).join(' ')
}

export function puedeEscuchar() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}
