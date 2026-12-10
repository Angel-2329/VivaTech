const { test } = require('node:test');
const assert = require('node:assert/strict');
const migracion = require('../migrations/1793923200009_horas-capacitacion');

function obtenerSql(direccion) {
  const sentencias = [];
  migracion[direccion]({ sql: (sentencia) => sentencias.push(sentencia) });
  assert.equal(sentencias.length, 1);
  return sentencias[0];
}

test('Migración horas: agrega la columna opcional en cursos y en certificados', () => {
  const sql = obtenerSql('up');
  assert.match(sql, /ALTER TABLE cursos\s+ADD COLUMN horas_capacitacion SMALLINT;/);
  assert.match(sql, /ALTER TABLE certificados\s+ADD COLUMN horas_capacitacion SMALLINT;/);
  assert.doesNotMatch(sql, /horas_capacitacion SMALLINT\s+(?:NOT NULL|DEFAULT)/);
});

test('Migración horas: limita los valores de 1 a 40 o vacío', () => {
  const sql = obtenerSql('up');
  assert.match(sql, /chk_cursos_horas_capacitacion\s+CHECK \(horas_capacitacion IS NULL OR horas_capacitacion BETWEEN 1 AND 40\)/);
  assert.match(sql, /chk_certificados_horas_capacitacion\s+CHECK \(horas_capacitacion IS NULL OR horas_capacitacion BETWEEN 1 AND 40\)/);
});

test('Migración horas: down quita restricciones y columnas sin CASCADE', () => {
  const sql = obtenerSql('down');
  assert.match(sql, /DROP CONSTRAINT chk_certificados_horas_capacitacion/);
  assert.match(sql, /DROP COLUMN horas_capacitacion/);
  assert.match(sql, /DROP CONSTRAINT chk_cursos_horas_capacitacion/);
  assert.doesNotMatch(sql, /CASCADE/i);
});
