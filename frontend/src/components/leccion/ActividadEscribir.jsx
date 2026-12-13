import { useId, useState } from 'react'
import { INTENTOS_PARA_AYUDA } from '../../hooks/useRespuesta.js'
import { agruparDigitos, limpiarEscrito, revisarEscrito } from '../../utils/escribir.js'
import EncabezadoAppBanco from '../simulador/EncabezadoAppBanco.jsx'
import TelefonoSimulado from '../simulador/TelefonoSimulado.jsx'
import { BotonContinuar } from './RespuestaActividad.jsx'
import './Actividades.css'

const TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

// Copiar un dato del recibo de práctica con un teclado de números grande
function ActividadEscribir({ actividad, guardando, onCompletar }) {
  const idCampo = useId()
  const conPunto = actividad.respuesta.includes('.')
  const maximo = actividad.respuesta.length + 3
  const [escrito, setEscrito] = useState('')
  const [problema, setProblema] = useState(null)
  const [intentosFallidos, setIntentosFallidos] = useState(0)
  const [acerto, setAcerto] = useState(false)
  const mostrarAyuda = !acerto && intentosFallidos >= INTENTOS_PARA_AYUDA

  function cambiar(nuevo) {
    if (acerto) return
    setEscrito(limpiarEscrito(nuevo, conPunto).slice(0, maximo))
    setProblema(null)
  }

  function revisar() {
    if (acerto) return
    const resultado = revisarEscrito(escrito, actividad.respuesta)
    if (resultado) {
      setProblema(resultado)
      setIntentosFallidos((actual) => actual + 1)
    } else {
      setAcerto(true)
    }
  }

  const grupos = agruparDigitos(escrito)

  return (
    <div className="vt-stack actividad-simulador">
      <Recibo recibo={actividad.recibo} />

      <TelefonoSimulado etiqueta={`Pantalla de práctica: ${actividad.pantalla.titulo}`}>
        <EncabezadoAppBanco titulo={actividad.pantalla.titulo} />
        <div className="app-banco__contenido">
          {actividad.pantalla.subtitulo && <p className="app-banco__subtitulo">{actividad.pantalla.subtitulo}</p>}

          <div className="campo-app">
            <label htmlFor={idCampo} className="campo-app__etiqueta">
              {actividad.etiqueta}
            </label>
            {/* La caja muestra lo escrito en grupos, como en el recibo, y marca en rojo el número equivocado.
                El campo real queda encima, invisible: así funciona con el teclado de la computadora y con lectores de pantalla.
                inputMode none: en el celular no sale su teclado y se usa el de la práctica */}
            <div className={`campo-app__caja${problema ? ' is-error' : ''}${acerto ? ' is-correcta' : ''}`}>
              <input
                id={idCampo}
                className="campo-app__entrada"
                type="text"
                inputMode="none"
                autoComplete="off"
                value={escrito}
                onChange={(evento) => cambiar(evento.target.value)}
                onKeyDown={(evento) => {
                  if (evento.key === 'Enter') revisar()
                }}
                readOnly={acerto}
                aria-invalid={problema ? 'true' : undefined}
                aria-describedby={`${idCampo}-ayuda`}
              />
              <span className="campo-app__vista" aria-hidden="true">
                {escrito ? (
                  <DigitosMarcados grupos={grupos} posicionMala={problema?.posicion} />
                ) : (
                  <span className="campo-app__vacio">Toca los números de abajo</span>
                )}
              </span>
            </div>
            <p id={`${idCampo}-ayuda`} className={`campo-app__ayuda${problema ? ' is-error' : ''}`}>
              {problema ? 'Revisa el número marcado en rojo.' : actividad.ayuda ?? 'Lo encuentras en tu recibo.'}
            </p>
          </div>

          <div className="teclado-app" role="group" aria-label="Teclado de números">
            {TECLAS.map((tecla) => (
              <button key={tecla} type="button" onClick={() => cambiar(escrito + tecla)} disabled={acerto}>
                {tecla}
              </button>
            ))}
            {conPunto ? (
              <button type="button" onClick={() => cambiar(escrito + '.')} disabled={acerto}>
                .
              </button>
            ) : (
              <button
                type="button"
                className="teclado-app__borrar"
                onClick={() => cambiar(escrito.slice(0, -1))}
                disabled={acerto}
              >
                <span className="vt-icon" aria-hidden="true">
                  backspace
                </span>
                <span className="vt-visually-hidden">Borrar</span>
              </button>
            )}
            <button type="button" onClick={() => cambiar(escrito + '0')} disabled={acerto}>
              0
            </button>
            {conPunto && (
              <button
                type="button"
                className="teclado-app__borrar"
                onClick={() => cambiar(escrito.slice(0, -1))}
                disabled={acerto}
              >
                <span className="vt-icon" aria-hidden="true">
                  backspace
                </span>
                <span className="vt-visually-hidden">Borrar</span>
              </button>
            )}
            <button
              type="button"
              className={`teclado-app__listo${conPunto ? ' is-ancho' : ''}`}
              onClick={revisar}
              disabled={acerto || !escrito}
            >
              Listo
            </button>
          </div>
        </div>
      </TelefonoSimulado>

      <div aria-live="polite">
        {acerto && (
          <div className="vt-alert vt-alert-success">
            <span className="vt-icon" aria-hidden="true">
              check_circle
            </span>
            <p className="vt-alert__content">{actividad.mensajeAcierto}</p>
          </div>
        )}
        {!acerto && problema && (
          <div key={intentosFallidos} className="vt-alert vt-alert-warning">
            <span className="vt-icon" aria-hidden="true">
              lightbulb
            </span>
            <div className="vt-alert__content">
              <p className="vt-alert__title">Casi. {problema.texto}</p>
              <p>{actividad.pista}</p>
              {mostrarAyuda && (
                <p className="vt-alert__title">
                  Copia número por número: {agruparDigitos(actividad.respuesta).join(' ')}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {acerto && <BotonContinuar guardando={guardando} onCompletar={onCompletar} />}
    </div>
  )
}

function DigitosMarcados({ grupos, posicionMala }) {
  let indice = 0
  return grupos.map((grupo, numeroGrupo) => (
    <span key={numeroGrupo} className="campo-app__grupo">
      {[...grupo].map((caracter) => {
        const posicion = indice++
        return (
          <span key={posicion} className={posicion === posicionMala ? 'campo-app__malo' : undefined}>
            {caracter}
          </span>
        )
      })}
    </span>
  ))
}

// Recibo de práctica de una empresa inventada; el dato que hay que copiar va resaltado
function Recibo({ recibo }) {
  return (
    <section className="recibo-practica" aria-label={`Recibo de práctica de ${recibo.empresa}`}>
      <div className="recibo-practica__encabezado">
        <span className="vt-icon" aria-hidden="true">
          receipt_long
        </span>
        <div>
          <p className="recibo-practica__empresa">{recibo.empresa}</p>
          <p className="recibo-practica__nota">Recibo de práctica (empresa inventada)</p>
        </div>
      </div>
      <dl className="recibo-practica__datos">
        {recibo.datos.map((dato) => (
          <div key={dato.etiqueta} className={dato.resaltado ? 'is-resaltado' : undefined}>
            <dt>{dato.etiqueta}</dt>
            <dd>
              {dato.valor}
              {dato.resaltado && <span className="vt-visually-hidden"> (este es el dato que vas a copiar)</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default ActividadEscribir
