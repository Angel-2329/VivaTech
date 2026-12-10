const express = require('express');
const verificarTokenFirebase = require('../middlewares/verificar-token-firebase');
const cargarUsuario = require('../middlewares/cargar-usuario');
const requiereRol = require('../middlewares/requiere-rol');
const { ErrorReglaCurso } = require('../services/reglas-cursos');
const { obtenerDetalleLeccion, guardarPasoLeccion } = require('../services/lecciones');
const { editarLeccion, eliminarLeccion, crearPaso, reordenarPasos } = require('../services/editor-lecciones-pasos');
const { ROLES_QUE_ESTUDIAN } = require('../services/roles');

const router = express.Router();

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

router.get('/:idLeccion', verificarTokenFirebase, cargarUsuario, requiereRol(...ROLES_QUE_ESTUDIAN), async (req, res) => {
  try {
    const leccion = await obtenerDetalleLeccion(req.usuario, req.params.idLeccion);
    return res.json(leccion);
  } catch (error) {
    if (error instanceof ErrorReglaCurso) {
      return res.status(error.estado).json({
        ok: false,
        mensaje: error.message,
        codigo: error.codigo
      });
    }

    console.error('No fue posible consultar la lección');
    return res.status(503).json({
      ok: false,
      mensaje: 'No fue posible consultar el módulo. Intenta más tarde',
      codigo: 'leccion_no_disponible'
    });
  }
});

router.put('/:idLeccion/progreso', verificarTokenFirebase, cargarUsuario, requiereRol(...ROLES_QUE_ESTUDIAN), async (req, res) => {
  if (req.body === null || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Envía los datos como un objeto JSON',
      codigo: 'cuerpo_invalido'
    });
  }
  if (Object.keys(req.body).some((campo) => campo !== 'idPaso')) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Envía únicamente el identificador de la actividad',
      codigo: 'campos_invalidos'
    });
  }

  try {
    const progreso = await guardarPasoLeccion(req.usuario, req.params.idLeccion, req.body.idPaso);
    return res.json(progreso);
  } catch (error) {
    if (error instanceof ErrorReglaCurso) {
      return res.status(error.estado).json({ ok: false, mensaje: error.message, codigo: error.codigo });
    }
    console.error('No fue posible guardar el progreso de la lección');
    return res.status(503).json({
      ok: false,
      mensaje: 'No fue posible guardar tu progreso. Intenta más tarde',
      codigo: 'progreso_no_disponible'
    });
  }
});

const permisosEditor = [verificarTokenFirebase, cargarUsuario, requiereRol('maestro', 'administrador')];

async function responderEditor(res, operacion, estado) {
  try {
    const resultado = await operacion();
    if (estado === 204) return res.status(204).end();
    return res.status(estado).json(resultado);
  } catch (error) {
    if (error instanceof ErrorReglaCurso) {
      const cuerpo = { ok: false, mensaje: error.message, codigo: error.codigo };
      if (Array.isArray(error.errores)) cuerpo.errores = error.errores.map(({ ruta, codigo, mensaje }) => ({ ruta, codigo, mensaje }));
      return res.status(error.estado).json(cuerpo);
    }
    console.error('No fue posible completar la escritura de contenido');
    return res.status(503).json({ ok: false, mensaje: 'No fue posible guardar el contenido. Intenta más tarde', codigo: 'operacion_contenido_no_disponible' });
  }
}

router.patch('/:idLeccion', ...permisosEditor, (req, res) => responderEditor(
  res, () => editarLeccion(req.usuario, req.params.idLeccion, req.body), 200
));
router.delete('/:idLeccion', ...permisosEditor, (req, res) => responderEditor(
  res, () => eliminarLeccion(req.usuario, req.params.idLeccion), 204
));
router.post('/:idLeccion/pasos', ...permisosEditor, (req, res) => responderEditor(
  res, () => crearPaso(req.usuario, req.params.idLeccion, req.body), 201
));
router.put('/:idLeccion/orden-pasos', ...permisosEditor, (req, res) => responderEditor(
  res, () => reordenarPasos(req.usuario, req.params.idLeccion, req.body), 200
));

module.exports = router;
