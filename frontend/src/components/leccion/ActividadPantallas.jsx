import { useMemo, useState } from 'react'
import { secuenciaPantallas, useDemostracion } from '../../hooks/useDemostracion.js'
import { useRespuesta } from '../../hooks/useRespuesta.js'
import { textoDemostracion } from '../../utils/demostracion.js'
import BotonesApp from '../simulador/BotonesApp.jsx'
import EncabezadoAppBanco from '../simulador/EncabezadoAppBanco.jsx'
import TelefonoSimulado from '../simulador/TelefonoSimulado.jsx'
import ControlesDemostracion from './ControlesDemostracion.jsx'
import { BotonContinuar, MensajesRespuesta } from './RespuestaActividad.jsx'
import './Actividades.css'

// Cuánto se queda el «¡Correcto!» antes de pasar a la siguiente pantalla
const ESPERA_SIGUIENTE = 900

// Una sola tarea que se hace tocando botones en varias pantallas seguidas, como pagar de verdad
function ActividadPantallas({ actividad, guardando, onCompletar }) {
  const total = actividad.pantallas.length
  const [actual, setActual] = useState(0)
  const [terminada, setTerminada] = useState(false)
  const guiada = actividad.guiada === true
  const secuencia = useMemo(() => secuenciaPantallas(total), [total])
  const demostracion = useDemostracion(secuencia, { iniciarSola: guiada })
  const [yaLaVio, setYaLaVio] = useState(guiada)

  // Durante la demostración se muestra la pantalla que la mano está enseñando
  const indice = demostracion.activa ? demostracion.pantalla : actual
  const pantalla = actividad.pantallas[indice]
  const textoBoton = pantalla.opciones.find((opcion) => opcion.id === pantalla.correcta)?.texto ?? ''

  function verDemostracion() {
    setYaLaVio(true)
    setActual(0)
    demostracion.iniciar()
  }

  function alAcertar() {
    setTimeout(() => {
      if (actual + 1 < total) setActual(actual + 1)
      else setTerminada(true)
    }, ESPERA_SIGUIENTE)
  }

  return (
    <div className="vt-stack actividad-simulador">
      {!terminada && (
        <ControlesDemostracion
          demostracion={demostracion}
          yaLaVio={yaLaVio}
          texto={textoDemostracion(demostracion.fase ?? (yaLaVio ? 'listo' : null), pantalla.titulo, textoBoton)}
          onVer={verDemostracion}
        />
      )}

      {!terminada && <ProgresoPantallas actual={indice + 1} total={total} />}

      {terminada ? (
        <PantallaFinal final={actividad.final} />
      ) : (
        // key: cada pantalla empieza sin errores ni ayuda
        <PantallaPractica
          key={`${indice}-${demostracion.activa}`}
          pantalla={pantalla}
          faseDemostracion={demostracion.fase}
          onAcertar={alAcertar}
        />
      )}

      {terminada && (
        <>
          <div className="vt-alert vt-alert-success" aria-live="polite">
            <span className="vt-icon" aria-hidden="true">
              check_circle
            </span>
            <p className="vt-alert__content">{actividad.mensajeAcierto}</p>
          </div>
          <BotonContinuar guardando={guardando} onCompletar={onCompletar} />
        </>
      )}
    </div>
  )
}

function ProgresoPantallas({ actual, total }) {
  return (
    <p className="progreso-pantallas">
      <span className="progreso-pantallas__barras" aria-hidden="true">
        {Array.from({ length: total }, (_, posicion) => (
          <span
            key={posicion}
            className={posicion < actual - 1 ? 'is-hecha' : posicion === actual - 1 ? 'is-actual' : undefined}
          />
        ))}
      </span>
      Pantalla {actual} de {total}
    </p>
  )
}

function PantallaPractica({ pantalla, faseDemostracion, onAcertar }) {
  const respuesta = useRespuesta(pantalla.correcta)
  const { acerto, ultimaIncorrecta, intentosFallidos, mostrarAyuda, elegir } = respuesta

  function tocar(id) {
    if (acerto) return
    elegir(id)
    if (id === pantalla.correcta) onAcertar()
  }

  let aviso = null
  if (acerto) {
    aviso = (
      <p className="app-banco__aviso is-correcto" aria-hidden="true">
        <span className="vt-icon">check_circle</span>
        ¡Correcto!
      </p>
    )
  } else if (ultimaIncorrecta) {
    aviso = (
      <p key={intentosFallidos} className="app-banco__aviso is-incorrecto" aria-hidden="true">
        <span className="vt-icon">info</span>
        Ese no es. Intenta otra vez
      </p>
    )
  }

  return (
    <>
      <TelefonoSimulado etiqueta={`Pantalla de práctica: ${pantalla.titulo}`} aviso={aviso} barraInferior={!pantalla.datos}>
        <EncabezadoAppBanco titulo={pantalla.titulo} />
        <div className="app-banco__contenido">
          {pantalla.subtitulo && <p className="app-banco__subtitulo">{pantalla.subtitulo}</p>}
          {pantalla.datos && (
            <dl className="app-banco__resumen">
              {pantalla.datos.map((dato) => (
                <div key={dato.etiqueta}>
                  <dt>{dato.etiqueta}</dt>
                  <dd>{dato.valor}</dd>
                </div>
              ))}
            </dl>
          )}
          <BotonesApp
            opciones={pantalla.opciones}
            correcta={pantalla.correcta}
            acerto={acerto}
            ultimaIncorrecta={ultimaIncorrecta}
            intentosFallidos={intentosFallidos}
            mostrarAyuda={mostrarAyuda}
            onElegir={tocar}
            faseDemostracion={faseDemostracion}
            estilo={pantalla.datos ? 'confirmar' : 'auto'}
          />
        </div>
      </TelefonoSimulado>

      {!faseDemostracion && (
        <MensajesRespuesta
          {...respuesta}
          acerto={false}
          pista={pantalla.pista}
          textoAyuda="Te marcamos con una mano el botón correcto. Tócalo para seguir."
        />
      )}
    </>
  )
}

function PantallaFinal({ final }) {
  return (
    <TelefonoSimulado etiqueta={`Pantalla de práctica: ${final?.titulo ?? 'Listo'}`}>
      <EncabezadoAppBanco titulo={final?.titulo ?? 'Listo'} />
      <div className="app-banco__contenido app-banco__final">
        <span className="vt-icon" aria-hidden="true">
          check_circle
        </span>
        <p className="app-banco__subtitulo">{final?.titulo ?? '¡Listo!'}</p>
        {final?.texto && <p>{final.texto}</p>}
      </div>
    </TelefonoSimulado>
  )
}

export default ActividadPantallas
