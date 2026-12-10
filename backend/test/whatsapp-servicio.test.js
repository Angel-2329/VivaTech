const { test } = require('node:test');
const assert = require('node:assert/strict');
const { enviarCodigoWhatsApp, ErrorWhatsApp } = require('../src/services/whatsapp');

const ENTORNO = { WHATSAPP_TOKEN: 'token-prueba', WHATSAPP_ID_NUMERO: '123456' };

function respuestaFalsa(ok, cuerpo = {}) {
  return { ok, status: ok ? 200 : 400, json: async () => cuerpo };
}

test('manda la plantilla de autenticación con el código en el texto y en el botón', async () => {
  let llamada;
  await enviarCodigoWhatsApp('9511234567', '482913', {
    entorno: ENTORNO,
    fetchFn: async (url, opciones) => {
      llamada = { url, opciones };
      return respuestaFalsa(true);
    }
  });

  assert.equal(llamada.url, 'https://graph.facebook.com/v23.0/123456/messages');
  assert.equal(llamada.opciones.headers.Authorization, 'Bearer token-prueba');
  const cuerpo = JSON.parse(llamada.opciones.body);
  assert.equal(cuerpo.to, '529511234567');
  assert.equal(cuerpo.template.name, 'codigo_viva_tech');
  assert.equal(cuerpo.template.language.code, 'es_MX');
  assert.deepEqual(cuerpo.template.components[0].parameters, [{ type: 'text', text: '482913' }]);
  assert.equal(cuerpo.template.components[1].sub_type, 'url');
  assert.deepEqual(cuerpo.template.components[1].parameters, [{ type: 'text', text: '482913' }]);
});

test('usa el prefijo 521 si así se configura', async () => {
  let cuerpo;
  await enviarCodigoWhatsApp('9511234567', '482913', {
    entorno: { ...ENTORNO, WHATSAPP_PREFIJO_MX: '521' },
    fetchFn: async (url, opciones) => {
      cuerpo = JSON.parse(opciones.body);
      return respuestaFalsa(true);
    }
  });
  assert.equal(cuerpo.to, '5219511234567');
});

test('si el número no está en la lista de prueba, avisa con un mensaje claro', async () => {
  await assert.rejects(
    enviarCodigoWhatsApp('9511234567', '482913', {
      entorno: ENTORNO,
      fetchFn: async () => respuestaFalsa(false, { error: { code: 131030 } })
    }),
    (error) => error instanceof ErrorWhatsApp && error.estado === 403 && error.codigo === 'numero_no_permitido'
  );
});

test('si no hay conexión con Meta responde 503', async () => {
  await assert.rejects(
    enviarCodigoWhatsApp('9511234567', '482913', {
      entorno: ENTORNO,
      fetchFn: async () => { throw new Error('sin red'); }
    }),
    { estado: 503, codigo: 'whatsapp_no_disponible' }
  );
});

test('sin token configurado responde que no está configurado', async () => {
  await assert.rejects(
    enviarCodigoWhatsApp('9511234567', '482913', { entorno: {}, fetchFn: async () => respuestaFalsa(true) }),
    { estado: 503, codigo: 'whatsapp_no_configurado' }
  );
});
