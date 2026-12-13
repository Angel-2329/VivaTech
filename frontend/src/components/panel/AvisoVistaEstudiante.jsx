import { Link, useLocation } from 'react-router'
import { useSesion } from '../../context/SesionContext.jsx'
import { RUTA_VISTA_MAESTRO, enVistaEstudiante } from '../../utils/vistaEstudiante.js'

// Aviso para que el maestro sepa que está viendo la plataforma como estudiante
function AvisoVistaEstudiante() {
  const { usuario } = useSesion()
  const { pathname } = useLocation()

  if (!enVistaEstudiante(usuario, pathname)) return null

  return (
    <div className="vt-alert vt-alert-info vt-alert-soft vista-estudiante" role="status">
      <span className="vt-icon" aria-hidden="true">
        school
      </span>
      <div className="vt-alert__content vt-cluster vista-estudiante__contenido">
        <p>Estás en tu vista de estudiante. Tu avance y tus certificados se guardan en tu cuenta.</p>
        <Link className="vt-btn vt-btn-secondary vt-btn-sm" to={RUTA_VISTA_MAESTRO}>
          Volver a vista de maestro
        </Link>
      </div>
    </div>
  )
}

export default AvisoVistaEstudiante
