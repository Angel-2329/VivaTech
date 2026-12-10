const express = require('express');
const { ErrorCodigoWhatsApp, servicioCodigos } = require('../services/codigos-whatsapp');
const { ErrorWhatsApp } = require('../services/whatsapp');

// Rutas públicas: la persona todavía no tiene sesión cuando pide o escribe el código
const router = express.Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

function leerCuerpo(req) {
  const cuerpo = req.body;
  return cuerpo !== null && typeof cuerpo === 'object' && !Array.isArray(cuerpo) ? cuerpo : null;
}

function responderError(res, error, mensajeGeneral) {
  if (error instanceof ErrorCodigoWhatsApp || error instanceof ErrorWhatsApp) {
    const respuesta = { ok: false, mensaje: error.message, codigo: error.codigo };
    if (error.intentosRestantes !== undefined) respuesta.intentosRestantes = error.intentosRestantes;
    if (error.segundosRestantes !== undefined) respuesta.segundosRestantes = error.segundosRestantes;
    return res.status(error.estado).json(respuesta);
  }
  console.error(mensajeGeneral);
  return res.status(503).json({ ok: false, mensaje: `${mensajeGeneral}. Intenta más tarde`, codigo: 'acceso_no_disponible' });
}

// POST /api/acceso/whatsapp/codigo  { telefono: "9511234567" }
router.post('/codigo', async (req, res) => {
  const telefono = leerCuerpo(req)?.telefono;
  if (typeof telefono !== 'string' || !/^\d{10}$/.test(telefono)) {
    return res.status(400).json({ ok: false, mensaje: 'Escribe los 10 números de tu celular', codigo: 'telefono_invalido' });
  }

  try {
    const resultado = await servicioCodigos().solicitarCodigo(telefono);
    return res.json({ ok: true, ...resultado });
  } catch (error) {
    return responderError(res, error, 'No fue posible mandar el código por WhatsApp');
  }
});

// POST /api/acceso/whatsapp/verificar  { telefono: "9511234567", codigo: "123456" }
router.post('/verificar', async (req, res) => {
  const cuerpo = leerCuerpo(req);
  const telefono = cuerpo?.telefono;
  const codigo = cuerpo?.codigo;
  if (typeof telefono !== 'string' || !/^\d{10}$/.test(telefono)) {
    return res.status(400).json({ ok: false, mensaje: 'Escribe los 10 números de tu celular', codigo: 'telefono_invalido' });
  }
  if (typeof codigo !== 'string' || !/^\d{6}$/.test(codigo)) {
    return res.status(400).json({ ok: false, mensaje: 'Escribe los 6 números del código', codigo: 'codigo_invalido' });
  }

  try {
    const resultado = await servicioCodigos().verificarCodigo(telefono, codigo);
    return res.json({ ok: true, ...resultado });
  } catch (error) {
    return responderError(res, error, 'No fue posible revisar el código');
  }
});

module.exports = router;
