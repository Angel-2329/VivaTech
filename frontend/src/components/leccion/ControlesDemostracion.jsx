// Botón «Mira cómo se hace» y el texto que acompaña a la mano.
// Al terminar se queda la última frase para que la pantalla no brinque.
function ControlesDemostracion({ demostracion, yaLaVio, texto, onVer }) {
  return (
    <div className="demostracion vt-stack vt-stack-sm">
      <div className="demostracion__boton">
        {demostracion.activa ? (
          <button type="button" className="vt-btn vt-btn-outline vt-btn-sm" onClick={demostracion.detener}>
            <span className="vt-icon" aria-hidden="true">
              stop_circle
            </span>
            Detener demostración
          </button>
        ) : (
          <button type="button" className="vt-btn vt-btn-secondary vt-btn-sm" onClick={onVer}>
            <span className="vt-icon" aria-hidden="true">
              {yaLaVio ? 'replay' : 'play_circle'}
            </span>
            {yaLaVio ? 'Ver otra vez cómo se hace' : 'Mira cómo se hace'}
          </button>
        )}
      </div>
      <p className="demostracion__texto vt-body-lg" aria-live="polite">
        {texto}
      </p>
    </div>
  )
}

export default ControlesDemostracion
