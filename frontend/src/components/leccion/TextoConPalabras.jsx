import { useId, useState } from 'react'

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Muestra el texto con las palabras nuevas subrayadas. Al tocar una, aparece su significado abajo.
function TextoConPalabras({ texto, palabras, className }) {
  const id = useId()
  const [abierta, setAbierta] = useState(null)

  if (!palabras?.length) return <p className={className}>{texto}</p>

  // Las más largas primero, para que «tienda de aplicaciones» gane sobre «aplicaciones»
  const ordenadas = [...palabras].sort((a, b) => b.termino.length - a.termino.length)
  const patron = new RegExp(`(${ordenadas.map((palabra) => escaparRegex(palabra.termino)).join('|')})`, 'gi')
  const buscar = (parte) => ordenadas.find((palabra) => palabra.termino.toLowerCase() === parte.toLowerCase())
  const elegida = abierta === null ? null : palabras[abierta]

  return (
    <div className="texto-palabras">
      <p className={className}>
        {texto.split(patron).map((parte, posicion) => {
          const palabra = posicion % 2 === 1 ? buscar(parte) : null
          if (!palabra) return parte
          const indice = palabras.indexOf(palabra)
          return (
            <button
              key={posicion}
              type="button"
              className="palabra-subrayada"
              aria-expanded={abierta === indice}
              aria-controls={`${id}-significado`}
              onClick={() => setAbierta(abierta === indice ? null : indice)}
            >
              {parte}
            </button>
          )
        })}
      </p>
      <div id={`${id}-significado`} aria-live="polite">
        {elegida && (
          <div className="palabra-globo">
            <p>
              <strong>{elegida.termino}: </strong>
              {elegida.significado}
            </p>
            <button type="button" className="vt-btn vt-btn-ghost vt-btn-sm palabra-globo__cerrar" onClick={() => setAbierta(null)}>
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TextoConPalabras
