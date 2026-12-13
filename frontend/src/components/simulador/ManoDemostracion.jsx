// Mano de la demostración «Mira cómo se hace». Se dibuja dentro del botón correcto,
// así siempre cae en su lugar sin importar el tamaño de la pantalla.
function ManoDemostracion({ fase }) {
  if (!fase || fase === 'mirar') return null

  return (
    <span className={`mano-demo mano-demo--${fase}`} aria-hidden="true">
      <span className="mano-demo__onda" />
      <span className="vt-icon mano-demo__icono">touch_app</span>
    </span>
  )
}

export default ManoDemostracion
