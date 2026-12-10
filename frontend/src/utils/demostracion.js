// Texto que acompaña cada momento de la demostración «Mira cómo se hace».
// Se arma con los datos de la propia práctica, así no hay que escribir nada extra en el contenido.
export function textoDemostracion(fase, titulo, textoBoton) {
  if (fase === 'mirar') return `Mira la pantalla «${titulo}» del celular de práctica.`
  if (fase === 'mover') return `Busca el botón «${textoBoton}».`
  if (fase === 'tocar') return 'Tócalo una vez con tu dedo.'
  if (fase === 'listo') return '¡Así se hace! Ahora hazlo tú.'
  return ''
}
