// Vista de estudiante para maestros (observación 7 de la docente).
// Todo maestro puede tomar cursos como estudiante. La vista depende de la dirección:
// si un maestro está en /estudiante/... ve la plataforma como estudiante.

export const RUTA_VISTA_ESTUDIANTE = '/estudiante'
export const RUTA_VISTA_MAESTRO = '/maestro'

export function puedeVerComoEstudiante(usuario) {
  return usuario?.rol === 'maestro'
}

export function enVistaEstudiante(usuario, ruta) {
  if (!puedeVerComoEstudiante(usuario)) return false
  return ruta === RUTA_VISTA_ESTUDIANTE || ruta.startsWith(`${RUTA_VISTA_ESTUDIANTE}/`)
}
