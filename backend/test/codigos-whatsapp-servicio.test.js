const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  ErrorCodigoWhatsApp,
  crearServicioCodigos,
  generarCodigo,
  MAX_INTENTOS
} = require('../src/services/codigos-whatsapp');

const SECRETO = 'secreto-de-prueba-con-mas-de-32-caracteres';

// Base de datos falsa en memoria: entiende solo las consultas del servicio
function crearBaseFalsa() {
  const estado = { ahora: 1000, filas: [], siguienteId: 1 };
  let copia = null;

  async function query(sql, parametros = []) {
    const s = sql.replace(/\s+/g, ' ').trim();
    if (s === 'BEGIN') { copia = structuredClone(estado.filas); return { rows: [] }; }
    if (s === 'COMMIT') { copia = null; return { rows: [] }; }
    if (s === 'ROLLBACK') { estado.filas = copia; copia = null; return { rows: [] }; }
    if (s.includes('pg_advisory_xact_lock')) return { rows: [] };

    if (s.includes('count(*)')) {
      const recientes = estado.filas.filter((f) => f.telefono_hash === parametros[0] && f.creado_en > estado.ahora - 3600);
      const ultimo = recientes.length ? Math.max(...recientes.map((f) => f.creado_en)) : null;
      return { rows: [{ enviosUltimaHora: recientes.length, segundosDesdeUltimo: ultimo === null ? null : estado.ahora - ultimo }] };
    }
    if (s.startsWith('UPDATE codigos_whatsapp SET vence_en = now() WHERE telefono_hash')) {
      for (const f of estado.filas) {
        if (f.telefono_hash === parametros[0] && f.usado_en === null && f.vence_en > estado.ahora) f.vence_en = estado.ahora;
      }
      return { rows: [] };
    }
    if (s.startsWith('INSERT INTO codigos_whatsapp')) {
      const fila = {
        id_codigo: String(estado.siguienteId++),
        telefono_hash: parametros[0],
        codigo_hash: parametros[1],
        intentos: 0,
        creado_en: estado.ahora,
        vence_en: estado.ahora + parametros[2],
        usado_en: null
      };
      estado.filas.push(fila);
      return { rows: [{ idCodigo: fila.id_codigo }] };
    }
    if (s.startsWith('UPDATE codigos_whatsapp SET vence_en = now() WHERE id_codigo')) {
      estado.filas.find((f) => f.id_codigo === parametros[0]).vence_en = estado.ahora;
      return { rows: [] };
    }
    if (s.includes('FOR UPDATE')) {
      const fila = estado.filas
        .filter((f) => f.telefono_hash === parametros[0] && f.usado_en === null)
        .sort((a, b) => b.creado_en - a.creado_en || Number(b.id_codigo) - Number(a.id_codigo))[0];
      return {
        rows: fila
          ? [{ idCodigo: fila.id_codigo, codigoHash: fila.codigo_hash, intentos: fila.intentos, vigente: fila.vence_en > estado.ahora }]
          : []
      };
    }
    if (s.includes('SET intentos = intentos + 1')) {
      estado.filas.find((f) => f.id_codigo === parametros[0]).intentos += 1;
      return { rows: [] };
    }
    if (s.includes('SET usado_en = now()')) {
      estado.filas.find((f) => f.id_codigo === parametros[0]).usado_en = estado.ahora;
      return { rows: [] };
    }
    throw new Error(`Consulta no esperada: ${s}`);
  }

  const pool = {
    query,
    async connect() {
      return { query, release() {} };
    }
  };
  return { pool, estado };
}

function preparar({ enviarFalla = false, usuarioExiste = true } = {}) {
  const base = crearBaseFalsa();
  const enviados = [];
  const creados = [];
  let siguiente = 0;
  const codigos = ['111111', '222222', '333333', '444444', '555555', '666666'];

  const servicio = crearServicioCodigos({
    pool: base.pool,
    entorno: { CODIGOS_WHATSAPP_SECRETO: SECRETO },
    crearCodigo: () => codigos[siguiente++],
    enviarCodigo: async (telefono, codigo) => {
      if (enviarFalla) throw new Error('falla de WhatsApp');
      enviados.push({ telefono, codigo });
    },
    firebaseAuth: {
      async getUserByPhoneNumber(telefono) {
        if (!usuarioExiste) throw Object.assign(new Error('no existe'), { code: 'auth/user-not-found' });
        return { uid: `uid-de-${telefono}` };
      },
      async createUser(datos) {
        creados.push(datos);
        return { uid: 'uid-nuevo' };
      },
      async createCustomToken(uid) {
        return `token-para-${uid}`;
      }
    }
  });
  return { servicio, ...base, enviados, creados };
}

test('generarCodigo siempre da 6 números', () => {
  for (let i = 0; i < 200; i += 1) assert.match(generarCodigo(), /^\d{6}$/);
});

test('manda el código y no guarda el teléfono ni el código sin cifrar', async () => {
  const { servicio, estado, enviados } = preparar();
  const resultado = await servicio.solicitarCodigo('9511234567');

  assert.deepEqual(resultado, { vigenciaSegundos: 600, reenviarEnSegundos: 60 });
  assert.deepEqual(enviados, [{ telefono: '9511234567', codigo: '111111' }]);
  const guardado = JSON.stringify(estado.filas);
  assert.doesNotMatch(guardado, /9511234567|111111/);
  assert.match(estado.filas[0].telefono_hash, /^[0-9a-f]{64}$/);
});

test('con el código correcto entrega el token de la cuenta que ya existía', async () => {
  const { servicio, creados } = preparar();
  await servicio.solicitarCodigo('9511234567');
  const resultado = await servicio.verificarCodigo('9511234567', '111111');

  assert.deepEqual(resultado, { token: 'token-para-uid-de-+529511234567' });
  assert.equal(creados.length, 0);
});

test('si es la primera vez, crea la cuenta de Firebase con su teléfono', async () => {
  const { servicio, creados } = preparar({ usuarioExiste: false });
  await servicio.solicitarCodigo('9511234567');
  const resultado = await servicio.verificarCodigo('9511234567', '111111');

  assert.deepEqual(creados, [{ phoneNumber: '+529511234567' }]);
  assert.deepEqual(resultado, { token: 'token-para-uid-nuevo' });
});

test('un código ya usado no sirve otra vez', async () => {
  const { servicio } = preparar();
  await servicio.solicitarCodigo('9511234567');
  await servicio.verificarCodigo('9511234567', '111111');

  await assert.rejects(servicio.verificarCodigo('9511234567', '111111'), { codigo: 'codigo_vencido' });
});

test('el código incorrecto cuenta los intentos y bloquea al llegar al máximo', async () => {
  const { servicio, estado } = preparar();
  await servicio.solicitarCodigo('9511234567');

  for (let intento = 1; intento < MAX_INTENTOS; intento += 1) {
    await assert.rejects(servicio.verificarCodigo('9511234567', '000000'), (error) => {
      assert.ok(error instanceof ErrorCodigoWhatsApp);
      assert.equal(error.codigo, 'codigo_incorrecto');
      assert.equal(error.intentosRestantes, MAX_INTENTOS - intento);
      return true;
    });
  }
  await assert.rejects(servicio.verificarCodigo('9511234567', '000000'), { codigo: 'demasiados_intentos' });
  assert.equal(estado.filas[0].intentos, MAX_INTENTOS);
  // Aunque ahora escriba el correcto, ese código ya quedó bloqueado
  await assert.rejects(servicio.verificarCodigo('9511234567', '111111'), { codigo: 'demasiados_intentos' });
});

test('el código vence a los 10 minutos', async () => {
  const { servicio, estado } = preparar();
  await servicio.solicitarCodigo('9511234567');
  estado.ahora += 601;

  await assert.rejects(servicio.verificarCodigo('9511234567', '111111'), { codigo: 'codigo_vencido' });
});

test('hay que esperar 60 segundos para pedir otro, y solo sirve el más nuevo', async () => {
  const { servicio, estado } = preparar();
  await servicio.solicitarCodigo('9511234567');

  estado.ahora += 20;
  await assert.rejects(servicio.solicitarCodigo('9511234567'), { codigo: 'espera_reenvio', segundosRestantes: 40 });

  estado.ahora += 40;
  await servicio.solicitarCodigo('9511234567');
  await assert.rejects(servicio.verificarCodigo('9511234567', '111111'), { codigo: 'codigo_incorrecto' });
  assert.deepEqual(await servicio.verificarCodigo('9511234567', '333333'), { token: 'token-para-uid-de-+529511234567' });
});

test('no deja pedir más de 5 códigos por hora', async () => {
  const { servicio, estado } = preparar();
  for (let i = 0; i < 5; i += 1) {
    await servicio.solicitarCodigo('9511234567');
    estado.ahora += 61;
  }
  await assert.rejects(servicio.solicitarCodigo('9511234567'), { codigo: 'demasiados_envios' });
});

test('si WhatsApp falla, el código guardado ya no sirve', async () => {
  const { servicio, estado } = preparar({ enviarFalla: true });
  await assert.rejects(servicio.solicitarCodigo('9511234567'), /falla de WhatsApp/);

  assert.equal(estado.filas[0].vence_en, estado.ahora);
  await assert.rejects(servicio.verificarCodigo('9511234567', '111111'), { codigo: 'codigo_vencido' });
});

test('sin el secreto configurado responde que no está disponible', async () => {
  const servicio = crearServicioCodigos({ pool: {}, firebaseAuth: {}, enviarCodigo: async () => {}, entorno: {} });
  await assert.rejects(servicio.solicitarCodigo('9511234567'), { estado: 503, codigo: 'whatsapp_no_configurado' });
});
