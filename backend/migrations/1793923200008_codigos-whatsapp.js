exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE codigos_whatsapp (
      id_codigo BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      telefono_hash CHAR(64) NOT NULL,
      codigo_hash CHAR(64) NOT NULL,
      intentos SMALLINT NOT NULL DEFAULT 0,
      creado_en TIMESTAMPTZ NOT NULL DEFAULT now(),
      vence_en TIMESTAMPTZ NOT NULL,
      usado_en TIMESTAMPTZ NULL,

      CONSTRAINT ck_codigos_whatsapp_intentos
        CHECK (intentos BETWEEN 0 AND 5),

      CONSTRAINT ck_codigos_whatsapp_hashes
        CHECK (telefono_hash ~ '^[0-9a-f]{64}$' AND codigo_hash ~ '^[0-9a-f]{64}$')
    );

    CREATE INDEX ix_codigos_whatsapp_telefono
      ON codigos_whatsapp (telefono_hash, creado_en DESC);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE codigos_whatsapp;
  `);
};
