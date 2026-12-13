import ActividadEscribir from './ActividadEscribir.jsx'
import ActividadLectura from './ActividadLectura.jsx'
import ActividadMensajes from './ActividadMensajes.jsx'
import ActividadOpcion from './ActividadOpcion.jsx'
import ActividadPantallas from './ActividadPantallas.jsx'
import ActividadToque from './ActividadToque.jsx'
import BotonEscuchar from './BotonEscuchar.jsx'
import RecursosPaso from './RecursosPaso.jsx'
import TextoConPalabras from './TextoConPalabras.jsx'
import { textoParaEscuchar } from '../../utils/escuchar.js'

function PasoLeccion({ paso, guardando, onCompletar, idTitulo = 'titulo-paso' }) {
  const iconos = paso.recursos?.filter((recurso) => recurso.tipo === 'icono') ?? []
  const otrosRecursos = paso.recursos?.filter((recurso) => recurso.tipo !== 'icono') ?? []
  const palabras = paso.recursos?.filter((recurso) => recurso.tipo === 'palabra') ?? []

  return (
    <section className="vt-card vt-stack leccion__paso" aria-labelledby={idTitulo}>

      <div className="leccion__instruccion">
        <RecursosPaso recursos={iconos} />
        <TextoConPalabras className="vt-body-lg" texto={paso.instruccion} palabras={palabras} />
      </div>

      <BotonEscuchar texto={textoParaEscuchar(paso)} />

      <RecursosPaso recursos={otrosRecursos} />

      {/* key: cada paso empieza su actividad desde cero */}
      <Actividad key={paso.idPaso} actividad={paso.actividad} guardando={guardando} onCompletar={onCompletar} />
    </section>
  )
}


function Actividad({ actividad, guardando, onCompletar }) {
  if (actividad?.tipo === 'lectura') {
    return <ActividadLectura guardando={guardando} onCompletar={onCompletar} />
  }

  if (actividad?.tipo === 'toque') {
    return <ActividadToque actividad={actividad} guardando={guardando} onCompletar={onCompletar} />
  }

  if (actividad?.tipo === 'opcion') {
    return <ActividadOpcion actividad={actividad} guardando={guardando} onCompletar={onCompletar} />
  }

  if (actividad?.tipo === 'pantallas') {
    return <ActividadPantallas actividad={actividad} guardando={guardando} onCompletar={onCompletar} />
  }

  if (actividad?.tipo === 'escribir') {
    return <ActividadEscribir actividad={actividad} guardando={guardando} onCompletar={onCompletar} />
  }

  if (actividad?.tipo === 'mensajes') {
    return <ActividadMensajes actividad={actividad} guardando={guardando} onCompletar={onCompletar} />
  }

  return (
    <div className="vt-alert vt-alert-warning" role="alert">
      <span className="vt-icon" aria-hidden="true">
        warning
      </span>
      <p className="vt-alert__content">
        No pudimos mostrar esta actividad. Avísale a tu maestra o maestro.
      </p>
    </div>
  )
}

export default PasoLeccion
