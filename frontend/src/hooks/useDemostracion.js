import { useEffect, useState } from 'react'

// Cuánto dura cada momento de la demostración «Mira cómo se hace» (milisegundos).
// mirar: se ve la pantalla · mover: la mano llega al botón · tocar: lo toca · listo: termina.
export const DURACION_FASE = { mirar: 1600, mover: 1800, tocar: 1500, listo: 2600 }

// Demostración de un solo botón (práctica de tocar)
export const SECUENCIA_TOQUE = ['mirar', 'mover', 'tocar', 'listo'].map((fase) => ({ fase, pantalla: 0 }))

// Demostración que recorre varias pantallas, una tras otra
export function secuenciaPantallas(total) {
  const secuencia = []
  for (let pantalla = 0; pantalla < total; pantalla++) {
    for (const fase of ['mirar', 'mover', 'tocar']) secuencia.push({ fase, pantalla })
  }
  secuencia.push({ fase: 'listo', pantalla: total - 1 })
  return secuencia
}

// iniciarSola: en las prácticas guiadas la demostración empieza al abrir la actividad
export function useDemostracion(secuencia = SECUENCIA_TOQUE, { iniciarSola = false } = {}) {
  const [posicion, setPosicion] = useState(iniciarSola ? 0 : -1)
  const momento = posicion >= 0 ? secuencia[posicion] : null

  useEffect(() => {
    if (posicion < 0) return undefined
    const espera = setTimeout(() => {
      setPosicion((actual) => (actual + 1 < secuencia.length ? actual + 1 : -1))
    }, DURACION_FASE[secuencia[posicion].fase])
    return () => clearTimeout(espera)
  }, [posicion, secuencia])

  return {
    fase: momento?.fase ?? null,
    pantalla: momento?.pantalla ?? null,
    activa: momento !== null,
    iniciar: () => setPosicion(0),
    detener: () => setPosicion(-1),
  }
}
