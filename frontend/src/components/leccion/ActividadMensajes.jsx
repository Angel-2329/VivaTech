import { useState } from 'react'
import TelefonoSimulado from '../simulador/TelefonoSimulado.jsx'
import { BotonContinuar } from './RespuestaActividad.jsx'
import './Actividades.css'

const RESPUESTAS = [
  { valor: 'confiable', texto: 'Es confiable', icono: 'verified_user' },
  { valor: 'engano', texto: 'Es un engaño', icono: 'gpp_maybe' },
]

// ¿Real o engaño? La persona abre el mensaje marcado en la app de Mensajes y decide
function ActividadMensajes({ actividad, guardando, onCompletar }) {
  const [abierto, setAbierto] = useState(false)
  const [elegida, setElegida] = useState(null)
  const [intentosFallidos, setIntentosFallidos] = useState(0)
  const mensaje = actividad.mensajes.find((elemento) => elemento.id === actividad.revisar)
  const acerto = elegida === actividad.respuesta
  const esEngano = actividad.respuesta === 'engano'

  function responder(valor) {
    if (acerto) return
    setElegida(valor)
    if (valor !== actividad.respuesta) setIntentosFallidos((actual) => actual + 1)
  }

  return (
    <div className="vt-stack actividad-simulador">
      <TelefonoSimulado etiqueta="Pantalla de práctica: Mensajes">
        {abierto ? (
          <Conversacion mensaje={mensaje} onRegresar={() => setAbierto(false)} />
        ) : (
          <Bandeja mensajes={actividad.mensajes} revisar={actividad.revisar} onAbrir={() => setAbierto(true)} />
        )}
      </TelefonoSimulado>

      {!abierto && (
        <p className="vt-body-lg actividad-simulador__centro">
          Toca el mensaje marcado como <strong>Nuevo</strong> para leerlo.
        </p>
      )}

      {abierto && (
        <div className="vt-stack vt-stack-sm actividad-simulador__centro">
          <p className="vt-headline-sm">¿Este mensaje es confiable o es un engaño?</p>
          <div className="decision-mensaje">
            {RESPUESTAS.map((respuesta) => {
              const marcada = elegida === respuesta.valor
              const clases = [
                'decision-mensaje__boton',
                `is-${respuesta.valor}`,
                marcada && acerto && 'is-correcta',
                marcada && !acerto && 'is-incorrecta',
              ]
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={respuesta.valor}
                  type="button"
                  className={clases}
                  onClick={() => responder(respuesta.valor)}
                  aria-pressed={marcada}
                  aria-disabled={acerto && !marcada ? 'true' : undefined}
                >
                  <span className="vt-icon" aria-hidden="true">
                    {respuesta.icono}
                  </span>
                  {respuesta.texto}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div aria-live="polite">
        {acerto && (
          <div className="vt-alert vt-alert-success">
            <span className="vt-icon" aria-hidden="true">
              check_circle
            </span>
            <div className="vt-alert__content">
              <p className="vt-alert__title">{actividad.mensajeAcierto}</p>
              <Senales senales={actividad.senales} esEngano={esEngano} />
            </div>
          </div>
        )}
        {elegida && !acerto && (
          <div key={intentosFallidos} className="vt-alert vt-alert-warning">
            <span className="vt-icon" aria-hidden="true">
              lightbulb
            </span>
            <div className="vt-alert__content">
              <p className="vt-alert__title">Fíjate bien. Inténtalo otra vez</p>
              <p>{actividad.pista}</p>
              <Senales senales={actividad.senales} esEngano={esEngano} />
            </div>
          </div>
        )}
      </div>

      {acerto && (
        <div className="vt-alert vt-alert-warning">
          <span className="vt-icon" aria-hidden="true">
            shield
          </span>
          <p className="vt-alert__content">
            <strong>Qué hacer: </strong>
            {actividad.consejo}
          </p>
        </div>
      )}

      {acerto && <BotonContinuar guardando={guardando} onCompletar={onCompletar} />}
    </div>
  )
}

function Senales({ senales, esEngano }) {
  return (
    <>
      <p>{esEngano ? 'Señales de que es un engaño:' : 'Señales de que es confiable:'}</p>
      <ul className="senales-mensaje">
        {senales.map((senal) => (
          <li key={senal}>{senal}</li>
        ))}
      </ul>
    </>
  )
}

function Bandeja({ mensajes, revisar, onAbrir }) {
  return (
    <div className="app-mensajes">
      <p className="app-mensajes__encabezado">
        <span className="vt-icon" aria-hidden="true">
          sms
        </span>
        Mensajes
      </p>
      <ul className="app-mensajes__lista" aria-label="Mensajes recibidos">
        {mensajes.map((mensaje) => {
          const esElQueSeRevisa = mensaje.id === revisar
          return (
            <li key={mensaje.id}>
              <button
                type="button"
                className={`app-mensajes__fila${esElQueSeRevisa ? ' is-nuevo' : ''}`}
                onClick={esElQueSeRevisa ? onAbrir : undefined}
                aria-disabled={esElQueSeRevisa ? undefined : 'true'}
              >
                <Avatar mensaje={mensaje} />
                <span className="app-mensajes__resumen">
                  <span className="app-mensajes__de">
                    <span>{mensaje.remitente}</span>
                    <small>{esElQueSeRevisa ? <span className="app-mensajes__nuevo">Nuevo</span> : mensaje.hora}</small>
                  </span>
                  <span className="app-mensajes__vista">{mensaje.texto}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Conversacion({ mensaje, onRegresar }) {
  return (
    <div className="app-mensajes">
      <p className="app-mensajes__encabezado">
        <button type="button" className="app-mensajes__regresar" onClick={onRegresar}>
          <span className="vt-icon" aria-hidden="true">
            arrow_back
          </span>
          <span className="vt-visually-hidden">Regresar a los mensajes</span>
        </button>
        <Avatar mensaje={mensaje} />
        {mensaje.remitente}
      </p>
      <div className="app-mensajes__conversacion">
        <span className="app-mensajes__hora">{mensaje.hora}</span>
        <p className="app-mensajes__burbuja">
          <TextoConEnlaces texto={mensaje.texto} />
        </p>
      </div>
    </div>
  )
}

// Las direcciones web se ven subrayadas, como en un celular, pero no se pueden abrir
const DIRECCION_WEB = /((?:https?:\/\/)?[\w-]+(?:\.[\w-]+)*\.(?:com|net|org|mx|xyz|info|site|online|link|top)(?:\/\S*)?)/gi

function TextoConEnlaces({ texto }) {
  return texto.split(DIRECCION_WEB).map((parte, posicion) =>
    posicion % 2 === 1 ? (
      <span key={posicion} className="app-mensajes__enlace">
        {parte}
      </span>
    ) : (
      parte
    ),
  )
}

function Avatar({ mensaje }) {
  return (
    <span className={`app-mensajes__avatar${mensaje.esBanco ? ' is-banco' : ''}`} aria-hidden="true">
      {mensaje.esBanco ? 'BO' : <span className="vt-icon">person</span>}
    </span>
  )
}

export default ActividadMensajes
