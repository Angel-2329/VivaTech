const MENSAJES_AVANCE = [
  '¡Muy bien! Tu avance quedó guardado',
  '¡Vas muy bien! Actividad guardada',
  '¡Excelente! Sigue así',
]

export function mensajeDeAvance(numeroPaso) {
  return MENSAJES_AVANCE[numeroPaso % MENSAJES_AVANCE.length]
}

const ERRORES_AL_GUARDAR = {
  error_conexion: 'Parece que no hay internet. Revisa tu conexión y vuelve a intentarlo.',
  paso_fuera_de_secuencia: 'Primero termina la actividad anterior. Regresa con "Actividad anterior".',
  curso_cerrado: 'Este curso ya cerró y no se puede empezar. Pregunta a tu maestra o maestro.',
  curso_retirado: 'Este curso fue retirado y ya no se puede avanzar.',
  sesion_requerida: 'Tu sesión terminó. Vuelve a entrar para seguir con el módulo.',
}

export function mensajeErrorAlGuardar(error) {
  if (error?.estado === 401) return ERRORES_AL_GUARDAR.sesion_requerida
  if (error?.estado === 403) {
    return error.codigo === 'cuenta_desactivada'
      ? 'Tu cuenta está desactivada. Consulta a la persona responsable de Viva Tech.'
      : 'No tienes permiso para guardar el avance de este módulo.'
  }
  return ERRORES_AL_GUARDAR[error?.codigo] ?? 'Algo falló al guardar. Espera un momento y vuelve a intentarlo.'
}


export function sePuedeReintentar(error) {
  if (error?.estado === 401 || error?.estado === 403) return false
  return !['paso_fuera_de_secuencia', 'curso_cerrado', 'curso_retirado', 'sesion_requerida'].includes(
    error?.codigo,
  )
}
