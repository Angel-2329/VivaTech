exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE cursos
      ADD COLUMN horas_capacitacion SMALLINT;

    ALTER TABLE cursos
      ADD CONSTRAINT chk_cursos_horas_capacitacion
      CHECK (horas_capacitacion IS NULL OR horas_capacitacion BETWEEN 1 AND 40);

    ALTER TABLE certificados
      ADD COLUMN horas_capacitacion SMALLINT;

    ALTER TABLE certificados
      ADD CONSTRAINT chk_certificados_horas_capacitacion
      CHECK (horas_capacitacion IS NULL OR horas_capacitacion BETWEEN 1 AND 40);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    ALTER TABLE certificados
      DROP CONSTRAINT chk_certificados_horas_capacitacion;

    ALTER TABLE certificados
      DROP COLUMN horas_capacitacion;

    ALTER TABLE cursos
      DROP CONSTRAINT chk_cursos_horas_capacitacion;

    ALTER TABLE cursos
      DROP COLUMN horas_capacitacion;
  `);
};
