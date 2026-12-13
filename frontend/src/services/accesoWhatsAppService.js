import { solicitarApiPublica } from './apiPublica.js'
import { entrarConPaseDelBackend } from './firebaseAuthService.js'

// Se activa con VITE_ACCESO_WHATSAPP=true en el .env del frontend
export const ACCESO_WHATSAPP_ACTIVO = import.meta.env.VITE_ACCESO_WHATSAPP === 'true'

// Número desde el que llega el WhatsApp, para que la persona lo reconozca.
// Se pone en VITE_WHATSAPP_NUMERO_VISIBLE (ejemplo: +52 951 606 3958). Si falta, no se muestra.
const numeroVisible = (import.meta.env.VITE_WHATSAPP_NUMERO_VISIBLE ?? '').trim()
export const NUMERO_WHATSAPP_VISIBLE = /^\+?[\d\s-]{8,20}$/.test(numeroVisible) ? numeroVisible : ''

function revisarTelefono(telefono) {
  if (typeof telefono !== 'string' || !/^\d{10}$/.test(telefono)) {
    throw new Error('Escribe los 10 números de tu celular')
  }
}

// Pide al backend que mande el código por WhatsApp
export async function pedirCodigoWhatsApp(telefono) {
  revisarTelefono(telefono)

  return solicitarApiPublica('acceso/whatsapp/codigo', {
    metodo: 'POST',
    datos: { telefono },
  })
}

// Manda el código al backend; si coincide, entra con el pase que devuelve
export async function entrarConCodigoWhatsApp(telefono, codigo) {
  revisarTelefono(telefono)

  if (typeof codigo !== 'string' || !/^\d{6}$/.test(codigo)) {
    throw new Error('Escribe los 6 números del código')
  }

  const respuesta = await solicitarApiPublica('acceso/whatsapp/verificar', {
    metodo: 'POST',
    datos: { telefono, codigo },
  })

  return entrarConPaseDelBackend(respuesta.token)
}
