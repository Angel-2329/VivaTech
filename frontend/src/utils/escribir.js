// Ayudas para la práctica de escribir (copiar un número del recibo)

// Los números largos se ven en grupos de 4, como vienen en el recibo: 1234 5678 9012
export function agruparDigitos(texto) {
  if (texto.includes('.') || texto.length <= 6) return [texto]
  const grupos = []
  for (let inicio = 0; inicio < texto.length; inicio += 4) grupos.push(texto.slice(inicio, inicio + 4))
  return grupos
}

// Solo deja números (y un punto si la respuesta es una cantidad con centavos)
export function limpiarEscrito(texto, conPunto) {
  const permitido = conPunto ? texto.replace(/[^0-9.]/g, '') : texto.replace(/[^0-9]/g, '')
  if (!conPunto) return permitido
  const [enteros, ...resto] = permitido.split('.')
  return resto.length ? `${enteros}.${resto.join('')}` : enteros
}

const ORDINALES = ['primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo']

// Compara lo escrito con la respuesta y explica el problema en palabras sencillas
export function revisarEscrito(escrito, respuesta) {
  if (escrito === respuesta) return null
  const posicion = [...respuesta].findIndex((caracter, indice) => escrito[indice] !== caracter)

  if (posicion === -1 || posicion >= escrito.length) {
    const faltan = respuesta.length - escrito.length
    if (faltan > 0) {
      return { posicion: null, texto: faltan === 1 ? 'Te falta 1 número. Compara con tu recibo.' : `Te faltan ${faltan} números. Compara con tu recibo.` }
    }
    const sobran = escrito.length - respuesta.length
    return { posicion: respuesta.length, texto: sobran === 1 ? 'Escribiste 1 número de más.' : `Escribiste ${sobran} números de más.` }
  }

  const cual = ORDINALES[posicion] ? `El ${ORDINALES[posicion]} número` : `El número ${posicion + 1}`
  const esperado = respuesta[posicion] === '.' ? 'el punto' : respuesta[posicion]
  const puesto = escrito[posicion] === '.' ? 'el punto' : escrito[posicion]
  return { posicion, texto: `${cual} debe ser ${esperado}, no ${puesto}. Compara con tu recibo.` }
}
