import { useEffect, useId, useState } from 'react'
import CampoTexto from './CampoTexto.jsx'
import VistaPreviaPaso from './VistaPreviaPaso.jsx'
import VideoYouTube from '../leccion/VideoYouTube.jsx'
import {
  LIMITES_PASO,
  MAX_ELEMENTOS_LISTA,
  MAX_OPCIONES,
  MAX_PALABRAS,
  MIN_ELEMENTOS_LISTA,
  MIN_OPCIONES,
  TIPOS_ACTIVIDAD,
  TIPOS_RECURSO,
  cambiarTipoActividad,
  erroresDelServidor,
  estructuraPaso,
  limpiarPaso,
  nuevoIdOpcion,
  pasoParaVistaPrevia,
  pasoVacio,
  puedeLlevarVideo,
  recursoVacio,
  validarPaso,
} from '../../utils/pasos.js'
import { esIdVideo, extraerIdVideo } from '../../utils/youtube.js'

function conValor(objeto, ruta, valor) {
  const [clave, ...resto] = ruta.split('.')
  const copia = Array.isArray(objeto) ? [...objeto] : { ...objeto }
  copia[clave] = resto.length === 0 ? valor : conValor(objeto[clave], resto.join('.'), valor)
  return copia
}

function FormularioPaso({ pasoInicial, numero, soloTextos, textoBoton, onGuardar, onCancelar }) {
  const idBase = useId()
  const [paso, setPaso] = useState(() => structuredClone(pasoInicial ?? pasoVacio()))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [verVistaPrevia, setVerVistaPrevia] = useState(false)

  const { actividad } = paso
  const idDe = (ruta) => `${idBase}-${ruta.replaceAll('.', '-')}`

  useEffect(() => {
    document.getElementById(`${idBase}-${soloTextos ? 'instruccion' : 'tipo'}`)?.focus()
  }, [idBase, soloTextos])

  function cambiar(ruta, valor) {
    setPaso((anterior) => conValor(anterior, ruta, valor))
    const cambiaEstructura = Array.isArray(valor) || ruta === 'actividad'
    if (cambiaEstructura) setErrores({})
    else if (errores[ruta]) setErrores((anteriores) => ({ ...anteriores, [ruta]: '' }))
  }

  function cambiarTipo(tipo) {
    setPaso((anterior) => ({
      ...anterior,
      recursos: tipo === 'lectura' ? anterior.recursos : anterior.recursos.filter((recurso) => recurso.tipo !== 'video'),
      actividad: cambiarTipoActividad(anterior.actividad, tipo),
    }))
    setErrores({})
  }

  function enfocarPrimerError(nuevos, accion) {
    const rutas = Object.keys(nuevos)
    const cuantos = rutas.length === 1 ? 'el campo marcado' : `los ${rutas.length} campos marcados`
    setErrorGeneral(`${accion}, revisa ${cuantos}.`)
    document.getElementById(idDe(rutas[0]))?.focus()
  }

  function alternarVistaPrevia() {
    if (verVistaPrevia) {
      setVerVistaPrevia(false)
      return
    }

    const nuevos = validarPaso(paso)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) {
      enfocarPrimerError(nuevos, 'Para ver la vista previa')
      return
    }

    setErrorGeneral('')
    setVerVistaPrevia(true)
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (guardando) return

    const nuevos = validarPaso(paso)
    setErrores(nuevos)
    setErrorGeneral('')
    if (Object.keys(nuevos).length > 0) {
      enfocarPrimerError(nuevos, 'Para guardar')
      return
    }

    const limpio = limpiarPaso(paso)
    if (soloTextos && pasoInicial && estructuraPaso(limpio) !== estructuraPaso(pasoInicial)) {
      setErrorGeneral('En este curso solo se corrigen textos: no dejes vacío el subtítulo, corrígelo.')
      document.getElementById(idDe('actividad.pantalla.subtitulo'))?.focus()
      return
    }

    setGuardando(true)
    try {
      await onGuardar(limpio)
    } catch (errorAlGuardar) {
      const delServidor = erroresDelServidor(errorAlGuardar)
      const posicionVideo = paso.recursos.findIndex((recurso) => recurso.tipo === 'video')
      if (errorAlGuardar.codigo === 'video_invalido' && posicionVideo !== -1) {
        delServidor[`recursos.${posicionVideo}.url`] =
          errorAlGuardar.message || 'No se pudo guardar el recurso de video. Revisa el enlace HTTPS de YouTube y el título.'
      }
      setErrores(delServidor)
      setErrorGeneral(errorAlGuardar.message || 'No pudimos guardar la actividad. Inténtalo otra vez.')
      setGuardando(false)
      const primeroServidor = Object.keys(delServidor)[0]
      if (primeroServidor) document.getElementById(idDe(primeroServidor))?.focus()
    }
  }

 
  const campo = (ruta, etiqueta, maximo, extra = {}) => ({
    id: idDe(ruta),
    etiqueta,
    maximo,
    valor: ruta.split('.').reduce((actual, clave) => actual?.[clave], paso) ?? '',
    onCambiar: (valor) => cambiar(ruta, valor),
    error: errores[ruta],
    ...extra,
  })

  return (
    <form className="vt-card vt-card-subtle vt-stack editor__formulario-paso" onSubmit={enviar} noValidate>
      {soloTextos && (
        <div className="vt-alert vt-alert-info">
          <span className="vt-icon" aria-hidden="true">
            lock
          </span>
          <p className="vt-alert__content">
            Solo puedes corregir textos. El tipo de actividad, los recursos, las opciones y la respuesta correcta están
            bloqueados.
          </p>
        </div>
      )}

      <div className="vt-field">
        <label className="vt-field-label" htmlFor={idDe('tipo')}>
          Tipo de actividad
        </label>
        <select
          id={idDe('tipo')}
          className="vt-select"
          value={actividad.tipo}
          onChange={(evento) => cambiarTipo(evento.target.value)}
          disabled={soloTextos}
        >
          {Object.entries(TIPOS_ACTIVIDAD).map(([tipo, texto]) => (
            <option key={tipo} value={tipo}>
              {texto}
            </option>
          ))}
        </select>
      </div>

      <CampoTexto {...campo('instruccion', 'Texto de la actividad', LIMITES_PASO.instruccion, { multilinea: true })} />

      <Recursos paso={paso} soloTextos={soloTextos} campo={campo} errores={errores} idDe={idDe} cambiar={cambiar} />

      {actividad.tipo === 'toque' && (
        <fieldset className="vt-stack vt-stack-sm editor__grupo">
          <legend className="vt-label-lg">Pantalla de práctica</legend>
          <CampoTexto {...campo('actividad.pantalla.titulo', 'Título de la pantalla', LIMITES_PASO.tituloPantalla)} />
          {/* En publicados solo se corrige un subtítulo que ya existía; no se agrega uno nuevo */}
          {(!soloTextos || pasoInicial?.actividad.pantalla?.subtitulo) && (
            <CampoTexto
              {...campo('actividad.pantalla.subtitulo', 'Subtítulo (opcional)', LIMITES_PASO.subtituloPantalla)}
            />
          )}
        </fieldset>
      )}

      {actividad.tipo === 'opcion' && (
        <CampoTexto {...campo('actividad.pregunta', 'Pregunta', LIMITES_PASO.pregunta)} />
      )}

      {actividad.tipo !== 'lectura' && (
        <>
          <Opciones
            actividad={actividad}
            soloTextos={soloTextos}
            campo={campo}
            errores={errores}
            idDe={idDe}
            cambiar={cambiar}
          />
          <CampoTexto {...campo('actividad.pista', 'Pista si se equivoca', LIMITES_PASO.pista)} />
          <CampoTexto {...campo('actividad.mensajeAcierto', 'Mensaje cuando acierta', LIMITES_PASO.mensajeAcierto)} />
        </>
      )}

      {errorGeneral && (
        <div className="vt-alert vt-alert-error" role="alert">
          <span className="vt-icon" aria-hidden="true">
            error
          </span>
          <p className="vt-alert__content">{errorGeneral}</p>
        </div>
      )}

      <div className="vt-cluster">
        <button type="submit" className="vt-btn vt-btn-primary vt-btn-sm" disabled={guardando} aria-busy={guardando}>
          {guardando ? 'Guardando…' : textoBoton}
        </button>
        <button
          type="button"
          className="vt-btn vt-btn-outline vt-btn-sm"
          onClick={alternarVistaPrevia}
          aria-expanded={verVistaPrevia}
        >
          <span className="vt-icon" aria-hidden="true">
            visibility
          </span>
          {verVistaPrevia ? 'Ocultar vista previa' : 'Vista previa'}
        </button>
        <button type="button" className="vt-btn vt-btn-secondary vt-btn-sm" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </button>
      </div>

      {verVistaPrevia && <VistaPreviaPaso paso={pasoParaVistaPrevia(paso)} numero={numero} />}
    </form>
  )
}



function Recursos({ paso, soloTextos, campo, errores, idDe, cambiar }) {
  const tiposUsados = new Set(paso.recursos.map((recurso) => recurso.tipo))
  const palabras = paso.recursos.filter((recurso) => recurso.tipo === 'palabra').length
  const tiposParaAgregar = Object.entries(TIPOS_RECURSO).filter(([tipo]) => {
    if (tipo === 'video') return puedeLlevarVideo(paso)
    if (tipo === 'palabra') return palabras < MAX_PALABRAS
    return !tiposUsados.has(tipo)
  })

  function quitar(posicion) {
    cambiar(
      'recursos',
      paso.recursos.filter((_, actual) => actual !== posicion),
    )
  }

  return (
    <fieldset className="vt-stack vt-stack-sm editor__grupo">
      <legend className="vt-label-lg">Recursos de apoyo (opcionales)</legend>

      {paso.recursos.length === 0 && <p className="vt-body-sm vt-text-muted">Esta actividad no tiene recursos.</p>}

      {paso.recursos.map((recurso, posicion) => {
        const ruta = `recursos.${posicion}`
        return (
          <div
            key={`${recurso.tipo}-${posicion}`}
            id={idDe(ruta)}
            tabIndex={-1}
            className="vt-stack vt-stack-sm editor__recurso"
          >
            <p className="vt-cluster vt-cluster-between">
              <strong>{TIPOS_RECURSO[recurso.tipo] ?? recurso.tipo}</strong>
              {!soloTextos && (
                <button type="button" className="vt-btn vt-btn-ghost vt-btn-sm" onClick={() => quitar(posicion)}>
                  Quitar {TIPOS_RECURSO[recurso.tipo]?.toLowerCase()}
                </button>
              )}
            </p>

            {recurso.tipo === 'icono' && (
              <>
                <div className="vt-field">
                  <label className="vt-field-label" htmlFor={idDe(`${ruta}.nombre`)}>
                    Nombre del ícono
                  </label>
                  <p id={`${idDe(`${ruta}.nombre`)}-ayuda`} className="vt-field-help">
                    En inglés, de Material Symbols. Por ejemplo: shopping_cart, lock, receipt_long
                  </p>
                  <div className="vt-cluster">
                    <input
                      id={idDe(`${ruta}.nombre`)}
                      className="vt-input editor__icono-nombre"
                      type="text"
                      value={recurso.nombre}
                      onChange={(evento) => cambiar(`${ruta}.nombre`, evento.target.value)}
                      disabled={soloTextos}
                      aria-invalid={errores[`${ruta}.nombre`] ? 'true' : undefined}
                      aria-describedby={`${idDe(`${ruta}.nombre`)}-ayuda`}
                    />
                    {recurso.nombre.trim() && (
                      <span className="vt-category-icon" aria-hidden="true">
                        <span className="vt-icon">{recurso.nombre.trim()}</span>
                      </span>
                    )}
                  </div>
                  {errores[`${ruta}.nombre`] && (
                    <p className="vt-field-error" role="alert">
                      {errores[`${ruta}.nombre`]}
                    </p>
                  )}
                </div>
                <CampoTexto {...campo(`${ruta}.alt`, 'Qué muestra el ícono (para lectores de pantalla)', LIMITES_PASO.alt)} />
              </>
            )}

            {recurso.tipo === 'lista' && (
              <>
                {recurso.elementos.map((_, numero) => (
                  <div key={numero} className="editor__elemento">
                    <CampoTexto
                      {...campo(`${ruta}.elementos.${numero}`, `Punto ${numero + 1}`, LIMITES_PASO.elementoLista)}
                    />
                    {!soloTextos && recurso.elementos.length > MIN_ELEMENTOS_LISTA && (
                      <button
                        type="button"
                        className="vt-btn vt-btn-ghost vt-btn-sm"
                        onClick={() =>
                          cambiar(
                            `${ruta}.elementos`,
                            recurso.elementos.filter((__, actual) => actual !== numero),
                          )
                        }
                      >
                        Quitar punto {numero + 1}
                      </button>
                    )}
                  </div>
                ))}
                {!soloTextos && recurso.elementos.length < MAX_ELEMENTOS_LISTA && (
                  <div>
                    <button
                      type="button"
                      className="vt-btn vt-btn-outline vt-btn-sm"
                      onClick={() => cambiar(`${ruta}.elementos`, [...recurso.elementos, ''])}
                    >
                      Agregar punto
                    </button>
                  </div>
                )}
              </>
            )}

            {errores[ruta] && (
              <p className="vt-field-error" role="alert">
                {errores[ruta]}
              </p>
            )}

            {recurso.tipo === 'video' && (
              <CamposVideo
                recurso={recurso}
                ruta={ruta}
                soloTextos={soloTextos}
                campo={campo}
                errores={errores}
                idDe={idDe}
                cambiar={cambiar}
              />
            )}

            {recurso.tipo === 'aviso' && (
              <CampoTexto {...campo(`${ruta}.texto`, 'Texto del aviso', LIMITES_PASO.aviso, { multilinea: true })} />
            )}

            {recurso.tipo === 'palabra' && (
              <>
                <CampoTexto {...campo(`${ruta}.termino`, 'Palabra nueva (por ejemplo: tienda de aplicaciones)', LIMITES_PASO.termino)} />
                <CampoTexto
                  {...campo(`${ruta}.significado`, 'Qué significa, en palabras sencillas', LIMITES_PASO.significado, {
                    multilinea: true,
                  })}
                />
                <p className="vt-field-help">
                  Si la palabra aparece igual en el texto de la actividad, se subraya y el alumno puede tocarla para ver qué
                  significa.
                </p>
              </>
            )}
          </div>
        )
      })}

      {!soloTextos && (
        <div className="vt-cluster">
          {tiposParaAgregar.map(([tipo, texto]) => (
              <button
                key={tipo}
                type="button"
                className="vt-btn vt-btn-outline vt-btn-sm"
                onClick={() => cambiar('recursos', [...paso.recursos, recursoVacio(tipo)])}
              >
                <span className="vt-icon" aria-hidden="true">
                  add
                </span>
                Agregar {texto.toLowerCase()}
              </button>
            ))}
        </div>
      )}
    </fieldset>
  )
}


function CamposVideo({ recurso, ruta, soloTextos, campo, errores, idDe, cambiar }) {
  const esNuevo = recurso.url !== undefined
  const idVista = esNuevo ? extraerIdVideo(recurso.url) : recurso.idVideo
  const idCampo = idDe(`${ruta}.url`)
  const error = errores[`${ruta}.url`]

  return (
    <>
      {esNuevo && (
        <div className="vt-field">
          <label className="vt-field-label" htmlFor={idCampo}>
            Enlace de YouTube
          </label>
          <p id={`${idCampo}-ayuda`} className="vt-field-help">
            En YouTube, abre el video, presiona "Compartir" y copia el enlace. Por ejemplo: https://youtu.be/…
          </p>
          <input
            id={idCampo}
            className="vt-input"
            type="url"
            inputMode="url"
            value={recurso.url}
            onChange={(evento) => cambiar(`${ruta}.url`, evento.target.value)}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={`${idCampo}-ayuda${error ? ` ${idCampo}-error` : ''}`}
          />
          {error && (
            <p id={`${idCampo}-error`} className="vt-field-error" role="alert">
              <span className="vt-icon" aria-hidden="true">
                error
              </span>
              {error}
            </p>
          )}
        </div>
      )}

      {!esNuevo && error && (
        <p id={idCampo} tabIndex={-1} className="vt-field-error" role="alert">
          {error}
        </p>
      )}

      <CampoTexto {...campo(`${ruta}.titulo`, 'Título del video (lo leen los lectores de pantalla)', LIMITES_PASO.tituloVideo)} />

      {esIdVideo(idVista) ? (
        <VideoYouTube idVideo={idVista} titulo={recurso.titulo.trim() || 'Video de YouTube'} />
      ) : (
        esNuevo && <p className="vt-body-sm vt-text-muted">Aquí verás el video cuando pegues un enlace válido.</p>
      )}

      {!esNuevo && !soloTextos && (
        <div>
          <button
            type="button"
            className="vt-btn vt-btn-outline vt-btn-sm"
            onClick={() => cambiar(ruta, { tipo: 'video', url: '', titulo: recurso.titulo })}
          >
            Cambiar enlace
          </button>
        </div>
      )}
    </>
  )
}



function Opciones({ actividad, soloTextos, campo, errores, idDe, cambiar }) {
  const maximo = MAX_OPCIONES[actividad.tipo]
  const esToque = actividad.tipo === 'toque'

  function quitar(posicion) {
    const quitada = actividad.opciones[posicion]
    cambiar(
      'actividad',
      {
        ...actividad,
        opciones: actividad.opciones.filter((_, actual) => actual !== posicion),
        correcta: actividad.correcta === quitada.id ? '' : actividad.correcta,
      },
    )
  }

  return (
    <fieldset className="vt-stack vt-stack-sm editor__grupo" aria-describedby={idDe('actividad.opciones')}>
      <legend className="vt-label-lg">{esToque ? 'Botones de la pantalla' : 'Respuestas'}</legend>
      <p id={idDe('actividad.opciones')} className="vt-field-help" tabIndex={-1}>
        De {MIN_OPCIONES} a {maximo}. Marca la correcta con el círculo.
      </p>
      {errores['actividad.opciones'] && (
        <p className="vt-field-error" role="alert">
          {errores['actividad.opciones']}
        </p>
      )}
      {errores['actividad.correcta'] && (
        <p className="vt-field-error" role="alert">
          {errores['actividad.correcta']}
        </p>
      )}

      {actividad.opciones.map((opcion, posicion) => (
        <div key={opcion.id} className="vt-stack vt-stack-sm editor__opcion">
          <label className="vt-cluster editor__correcta">
            <input
              id={posicion === 0 ? idDe('actividad.correcta') : undefined}
              type="radio"
              name={idDe('correcta')}
              checked={actividad.correcta === opcion.id}
              onChange={() => cambiar('actividad.correcta', opcion.id)}
              disabled={soloTextos}
            />
            La opción {posicion + 1} es la correcta
          </label>
          <CampoTexto {...campo(`actividad.opciones.${posicion}.texto`, `Opción ${posicion + 1}`, LIMITES_PASO.opcion)} />
          {esToque && (
            <div className="vt-field">
              <label className="vt-field-label" htmlFor={idDe(`actividad.opciones.${posicion}.icono`)}>
                Ícono del botón (opcional)
              </label>
              <input
                id={idDe(`actividad.opciones.${posicion}.icono`)}
                className="vt-input"
                type="text"
                value={opcion.icono ?? ''}
                onChange={(evento) => cambiar(`actividad.opciones.${posicion}.icono`, evento.target.value)}
                disabled={soloTextos}
              />
            </div>
          )}
          {!soloTextos && actividad.opciones.length > MIN_OPCIONES && (
            <div>
              <button type="button" className="vt-btn vt-btn-ghost vt-btn-sm" onClick={() => quitar(posicion)}>
                Quitar opción {posicion + 1}
              </button>
            </div>
          )}
        </div>
      ))}

      {!soloTextos && actividad.opciones.length < maximo && (
        <div>
          <button
            type="button"
            className="vt-btn vt-btn-outline vt-btn-sm"
            onClick={() =>
              cambiar('actividad.opciones', [...actividad.opciones, { id: nuevoIdOpcion(actividad.opciones), texto: '' }])
            }
          >
            <span className="vt-icon" aria-hidden="true">
              add
            </span>
            Agregar opción
          </button>
        </div>
      )}
    </fieldset>
  )
}

export default FormularioPaso
