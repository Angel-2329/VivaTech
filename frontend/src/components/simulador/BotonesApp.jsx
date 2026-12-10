import MarcaAyuda from '../leccion/MarcaAyuda.jsx'
import ManoDemostracion from './ManoDemostracion.jsx'

const MAX_LETRAS_MOSAICO = 22

function usaMosaico(opciones) {
  return (
    opciones.length <= 6 &&
    opciones.every((opcion) => opcion.icono && Array.from(opcion.texto).length <= MAX_LETRAS_MOSAICO)
  )
}

// estilo: 'auto' elige mosaico o lista; 'confirmar' son botones grandes, como «Pagar» y «Cancelar»
function BotonesApp({
  opciones,
  correcta,
  acerto,
  ultimaIncorrecta,
  intentosFallidos,
  mostrarAyuda,
  onElegir,
  faseDemostracion,
  estilo = 'auto',
}) {
  const confirmar = estilo === 'confirmar'
  const mosaico = !confirmar && usaMosaico(opciones)
  const columnas = mosaico && opciones.length % 3 === 0 ? 3 : 2
  const enDemostracion = Boolean(faseDemostracion)
  const claseLista = confirmar ? 'app-banco__confirmar' : mosaico ? 'app-banco__mosaico' : 'app-banco__lista'
  const claseBoton = confirmar ? 'app-banco__pastilla' : mosaico ? 'app-banco__acceso' : 'app-banco__fila'

  return (
    <ul
      className={`${claseLista}${enDemostracion ? ' is-en-demostracion' : ''}`}
      style={mosaico ? { '--columnas': columnas } : undefined}
      aria-label="Botones de la pantalla de práctica"
    >
      {opciones.map((opcion, posicion) => {
        const esCorrecta = acerto && opcion.id === correcta
        const esIncorrecta = opcion.id === ultimaIncorrecta
        const esSugerida = mostrarAyuda && opcion.id === correcta
        const demostrada = enDemostracion && opcion.id === correcta && faseDemostracion !== 'mirar'
        const clases = [
          claseBoton,
          confirmar && posicion === 0 && 'is-principal',
          esCorrecta && 'is-correcta',
          esIncorrecta && 'is-incorrecta',
          esSugerida && 'is-sugerida',
          demostrada && 'is-demostrada',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <li key={opcion.id}>
            <button
              type="button"
              className={clases}
              style={esIncorrecta ? { animationName: intentosFallidos % 2 ? 'sacudir-a' : 'sacudir-b' } : undefined}
              onClick={() => {
                if (!enDemostracion) onElegir(opcion.id)
              }}
              aria-disabled={(acerto && !esCorrecta) || enDemostracion ? 'true' : undefined}
            >
              {opcion.icono && !confirmar && (
                <span className="app-banco__burbuja" aria-hidden="true">
                  <span className="vt-icon">{esCorrecta ? 'check' : opcion.icono}</span>
                </span>
              )}
              <span className="app-banco__texto">{opcion.texto}</span>
              {esSugerida && <MarcaAyuda />}
              {!mosaico && !confirmar && !esSugerida && (
                <span className="vt-icon app-banco__flecha" aria-hidden="true">
                  {esCorrecta ? 'check_circle' : 'chevron_right'}
                </span>
              )}
              {esCorrecta && <span className="vt-visually-hidden"> (correcto)</span>}
              {esIncorrecta && <span className="vt-visually-hidden"> (no es este)</span>}
              {demostrada && <ManoDemostracion fase={faseDemostracion} />}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default BotonesApp
