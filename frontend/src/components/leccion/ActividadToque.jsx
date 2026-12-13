import { useState } from 'react'
import { useDemostracion } from '../../hooks/useDemostracion.js'
import { useRespuesta } from '../../hooks/useRespuesta.js'
import { textoDemostracion } from '../../utils/demostracion.js'
import BotonesApp from '../simulador/BotonesApp.jsx'
import EncabezadoAppBanco from '../simulador/EncabezadoAppBanco.jsx'
import TelefonoSimulado from '../simulador/TelefonoSimulado.jsx'
import ControlesDemostracion from './ControlesDemostracion.jsx'
import { BotonContinuar, MensajesRespuesta } from './RespuestaActividad.jsx'
import './Actividades.css'

function ActividadToque({ actividad, guardando, onCompletar }) {
  const respuesta = useRespuesta(actividad.correcta)
  const { acerto, ultimaIncorrecta, intentosFallidos, mostrarAyuda, elegir } = respuesta
  // Práctica guiada: la demostración empieza sola al abrir la actividad
  const guiada = actividad.guiada === true
  const demostracion = useDemostracion(undefined, { iniciarSola: guiada })
  const [yaLaVio, setYaLaVio] = useState(guiada)
  const titulo = actividad.pantalla?.titulo ?? 'Banco Oaxaca'
  const textoBoton = actividad.opciones.find((opcion) => opcion.id === actividad.correcta)?.texto ?? ''

  let aviso = null
  if (acerto) {
    aviso = (
      <p className="app-banco__aviso is-correcto" aria-hidden="true">
        <span className="vt-icon">check_circle</span>
        ¡Correcto!
      </p>
    )
  } else if (ultimaIncorrecta && !demostracion.activa) {
    aviso = (
      <p key={intentosFallidos} className="app-banco__aviso is-incorrecto" aria-hidden="true">
        <span className="vt-icon">info</span>
        Ese no es. Intenta otra vez
      </p>
    )
  }

  return (
    <div className="vt-stack actividad-simulador">
      {!acerto && (
        <ControlesDemostracion
          demostracion={demostracion}
          yaLaVio={yaLaVio}
          texto={textoDemostracion(demostracion.fase ?? (yaLaVio ? 'listo' : null), titulo, textoBoton)}
          onVer={() => {
            setYaLaVio(true)
            demostracion.iniciar()
          }}
        />
      )}

      <TelefonoSimulado etiqueta={`Pantalla de práctica: ${titulo}`} aviso={aviso} barraInferior>
        <EncabezadoAppBanco titulo={titulo} />
        <div className="app-banco__contenido">
          {actividad.pantalla?.subtitulo && <p className="app-banco__subtitulo">{actividad.pantalla.subtitulo}</p>}
          <BotonesApp
            opciones={actividad.opciones}
            correcta={actividad.correcta}
            acerto={acerto}
            ultimaIncorrecta={ultimaIncorrecta}
            intentosFallidos={intentosFallidos}
            mostrarAyuda={mostrarAyuda}
            onElegir={elegir}
            faseDemostracion={demostracion.fase}
          />
        </div>
      </TelefonoSimulado>

      <MensajesRespuesta
        {...respuesta}
        mensajeAcierto={actividad.mensajeAcierto}
        pista={actividad.pista}
        textoAyuda="Te marcamos con una mano el botón correcto. Tócalo para seguir."
      />

      {acerto && <BotonContinuar guardando={guardando} onCompletar={onCompletar} />}
    </div>
  )
}

export default ActividadToque
