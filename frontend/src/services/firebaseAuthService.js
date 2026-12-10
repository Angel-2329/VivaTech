import {
  PhoneAuthProvider,
  RecaptchaVerifier,
  signInWithCustomToken,
  signInWithPhoneNumber,
  updatePhoneNumber,
} from 'firebase/auth'

import { auth } from '../config/firebase.js'

export function crearVerificadorRecaptcha(contenedor) {
  if (!(contenedor instanceof HTMLElement)) {
    throw new Error('No se encontró el contenedor de verificación')
  }

  return new RecaptchaVerifier(auth, contenedor, {
    size: 'normal',
  })
}

export async function enviarCodigoFirebase(telefono, verificador) {
  if (typeof telefono !== 'string' || !/^\d{10}$/.test(telefono)) {
    throw new Error('Escribe los 10 números de tu celular')
  }

  if (!verificador) {
    throw new Error('La verificación de acceso no está preparada')
  }

  return signInWithPhoneNumber(
    auth,
    `+52${telefono}`,
    verificador
  )
}

export async function confirmarCodigoFirebase(confirmacion, codigo) {
  if (!confirmacion || typeof confirmacion.confirm !== 'function') {
    throw new Error('Solicita nuevamente tu código para continuar')
  }

  if (typeof codigo !== 'string' || !/^\d{6}$/.test(codigo)) {
    throw new Error('Escribe los 6 números del código')
  }

  return confirmacion.confirm(codigo)
}

// Acceso por WhatsApp: el backend revisa el código y entrega un pase (token personalizado).
// Con ese pase Firebase abre la sesión y el resto de la plataforma funciona igual que con el SMS.
export async function entrarConPaseDelBackend(token) {
  if (typeof token !== 'string' || token.length === 0) {
    throw new Error('No recibimos el pase para entrar. Pide un código nuevo.')
  }

  return signInWithCustomToken(auth, token)
}

export async function enviarCodigoCambioTelefono(telefono, verificador) {
  if (typeof telefono !== 'string' || !/^\d{10}$/.test(telefono)) {
    throw new Error('Escribe los 10 números de tu celular')
  }

  return new PhoneAuthProvider(auth).verifyPhoneNumber(`+52${telefono}`, verificador)
}

export async function confirmarCambioTelefono(idVerificacion, codigo) {
  if (!auth.currentUser) {
    throw new Error('Tu sesión terminó. Vuelve a entrar.')
  }

  const credencial = PhoneAuthProvider.credential(idVerificacion, codigo)
  await updatePhoneNumber(auth.currentUser, credencial)
  return auth.currentUser.phoneNumber
}

export function telefonoDeLaSesion() {
  return auth.currentUser?.phoneNumber ?? null
}
