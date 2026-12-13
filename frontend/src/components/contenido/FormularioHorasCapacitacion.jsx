import { useEffect, useId, useRef, useState } from 'react'
import { revisarHoras } from '../../utils/contenido.js'

// Solo el administrador ve este formulario. Las horas se copian al certificado cuando se entrega,
// así que cambiarlas después no modifica los certificados que ya existen.
function FormularioHorasCapacitacion({ curso, onGuardar, onCancelar }) {
  const id = useId()
  const [texto, setTexto] = useState(curso.horasCapacitacion ? String(curso.horasCapacitacion) : '')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const campoRef = useRef(null)

  useEffect(() => {
    campoRef.current?.focus()
  }, [])

  async function guardar(horas) {
    setError('')
    setGuardando(true)
    try {
      await onGuardar(horas)
    } catch (errorAlGuardar) {
      setError(errorAlGuardar.message || 'No pudimos guardar las horas. Inténtalo otra vez.')
      setGuardando(false)
      campoRef.current?.focus()
    }
  }

  function enviar(evento) {
    evento.preventDefault()
    if (guardando) return
    const limpio = texto.trim()
    const problema = revisarHoras(limpio)
    if (problema) {
      setError(problema)
      campoRef.current?.focus()
      return
    }
    guardar(Number(limpio))
  }

  return (
    <form className="vt-card vt-card-subtle vt-stack vt-stack-sm" onSubmit={enviar} noValidate>
      <div className="vt-field">
        <label className="vt-field-label" htmlFor={id}>
          Horas de capacitación
        </label>
        <p id={`${id}-ayuda`} className="vt-field-help">
          Suma el tiempo en la plataforma y la práctica con apoyo. Aparecen en los certificados que se entreguen desde
          ahora; los que ya se entregaron no cambian.
        </p>
        <input
          ref={campoRef}
          id={id}
          className="vt-input contenido__horas"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={2}
          value={texto}
          disabled={guardando}
          onChange={(evento) => {
            setTexto(evento.target.value)
            if (error) setError('')
          }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={`${id}-ayuda${error ? ` ${id}-error` : ''}`}
        />
        {error && (
          <p id={`${id}-error`} className="vt-field-error" role="alert">
            <span className="vt-icon" aria-hidden="true">
              error
            </span>
            {error}
          </p>
        )}
      </div>
      <div className="vt-cluster">
        <button type="submit" className="vt-btn vt-btn-primary vt-btn-sm" disabled={guardando} aria-busy={guardando}>
          {guardando ? 'Guardando…' : 'Guardar horas'}
        </button>
        {curso.horasCapacitacion && (
          <button type="button" className="vt-btn vt-btn-outline vt-btn-sm" onClick={() => guardar(null)} disabled={guardando}>
            Quitar horas
          </button>
        )}
        <button type="button" className="vt-btn vt-btn-secondary vt-btn-sm" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default FormularioHorasCapacitacion
