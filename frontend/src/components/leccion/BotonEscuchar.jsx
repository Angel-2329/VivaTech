import { useEffect, useState } from 'react'
import { puedeEscuchar } from '../../utils/escuchar.js'

// Lee el texto con la voz del navegador, en español de México si está disponible.
// No necesita internet ni backend. Si el navegador no puede hablar, el botón no aparece.

function elegirVoz() {
  const voces = window.speechSynthesis.getVoices()
  return (
    voces.find((voz) => voz.lang === 'es-MX') ??
    voces.find((voz) => voz.lang?.startsWith('es-US')) ??
    voces.find((voz) => voz.lang?.startsWith('es')) ??
    null
  )
}

function BotonEscuchar({ texto }) {
  const [hablando, setHablando] = useState(false)

  // Al cambiar de actividad o salir del módulo se calla
  useEffect(() => {
    return () => {
      if (puedeEscuchar()) window.speechSynthesis.cancel()
    }
  }, [texto])

  if (!puedeEscuchar() || !texto) return null

  function alternar() {
    const sintesis = window.speechSynthesis
    sintesis.cancel()
    if (hablando) {
      setHablando(false)
      return
    }

    const lectura = new SpeechSynthesisUtterance(texto)
    lectura.lang = 'es-MX'
    lectura.rate = 0.9
    const voz = elegirVoz()
    if (voz) lectura.voice = voz
    lectura.onend = () => setHablando(false)
    lectura.onerror = () => setHablando(false)
    setHablando(true)
    sintesis.speak(lectura)
  }

  return (
    <div>
      <button
        type="button"
        className="vt-btn vt-btn-secondary vt-btn-sm"
        onClick={alternar}
        aria-pressed={hablando}
      >
        <span className="vt-icon" aria-hidden="true">
          {hablando ? 'stop_circle' : 'volume_up'}
        </span>
        {hablando ? 'Detener' : 'Escuchar'}
      </button>
    </div>
  )
}

export default BotonEscuchar
