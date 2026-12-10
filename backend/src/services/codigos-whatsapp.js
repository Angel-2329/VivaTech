const crypto = require('node:crypto');

const VIGENCIA_SEGUNDOS = 10 * 60;
const ESPERA_REENVIO_SEGUNDOS = 60;
const MAX_ENVIOS_POR_HORA = 5;
const MAX_INTENTOS = 5;

class ErrorCodigoWhatsApp extends Error {
  constructor(estado, mensaje, codigo, extra = {}) {
    super(mensaje);
    this.name = 'ErrorCodigoWhatsApp';
    this.estado = estado;
    this.codigo = codigo;
    Object.assign(this, extra);
  }
}

function leerSecreto(entorno) {
  const secreto = entorno.CODIGOS_WHATSAPP_SECRETO?.trim();
  if (!secreto || secreto.length < 32) {
    throw new ErrorCodigoWhatsApp(503, 'El acceso por WhatsApp no está configurado', 'whatsapp_no_configurado');
  }
  return secreto;
}

// HMAC con un secreto del servidor: sin el secreto no se puede adivinar
// el teléfono ni el código a partir de lo que queda en la base de datos.
function cifrar(secreto, texto) {
  return crypto.createHmac('sha256', secreto).update(texto).digest('hex');
}

function generarCodigo() {
  return crypto.randomInt(0, 1000000).toString().padStart(6, '0');
}

function mismoValor(a, b) {
  const bufferA = Buffer.from(a, 'hex');
  const bufferB = Buffer.from(b, 'hex');
  return bufferA.length === bufferB.length && crypto.timingSafeEqual(bufferA, bufferB);
}

function crearServicioCodigos({ pool, firebaseAuth, enviarCodigo, entorno = process.env, crearCodigo = generarCodigo }) {
  // Ejecuta la operación en una transacción. El candado evita que dos solicitudes
  // del mismo teléfono se crucen (por ejemplo, dos toques seguidos en «Reenviar»).
  async function enTransaccion(telefonoHash, operacion) {
    const cliente = await pool.connect();
    let transaccion = false;
    let errorConexion;
    try {
      await cliente.query('BEGIN');
      transaccion = true;
      await cliente.query('SELECT pg_advisory_xact_lock(hashtext($1))', [telefonoHash]);
      const resultado = await operacion(cliente);
      await cliente.query('COMMIT');
      transaccion = false;
      return resultado;
    } catch (error) {
      if (transaccion) {
        try {
          await cliente.query('ROLLBACK');
        } catch (falloRollback) {
          errorConexion = falloRollback;
        }
      }
      throw error;
    } finally {
      if (errorConexion) cliente.release(errorConexion);
      else cliente.release();
    }
  }

  async function solicitarCodigo(telefono) {
    const secreto = leerSecreto(entorno);
    const telefonoHash = cifrar(secreto, `tel:${telefono}`);
    const codigo = crearCodigo();

    const idCodigo = await enTransaccion(telefonoHash, async (cliente) => {
      const historial = await cliente.query(`
        SELECT count(*)::integer AS "enviosUltimaHora",
               EXTRACT(EPOCH FROM now() - max(creado_en))::integer AS "segundosDesdeUltimo"
        FROM codigos_whatsapp
        WHERE telefono_hash = $1 AND creado_en > now() - interval '1 hour'
      `, [telefonoHash]);
      const { enviosUltimaHora, segundosDesdeUltimo } = historial.rows[0];

      if (enviosUltimaHora >= MAX_ENVIOS_POR_HORA) {
        throw new ErrorCodigoWhatsApp(
          429,
          'Pediste muchos códigos. Espera una hora o elige «Por mensaje de texto»',
          'demasiados_envios'
        );
      }

      if (segundosDesdeUltimo !== null && segundosDesdeUltimo < ESPERA_REENVIO_SEGUNDOS) {
        throw new ErrorCodigoWhatsApp(
          429,
          'Espera un momento antes de pedir otro código',
          'espera_reenvio',
          { segundosRestantes: ESPERA_REENVIO_SEGUNDOS - segundosDesdeUltimo }
        );
      }

      // Solo sirve el código más nuevo: los anteriores se dan por vencidos
      await cliente.query(`
        UPDATE codigos_whatsapp SET vence_en = now()
        WHERE telefono_hash = $1 AND usado_en IS NULL AND vence_en > now()
      `, [telefonoHash]);

      const nuevo = await cliente.query(`
        INSERT INTO codigos_whatsapp (telefono_hash, codigo_hash, vence_en)
        VALUES ($1, $2, now() + make_interval(secs => $3))
        RETURNING id_codigo::text AS "idCodigo"
      `, [telefonoHash, cifrar(secreto, `cod:${telefono}:${codigo}`), VIGENCIA_SEGUNDOS]);

      return nuevo.rows[0].idCodigo;
    });

    try {
      await enviarCodigo(telefono, codigo);
    } catch (error) {
      // Si WhatsApp no lo entregó, ese código ya no debe servir
      await pool.query('UPDATE codigos_whatsapp SET vence_en = now() WHERE id_codigo = $1::bigint', [idCodigo]);
      throw error;
    }

    return { vigenciaSegundos: VIGENCIA_SEGUNDOS, reenviarEnSegundos: ESPERA_REENVIO_SEGUNDOS };
  }

  async function obtenerUid(telefonoCompleto) {
    try {
      return (await firebaseAuth.getUserByPhoneNumber(telefonoCompleto)).uid;
    } catch (error) {
      if (error?.code !== 'auth/user-not-found') throw error;
    }
    // Primera vez que entra: se crea su cuenta de Firebase con su teléfono, como hacía el SMS
    return (await firebaseAuth.createUser({ phoneNumber: telefonoCompleto })).uid;
  }

  async function verificarCodigo(telefono, codigo) {
    const secreto = leerSecreto(entorno);
    const telefonoHash = cifrar(secreto, `tel:${telefono}`);

    // La transacción devuelve el resultado en lugar de lanzar el error,
    // para que el intento fallido sí quede guardado
    const resultado = await enTransaccion(telefonoHash, async (cliente) => {
      const consulta = await cliente.query(`
        SELECT id_codigo::text AS "idCodigo", codigo_hash AS "codigoHash", intentos,
               vence_en > now() AS vigente
        FROM codigos_whatsapp
        WHERE telefono_hash = $1 AND usado_en IS NULL
        ORDER BY creado_en DESC
        LIMIT 1
        FOR UPDATE
      `, [telefonoHash]);
      const registro = consulta.rows[0];

      if (!registro || !registro.vigente) return { estado: 'vencido' };
      if (registro.intentos >= MAX_INTENTOS) return { estado: 'bloqueado' };

      if (!mismoValor(cifrar(secreto, `cod:${telefono}:${codigo}`), registro.codigoHash)) {
        await cliente.query(
          'UPDATE codigos_whatsapp SET intentos = intentos + 1 WHERE id_codigo = $1::bigint',
          [registro.idCodigo]
        );
        return { estado: 'incorrecto', intentosRestantes: MAX_INTENTOS - registro.intentos - 1 };
      }

      await cliente.query(
        'UPDATE codigos_whatsapp SET usado_en = now() WHERE id_codigo = $1::bigint',
        [registro.idCodigo]
      );
      return { estado: 'correcto' };
    });

    if (resultado.estado === 'vencido') {
      throw new ErrorCodigoWhatsApp(400, 'El código venció. Pide uno nuevo', 'codigo_vencido');
    }
    if (resultado.estado === 'bloqueado' || resultado.intentosRestantes === 0) {
      throw new ErrorCodigoWhatsApp(429, 'Escribiste mal el código varias veces. Pide uno nuevo', 'demasiados_intentos');
    }
    if (resultado.estado === 'incorrecto') {
      throw new ErrorCodigoWhatsApp(
        400,
        'El código no coincide. Revisa el mensaje e inténtalo otra vez',
        'codigo_incorrecto',
        { intentosRestantes: resultado.intentosRestantes }
      );
    }

    try {
      const uid = await obtenerUid(`+52${telefono}`);
      return { token: await firebaseAuth.createCustomToken(uid) };
        } catch (error) {
      console.error(`No fue posible crear la sesión de Firebase para el acceso por WhatsApp (${error?.code ?? 'sin código'})`);
      throw new ErrorCodigoWhatsApp(503, 'No pudimos iniciar tu sesión. Pide un código nuevo', 'acceso_no_disponible');
    }
  }

  return { solicitarCodigo, verificarCodigo };
}

// El servicio real se arma al primer uso, con la base de datos, Firebase y WhatsApp de verdad
let servicio;
function servicioCodigos() {
  if (!servicio) {
    servicio = crearServicioCodigos({
      pool: require('../config/database'),
      firebaseAuth: require('../config/firebase'),
      enviarCodigo: require('./whatsapp').enviarCodigoWhatsApp
    });
  }
  return servicio;
}

module.exports = {
  ErrorCodigoWhatsApp,
  crearServicioCodigos,
  servicioCodigos,
  generarCodigo,
  VIGENCIA_SEGUNDOS,
  ESPERA_REENVIO_SEGUNDOS,
  MAX_ENVIOS_POR_HORA,
  MAX_INTENTOS
};
