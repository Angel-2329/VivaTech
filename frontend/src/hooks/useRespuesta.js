import { useState } from 'react'

// Después de estos errores se marca la respuesta correcta para que nadie se quede atorado
export const INTENTOS_PARA_AYUDA = 2

export function useRespuesta(correcta) {
  const [acerto, setAcerto] = useState(false)
  const [ultimaIncorrecta, setUltimaIncorrecta] = useState(null)
  const [intentosFallidos, setIntentosFallidos] = useState(0)

  function elegir(idOpcion) {
    if (acerto) return

    if (idOpcion === correcta) {
      setAcerto(true)
      setUltimaIncorrecta(null)
    } else {
      setUltimaIncorrecta(idOpcion)
      setIntentosFallidos((numero) => numero + 1)
    }
  }

  const mostrarAyuda = !acerto && intentosFallidos >= INTENTOS_PARA_AYUDA

  return { acerto, ultimaIncorrecta, intentosFallidos, mostrarAyuda, elegir }
}

export function clasesOpcion(base, { esCorrectaElegida, esIncorrectaElegida, esSugerida }) {
  return [
    base,
    esCorrectaElegida && 'vt-sim-highlight is-correcta',
    esIncorrectaElegida && 'is-incorrecta',
    esSugerida && 'is-sugerida',
  ]
    .filter(Boolean)
    .join(' ')
}
