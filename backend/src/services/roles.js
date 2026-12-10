// Roles que pueden tomar cursos como estudiante.
// El maestro también estudia desde su vista de estudiante (observación 7 de la docente).
// El administrador no: su cuenta es solo para administrar.
const ROLES_QUE_ESTUDIAN = Object.freeze(['estudiante', 'maestro']);

function puedeEstudiar(rol) {
  return ROLES_QUE_ESTUDIAN.includes(rol);
}

module.exports = { ROLES_QUE_ESTUDIAN, puedeEstudiar };
