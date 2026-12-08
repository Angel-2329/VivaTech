const { test } = require('node:test');
const assert = require('node:assert/strict');
const migracion = require('../migrations/1793923200008_codigos-whatsapp');

function obtenerSql(direccion) {
  const sentencias = [];
  migracion[direccion]({ sql: (sentencia) => sentencias.push(sentencia) });
  assert.equal(sentencias.length, 1);
  return sentencias[0];
}

test('Migración codigos_whatsapp: crea la tabla y su índice', () => {
  const sql = obtenerSql('up');
  assert.match(sql, /CREATE TABLE codigos_whatsapp \(/);
  assert.match(sql, /telefono_hash CHAR\(64\) NOT NULL,/);
  assert.match(sql, /codigo_hash CHAR\(64\) NOT NULL,/);
  assert.match(sql, /CHECK \(intentos BETWEEN 0 AND 5\)/);
  assert.match(sql, /CREATE INDEX ix_codigos_whatsapp_telefono/);
});

test('Migración codigos_whatsapp: no tiene columnas para el teléfono o el código sin cifrar', () => {
  const sql = obtenerSql('up');
  assert.doesNotMatch(sql, /\btelefono\s+(VARCHAR|TEXT|CHAR\(10\))|\bcodigo\s+(VARCHAR|TEXT|CHAR\(6\))/i);
});

test('Migración codigos_whatsapp: down borra solo la tabla', () => {
  const sql = obtenerSql('down');
  assert.match(sql, /DROP TABLE codigos_whatsapp;/);
  assert.doesNotMatch(sql, /CASCADE/i);
});
