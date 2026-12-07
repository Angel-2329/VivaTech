// Cliente para rutas públicas: nunca envía token ni cookies.
function crearError(mensaje, estado, codigo, detalles = {}) {
  return Object.assign(new Error(mensaje), { estado, codigo, ...detalles })
}

export async function solicitarApiPublica(ruta, { metodo = 'GET', datos, signal } = {}) {
  const urlBase = import.meta.env.VITE_API_URL?.trim()

  if (!urlBase) {
    throw crearError('Falta configurar la dirección de la API', 0, 'api_no_configurada')
  }

  let respuesta
  try {
    respuesta = await fetch(`${urlBase.replace(/\/+$/, '')}/${ruta.replace(/^\/+/, '')}`, {
      method: metodo,
      headers: {
        Accept: 'application/json',
        ...(datos === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      body: datos === undefined ? undefined : JSON.stringify(datos),
      credentials: 'omit',
      cache: 'no-store',
      signal,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw crearError(
      'No pudimos conectar con Viva Tech. Revisa tu conexión e inténtalo nuevamente',
      0,
      'error_conexion',
    )
  }

  const cuerpo = await respuesta.json().catch(() => null)

  if (!respuesta.ok) {
    throw crearError(cuerpo?.mensaje || 'No se pudo completar la solicitud', respuesta.status, cuerpo?.codigo, {
      intentosRestantes: cuerpo?.intentosRestantes,
      segundosRestantes: cuerpo?.segundosRestantes,
    })
  }

  if (cuerpo === null) {
    throw crearError('El servidor devolvió una respuesta inesperada', respuesta.status, 'respuesta_invalida')
  }

  return cuerpo
}
