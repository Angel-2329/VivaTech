const LIMITES_TEXTO = Object.freeze({
  categoria: 60,
  titulo: 100,
  descripcion: 300,
  objetivo: 200,
  instruccion: 300,
  pregunta: 200,
  opcion: 100,
  pista: 200,
  mensajeAcierto: 150,
  tituloPantalla: 40,
  subtituloPantalla: 80,
  elementoLista: 150,
  aviso: 200,
  alt: 80,
  termino: 40,
  significado: 200,
  etiquetaCampo: 40,
  ayudaCampo: 80,
  empresa: 40,
  etiquetaDato: 30,
  valorDato: 40,
  remitente: 40,
  hora: 10,
  textoMensaje: 300,
  senal: 100,
  consejo: 200,
  tituloFinal: 40,
  textoFinal: 150
});

// Prácticas que solo entran con el contenido del curso (no se crean desde el editor)
const TIPOS_SOLO_CARGA = Object.freeze(['pantallas', 'escribir', 'mensajes']);
const TIPOS_PRACTICA = Object.freeze(['toque', 'opcion', ...TIPOS_SOLO_CARGA]);

// Respuesta de la práctica de escribir: un número (hasta 20 cifras) o una cantidad con centavos
const RESPUESTA_ESCRIBIR = /^(?:[0-9]{1,20}|[0-9]{1,7}\.[0-9]{2})$/;

function esObjeto(valor) {
  return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
}

function crearContexto(publicable) {
  if (typeof publicable !== 'boolean') {
    throw new TypeError('La opción publicable debe ser booleana');
  }

  const errores = [];

  function error(ruta, codigo, mensaje) {
    errores.push({ ruta, codigo, mensaje });
  }

  function objeto(valor, ruta) {
    if (!esObjeto(valor)) {
      error(ruta, 'objeto_requerido', 'Debe ser un objeto JSON');
      return false;
    }
    return true;
  }

  function texto(valor, ruta, maximo) {
    if (typeof valor !== 'string') {
      error(ruta, 'texto_requerido', 'Debe ser una cadena de texto');
      return false;
    }

    const longitud = Array.from(valor.trim()).length;
    if (longitud < 1 || (maximo !== undefined && longitud > maximo)) {
      error(
        ruta,
        'longitud_invalida',
        maximo === undefined
          ? 'El texto no puede estar vacío'
          : `El texto debe tener entre 1 y ${maximo} caracteres`
      );
      return false;
    }
    return true;
  }

  function entero(valor, ruta, minimo, maximo) {
    if (!Number.isInteger(valor) || valor < minimo || valor > maximo) {
      error(ruta, 'entero_invalido', `Debe ser un entero de ${minimo} a ${maximo}`);
      return false;
    }
    return true;
  }

  function arreglo(valor, ruta, minimo, maximo) {
    if (!Array.isArray(valor)) {
      error(ruta, 'arreglo_requerido', 'Debe ser un arreglo');
      return false;
    }
    if (valor.length < minimo || valor.length > maximo) {
      error(ruta, 'cantidad_invalida', `Debe contener entre ${minimo} y ${maximo} elementos`);
    }
    return true;
  }

  function orden(valor, ruta) {
    return entero(valor, ruta, 1, 2147483647);
  }

  function soloCampos(valor, permitidos, ruta) {
    if (esObjeto(valor) && Object.keys(valor).some((clave) => !permitidos.includes(clave))) {
      error(ruta, 'campos_invalidos', `Solo se admiten estos campos: ${permitidos.join(', ')}`);
    }
  }

  function booleanoOpcional(valor, campo, ruta) {
    if (Object.hasOwn(valor, campo) && typeof valor[campo] !== 'boolean') {
      error(`${ruta}.${campo}`, 'booleano_invalido', 'Debe ser true o false');
    }
  }

  function pantallaApp(valor, ruta) {
    if (!objeto(valor, ruta)) return;
    texto(valor.titulo, `${ruta}.titulo`, LIMITES_TEXTO.tituloPantalla);
    if (Object.hasOwn(valor, 'subtitulo')) texto(valor.subtitulo, `${ruta}.subtitulo`, LIMITES_TEXTO.subtituloPantalla);
  }

  // Botones de una pantalla de práctica: ids únicos y una respuesta correcta que exista
  function botones(valor, ruta, maximo, conIcono) {
    const ids = new Set();
    if (arreglo(valor.opciones, `${ruta}.opciones`, 2, maximo)) {
      valor.opciones.forEach((opcion, indice) => {
        const ubicacion = `${ruta}.opciones[${indice}]`;
        if (!objeto(opcion, ubicacion)) return;

        if (typeof opcion.id !== 'string' || !/^[a-z0-9_-]{1,20}$/.test(opcion.id)) {
          error(`${ubicacion}.id`, 'id_opcion_invalido', 'Usa de 1 a 20 letras minúsculas sin acentos, números, guion o guion bajo');
        } else {
          if (ids.has(opcion.id)) {
            error(`${ubicacion}.id`, 'id_opcion_duplicado', 'El ID debe ser único dentro de la actividad');
          }
          ids.add(opcion.id);
        }

        texto(opcion.texto, `${ubicacion}.texto`, LIMITES_TEXTO.opcion);
        if (conIcono && Object.hasOwn(opcion, 'icono')) {
          texto(opcion.icono, `${ubicacion}.icono`);
        }
      });
    }

    if (typeof valor.correcta !== 'string' || !ids.has(valor.correcta)) {
      error(`${ruta}.correcta`, 'respuesta_invalida', 'Debe ser el ID de una opción válida de la actividad');
    }
  }

  function datosResumen(valor, ruta, minimo, maximo, conResaltado) {
    if (!arreglo(valor, ruta, minimo, maximo)) return;
    valor.forEach((dato, indice) => {
      const ubicacion = `${ruta}[${indice}]`;
      if (!objeto(dato, ubicacion)) return;
      soloCampos(dato, conResaltado ? ['etiqueta', 'valor', 'resaltado'] : ['etiqueta', 'valor'], ubicacion);
      texto(dato.etiqueta, `${ubicacion}.etiqueta`, LIMITES_TEXTO.etiquetaDato);
      texto(dato.valor, `${ubicacion}.valor`, LIMITES_TEXTO.valorDato);
      if (conResaltado) booleanoOpcional(dato, 'resaltado', ubicacion);
    });
  }

  // Varias pantallas seguidas: de 2 a 4, cada una con sus botones y su pista
  function actividadPantallas(valor, ruta) {
    soloCampos(valor, ['tipo', 'pantallas', 'final', 'mensajeAcierto', 'guiada'], ruta);
    booleanoOpcional(valor, 'guiada', ruta);
    texto(valor.mensajeAcierto, `${ruta}.mensajeAcierto`, LIMITES_TEXTO.mensajeAcierto);

    if (arreglo(valor.pantallas, `${ruta}.pantallas`, 2, 4)) {
      valor.pantallas.forEach((pantalla, indice) => {
        const ubicacion = `${ruta}.pantallas[${indice}]`;
        if (!objeto(pantalla, ubicacion)) return;
        soloCampos(pantalla, ['titulo', 'subtitulo', 'datos', 'opciones', 'correcta', 'pista'], ubicacion);
        pantallaApp(pantalla, ubicacion);
        if (Object.hasOwn(pantalla, 'datos')) datosResumen(pantalla.datos, `${ubicacion}.datos`, 1, 4, false);
        botones(pantalla, ubicacion, 6, true);
        texto(pantalla.pista, `${ubicacion}.pista`, LIMITES_TEXTO.pista);
      });
    }

    if (Object.hasOwn(valor, 'final') && objeto(valor.final, `${ruta}.final`)) {
      soloCampos(valor.final, ['titulo', 'texto'], `${ruta}.final`);
      texto(valor.final.titulo, `${ruta}.final.titulo`, LIMITES_TEXTO.tituloFinal);
      texto(valor.final.texto, `${ruta}.final.texto`, LIMITES_TEXTO.textoFinal);
    }
  }

  // Copiar un dato del recibo con el teclado de números
  function actividadEscribir(valor, ruta) {
    soloCampos(valor, ['tipo', 'pantalla', 'etiqueta', 'ayuda', 'respuesta', 'recibo', 'pista', 'mensajeAcierto'], ruta);
    if (objeto(valor.pantalla, `${ruta}.pantalla`)) {
      soloCampos(valor.pantalla, ['titulo', 'subtitulo'], `${ruta}.pantalla`);
      pantallaApp(valor.pantalla, `${ruta}.pantalla`);
    }
    texto(valor.etiqueta, `${ruta}.etiqueta`, LIMITES_TEXTO.etiquetaCampo);
    if (Object.hasOwn(valor, 'ayuda')) texto(valor.ayuda, `${ruta}.ayuda`, LIMITES_TEXTO.ayudaCampo);
    texto(valor.pista, `${ruta}.pista`, LIMITES_TEXTO.pista);
    texto(valor.mensajeAcierto, `${ruta}.mensajeAcierto`, LIMITES_TEXTO.mensajeAcierto);

    const respuestaValida = typeof valor.respuesta === 'string' && RESPUESTA_ESCRIBIR.test(valor.respuesta);
    if (!respuestaValida) {
      error(`${ruta}.respuesta`, 'respuesta_escribir_invalida', 'Escribe solo números (hasta 20) o una cantidad con dos decimales, sin espacios');
    }

    if (!objeto(valor.recibo, `${ruta}.recibo`)) return;
    soloCampos(valor.recibo, ['empresa', 'datos'], `${ruta}.recibo`);
    texto(valor.recibo.empresa, `${ruta}.recibo.empresa`, LIMITES_TEXTO.empresa);
    datosResumen(valor.recibo.datos, `${ruta}.recibo.datos`, 2, 5, true);

    if (!Array.isArray(valor.recibo.datos)) return;
    const resaltados = valor.recibo.datos.filter((dato) => esObjeto(dato) && dato.resaltado === true);
    if (resaltados.length !== 1) {
      error(`${ruta}.recibo.datos`, 'resaltado_invalido', 'Marca con resaltado exactamente el dato que hay que copiar');
      return;
    }
    // El dato marcado del recibo debe ser el mismo que la respuesta (sin espacios, comas ni signo de pesos)
    const copiado = typeof resaltados[0].valor === 'string' ? resaltados[0].valor.replace(/[\s,$]/g, '') : null;
    if (respuestaValida && copiado !== valor.respuesta) {
      error(`${ruta}.respuesta`, 'respuesta_no_coincide', 'La respuesta debe ser igual al dato marcado del recibo');
    }
  }

  // ¿Real o engaño? La persona abre un mensaje de la bandeja y decide
  function actividadMensajes(valor, ruta) {
    soloCampos(valor, ['tipo', 'mensajes', 'revisar', 'respuesta', 'senales', 'consejo', 'pista', 'mensajeAcierto'], ruta);
    texto(valor.pista, `${ruta}.pista`, LIMITES_TEXTO.pista);
    texto(valor.mensajeAcierto, `${ruta}.mensajeAcierto`, LIMITES_TEXTO.mensajeAcierto);
    texto(valor.consejo, `${ruta}.consejo`, LIMITES_TEXTO.consejo);

    if (valor.respuesta !== 'engano' && valor.respuesta !== 'confiable') {
      error(`${ruta}.respuesta`, 'respuesta_invalida', 'La respuesta debe ser engano o confiable');
    }

    if (arreglo(valor.senales, `${ruta}.senales`, 1, 4)) {
      valor.senales.forEach((senal, indice) => texto(senal, `${ruta}.senales[${indice}]`, LIMITES_TEXTO.senal));
    }

    const ids = new Set();
    if (arreglo(valor.mensajes, `${ruta}.mensajes`, 2, 4)) {
      valor.mensajes.forEach((mensaje, indice) => {
        const ubicacion = `${ruta}.mensajes[${indice}]`;
        if (!objeto(mensaje, ubicacion)) return;
        soloCampos(mensaje, ['id', 'remitente', 'hora', 'texto', 'esBanco'], ubicacion);
        if (typeof mensaje.id !== 'string' || !/^[a-z0-9_-]{1,20}$/.test(mensaje.id)) {
          error(`${ubicacion}.id`, 'id_opcion_invalido', 'Usa de 1 a 20 letras minúsculas sin acentos, números, guion o guion bajo');
        } else {
          if (ids.has(mensaje.id)) error(`${ubicacion}.id`, 'id_opcion_duplicado', 'El ID debe ser único dentro de la actividad');
          ids.add(mensaje.id);
        }
        texto(mensaje.remitente, `${ubicacion}.remitente`, LIMITES_TEXTO.remitente);
        texto(mensaje.hora, `${ubicacion}.hora`, LIMITES_TEXTO.hora);
        texto(mensaje.texto, `${ubicacion}.texto`, LIMITES_TEXTO.textoMensaje);
        booleanoOpcional(mensaje, 'esBanco', ubicacion);
      });
    }

    if (typeof valor.revisar !== 'string' || !ids.has(valor.revisar)) {
      error(`${ruta}.revisar`, 'mensaje_invalido', 'Debe ser el ID de uno de los mensajes');
    }
  }

  function recurso(valor, ruta) {
    if (!objeto(valor, ruta)) return;

    if (valor.tipo === 'icono') {
      texto(valor.nombre, `${ruta}.nombre`);
      texto(valor.alt, `${ruta}.alt`, LIMITES_TEXTO.alt);
    } else if (valor.tipo === 'lista') {
      if (arreglo(valor.elementos, `${ruta}.elementos`, 2, 5)) {
        valor.elementos.forEach((elemento, indice) => {
          texto(elemento, `${ruta}.elementos[${indice}]`, LIMITES_TEXTO.elementoLista);
        });
      }
    } else if (valor.tipo === 'aviso') {
      texto(valor.texto, `${ruta}.texto`, LIMITES_TEXTO.aviso);
    } else if (valor.tipo === 'palabra') {
      soloCampos(valor, ['tipo', 'termino', 'significado'], ruta);
      texto(valor.termino, `${ruta}.termino`, LIMITES_TEXTO.termino);
      texto(valor.significado, `${ruta}.significado`, LIMITES_TEXTO.significado);
    } else if (valor.tipo === 'video') {
      if (valor.plataforma !== 'youtube') {
        error(`${ruta}.plataforma`, 'plataforma_video_invalida', 'La plataforma debe ser youtube');
      }
      if (typeof valor.idVideo !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(valor.idVideo)) {
        error(`${ruta}.idVideo`, 'id_video_invalido', 'El identificador de video debe tener 11 caracteres válidos');
      }
      texto(valor.titulo, `${ruta}.titulo`, LIMITES_TEXTO.titulo);
      if (Object.keys(valor).some((clave) => !['tipo', 'plataforma', 'idVideo', 'titulo'].includes(clave))) {
        error(ruta, 'campos_video_invalidos', 'El recurso persistido solo admite tipo, plataforma, idVideo y titulo');
      }
    } else {
      error(`${ruta}.tipo`, 'tipo_recurso_invalido', 'El recurso debe ser icono, lista, aviso, video o palabra');
    }
  }

  function actividad(valor, ruta) {
    if (!objeto(valor, ruta)) return;

    if (valor.tipo === 'lectura') {
      if (Object.keys(valor).some((campo) => campo !== 'tipo')) {
        error(ruta, 'lectura_con_campos_extra', 'La actividad de lectura solo contiene tipo');
      }
      return;
    }

    if (valor.tipo === 'pantallas') return actividadPantallas(valor, ruta);
    if (valor.tipo === 'escribir') return actividadEscribir(valor, ruta);
    if (valor.tipo === 'mensajes') return actividadMensajes(valor, ruta);

    if (valor.tipo !== 'toque' && valor.tipo !== 'opcion') {
      error(`${ruta}.tipo`, 'tipo_actividad_invalido', 'La actividad debe ser lectura, toque, opcion, pantallas, escribir o mensajes');
      return;
    }

    if (valor.tipo === 'toque') {
      pantallaApp(valor.pantalla, `${ruta}.pantalla`);
      booleanoOpcional(valor, 'guiada', ruta);
    } else {
      texto(valor.pregunta, `${ruta}.pregunta`, LIMITES_TEXTO.pregunta);
    }

    texto(valor.pista, `${ruta}.pista`, LIMITES_TEXTO.pista);
    texto(valor.mensajeAcierto, `${ruta}.mensajeAcierto`, LIMITES_TEXTO.mensajeAcierto);
    botones(valor, ruta, valor.tipo === 'toque' ? 6 : 4, valor.tipo === 'toque');
  }

  function paso(valor, ruta) {
    if (!objeto(valor, ruta)) return;
    orden(valor.orden, `${ruta}.orden`);
    texto(valor.instruccion, `${ruta}.instruccion`, LIMITES_TEXTO.instruccion);

    if (!Array.isArray(valor.recursos)) {
      error(`${ruta}.recursos`, 'arreglo_requerido', 'Los recursos deben ser un arreglo, aunque esté vacío');
    } else {
      valor.recursos.forEach((elemento, indice) => recurso(elemento, `${ruta}.recursos[${indice}]`));
      const palabras = valor.recursos.filter((elemento) => esObjeto(elemento) && elemento.tipo === 'palabra');
      if (palabras.length > 3) error(`${ruta}.recursos`, 'palabras_excedidas', 'Usa como máximo 3 palabras nuevas por actividad');
      const videos = valor.recursos.filter((elemento) => esObjeto(elemento) && elemento.tipo === 'video');
      if (videos.length > 1) error(`${ruta}.recursos`, 'video_duplicado', 'Solo se permite un video por actividad');
      if (videos.length && valor.actividad?.tipo !== 'lectura') {
        error(`${ruta}.recursos`, 'video_solo_lectura', 'El video solo se permite en actividades de lectura');
      }
    }

    actividad(valor.actividad, `${ruta}.actividad`);
  }

  function leccion(valor, ruta) {
    if (!objeto(valor, ruta)) return;
    orden(valor.orden, `${ruta}.orden`);
    texto(valor.titulo, `${ruta}.titulo`, LIMITES_TEXTO.titulo);
    texto(valor.objetivo, `${ruta}.objetivo`, LIMITES_TEXTO.objetivo);
    entero(valor.duracionEstimadaMinutos, `${ruta}.duracionEstimadaMinutos`, 1, 15);

    if (arreglo(valor.pasos, `${ruta}.pasos`, publicable ? 3 : 0, 12)) {
      valor.pasos.forEach((elemento, indice) => {
        const ubicacion = `${ruta}.pasos[${indice}]`;
        paso(elemento, ubicacion);
        if (esObjeto(elemento) && Number.isInteger(elemento.orden) && elemento.orden !== indice + 1) {
          error(`${ubicacion}.orden`, 'orden_no_consecutivo', 'Las actividades deben estar ordenadas de 1 a n, sin saltos ni repeticiones');
        }
      });

      if (publicable && !valor.pasos.some((elemento) => (
        esObjeto(elemento)
        && esObjeto(elemento.actividad)
        && TIPOS_PRACTICA.includes(elemento.actividad.tipo)
      ))) {
        error(`${ruta}.pasos`, 'practica_requerida', 'Un módulo publicable necesita al menos una práctica');
      }
    }
  }

  function curso(valor, ruta) {
    if (!objeto(valor, ruta)) return;
    texto(valor.categoria, `${ruta}.categoria`, LIMITES_TEXTO.categoria);
    orden(valor.orden, `${ruta}.orden`);
    texto(valor.titulo, `${ruta}.titulo`, LIMITES_TEXTO.titulo);
    texto(valor.descripcion, `${ruta}.descripcion`, LIMITES_TEXTO.descripcion);

    if (arreglo(valor.lecciones, `${ruta}.lecciones`, publicable ? 1 : 0, 10)) {
      const ordenes = new Set();
      valor.lecciones.forEach((elemento, indice) => {
        const ubicacion = `${ruta}.lecciones[${indice}]`;
        leccion(elemento, ubicacion);
        if (esObjeto(elemento) && Number.isInteger(elemento.orden)) {
          if (ordenes.has(elemento.orden)) {
            error(`${ubicacion}.orden`, 'orden_duplicado', 'El orden del módulo debe ser único dentro del curso');
          }
          ordenes.add(elemento.orden);
        }
      });
    }
  }

  return { curso, leccion, paso, resultado: () => ({ valido: errores.length === 0, errores }) };
}

function validarCurso(valor, { publicable = true } = {}) {
  const contexto = crearContexto(publicable);
  contexto.curso(valor, 'curso');
  return contexto.resultado();
}

function validarLeccion(valor, { publicable = true } = {}) {
  const contexto = crearContexto(publicable);
  contexto.leccion(valor, 'leccion');
  return contexto.resultado();
}

function validarPaso(valor) {
  const contexto = crearContexto(false);
  contexto.paso(valor, 'paso');
  return contexto.resultado();
}

module.exports = { LIMITES_TEXTO, TIPOS_SOLO_CARGA, TIPOS_PRACTICA, validarCurso, validarLeccion, validarPaso };
