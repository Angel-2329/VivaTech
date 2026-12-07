class ErrorWhatsApp extends Error {
  constructor(estado, mensaje, codigo) {
    super(mensaje);
    this.name = 'ErrorWhatsApp';
    this.estado = estado;
    this.codigo = codigo;
  }
}

// Errores de Meta que tienen un mensaje propio para la persona
const NUMERO_NO_PERMITIDO = 131030; // el número de prueba solo envía a la lista de hasta 5 números
const SIN_WHATSAPP = 131026; // el número no tiene WhatsApp o no puede recibir el mensaje

function leerConfiguracion(entorno = process.env) {
  const token = entorno.WHATSAPP_TOKEN?.trim();
  const idNumero = entorno.WHATSAPP_ID_NUMERO?.trim();

  if (!token || !idNumero) {
    throw new ErrorWhatsApp(
      503,
      'El envío por WhatsApp no está configurado',
      'whatsapp_no_configurado'
    );
  }

  return {
    token,
    idNumero,
    plantilla: entorno.WHATSAPP_PLANTILLA?.trim() || 'codigo_viva_tech',
    idioma: entorno.WHATSAPP_IDIOMA?.trim() || 'es_MX',
    versionApi: entorno.WHATSAPP_VERSION_API?.trim() || 'v23.0',
    // En algunas cuentas los celulares de México quedan registrados como 521 + 10 dígitos
    prefijoPais: entorno.WHATSAPP_PREFIJO_MX?.trim() || '52'
  };
}

function crearCuerpo(telefono, codigo, configuracion) {
  return {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: `${configuracion.prefijoPais}${telefono}`,
    type: 'template',
    template: {
      name: configuracion.plantilla,
      language: { code: configuracion.idioma },
      components: [
        { type: 'body', parameters: [{ type: 'text', text: codigo }] },
        // Botón «Copiar código»: Meta pide el mismo código como parámetro del botón
        { type: 'button', sub_type: 'url', index: '0', parameters: [{ type: 'text', text: codigo }] }
      ]
    }
  };
}

async function enviarCodigoWhatsApp(telefono, codigo, { entorno = process.env, fetchFn = fetch } = {}) {
  if (!/^\d{10}$/.test(telefono) || !/^\d{6}$/.test(codigo)) {
    throw new TypeError('Teléfono o código con formato inválido');
  }

  const configuracion = leerConfiguracion(entorno);
  const url = `https://graph.facebook.com/${configuracion.versionApi}/${configuracion.idNumero}/messages`;

  let respuesta;
  try {
    respuesta = await fetchFn(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${configuracion.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(crearCuerpo(telefono, codigo, configuracion)),
      signal: AbortSignal.timeout(10000)
    });
  } catch {
    throw new ErrorWhatsApp(503, 'No pudimos conectar con WhatsApp. Intenta más tarde', 'whatsapp_no_disponible');
  }

  if (respuesta.ok) return;

  let codigoMeta;
  try {
    codigoMeta = (await respuesta.json())?.error?.code;
  } catch {
    codigoMeta = undefined;
  }

  // Nunca se registra el teléfono ni el código: solo el número de error de Meta
  console.error(`WhatsApp rechazó el envío (estado ${respuesta.status}, error ${codigoMeta ?? 'desconocido'})`);

  if (codigoMeta === NUMERO_NO_PERMITIDO) {
    throw new ErrorWhatsApp(
      403,
      'Este número todavía no puede recibir el código por WhatsApp. Elige «Prefiero mensaje de texto»',
      'numero_no_permitido'
    );
  }

  if (codigoMeta === SIN_WHATSAPP) {
    throw new ErrorWhatsApp(
      400,
      'No pudimos mandarte el código por WhatsApp. Revisa que tengas WhatsApp en este número o elige «Prefiero mensaje de texto»',
      'whatsapp_no_recibe'
    );
  }

  throw new ErrorWhatsApp(503, 'No pudimos mandarte el código por WhatsApp. Intenta más tarde', 'whatsapp_no_disponible');
}

module.exports = {
  ErrorWhatsApp,
  enviarCodigoWhatsApp,
  crearCuerpo,
  leerConfiguracion
};
