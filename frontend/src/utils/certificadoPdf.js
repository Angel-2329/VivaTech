// Genera el certificado como PDF de una sola hoja (carta, vertical) sin usar la
// impresión del navegador. Se dibuja en un canvas a 200 ppp y se guarda como
// imagen JPEG dentro de un PDF armado aquí mismo (no necesita paquetes extra).
import { anioEmision, fechaLarga, textoDuracion, textoHoras } from './certificados.js'

const ANCHO = 1700 // 8.5 in × 200 ppp
const ALTO = 2200 // 11 in × 200 ppp

const COLOR = {
  accion: '#006194',
  primario: '#004870',
  cafe: '#8d4b00',
  durazno: '#ffdcc3',
  duraznoOscuro: '#ffb77d',
  azulClaro: '#cce5ff',
  textoCurso: '#6e3900',
  texto: '#131b2e',
  textoSuave: '#40474f',
  borde: '#717880',
  bordeSuave: '#c0c7d0',
  verde: '#006c4a',
}

const TITULOS = '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif'
const CUERPO = '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", "Segoe UI", system-ui, sans-serif'
const MONO = 'ui-monospace, Menlo, Consolas, monospace'

function fuente(ctx, peso, tamano, familia, espaciado = 0) {
  ctx.font = `${peso} ${tamano}px ${familia}`
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${espaciado}px`
}

function rectRedondo(ctx, x, y, ancho, alto, radio) {
  ctx.beginPath()
  ctx.moveTo(x + radio, y)
  ctx.arcTo(x + ancho, y, x + ancho, y + alto, radio)
  ctx.arcTo(x + ancho, y + alto, x, y + alto, radio)
  ctx.arcTo(x, y + alto, x, y, radio)
  ctx.arcTo(x, y, x + ancho, y, radio)
  ctx.closePath()
}

// Parte un texto en renglones que quepan en el ancho dado.
function renglones(ctx, texto, anchoMax) {
  const palabras = String(texto ?? '').split(/\s+/).filter(Boolean)
  const lineas = []
  let actual = ''
  for (const palabra of palabras) {
    const prueba = actual ? `${actual} ${palabra}` : palabra
    if (ctx.measureText(prueba).width <= anchoMax || !actual) {
      actual = prueba
    } else {
      lineas.push(actual)
      actual = palabra
    }
  }
  if (actual) lineas.push(actual)
  return lineas.length ? lineas : ['']
}

// Achica la letra hasta que el texto quepa en un renglón.
function ajustarTamano(ctx, texto, peso, tamano, minimo, familia, anchoMax) {
  let t = tamano
  fuente(ctx, peso, t, familia)
  while (t > minimo && ctx.measureText(texto).width > anchoMax) {
    t -= 2
    fuente(ctx, peso, t, familia)
  }
  return t
}

function centrado(ctx, texto, y) {
  ctx.textAlign = 'center'
  ctx.fillText(texto, ANCHO / 2, y)
  ctx.textAlign = 'left'
}

function palomita(ctx, x, y, r) {
  ctx.save()
  ctx.strokeStyle = COLOR.verde
  ctx.lineWidth = r * 0.16
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x - r * 0.45, y + r * 0.02)
  ctx.lineTo(x - r * 0.1, y + r * 0.37)
  ctx.lineTo(x + r * 0.5, y - r * 0.33)
  ctx.stroke()
  ctx.restore()
}

function dibujarSello(ctx, cx, cy, anio) {
  const e = 2.3 // el sello de la página mide 120; aquí ~276
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate((-8 * Math.PI) / 180)
  ctx.fillStyle = COLOR.durazno
  ctx.strokeStyle = COLOR.cafe
  ctx.lineWidth = 2 * e
  ctx.beginPath()
  ctx.arc(0, 0, 57 * e, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.setLineDash([2 * e, 3 * e])
  ctx.lineWidth = e
  ctx.beginPath()
  ctx.arc(0, 0, 53 * e, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  // Texto alrededor del círculo
  const texto = 'VIVA TECH · CURSO COMPLETADO · VIVA TECH · CURSO COMPLETADO · '
  fuente(ctx, 700, 8.5 * e, TITULOS)
  ctx.fillStyle = COLOR.cafe
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const radio = 45 * e
  const paso = (Math.PI * 2) / texto.length
  for (let i = 0; i < texto.length; i++) {
    const angulo = -Math.PI + i * paso
    ctx.save()
    ctx.rotate(angulo)
    ctx.translate(0, -radio)
    ctx.fillText(texto[i], 0, 0)
    ctx.restore()
  }

  ctx.beginPath()
  ctx.arc(0, 0, 33 * e, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 6 * e
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(-15 * e, -2 * e)
  ctx.lineTo(-5 * e, 8 * e)
  ctx.lineTo(16 * e, -14 * e)
  ctx.stroke()
  fuente(ctx, 700, 9 * e, TITULOS)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(anio, 0, 24 * e)
  ctx.restore()
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
}

function dibujarLogo(ctx, x, y, lado) {
  const degradado = ctx.createLinearGradient(x, y, x + lado, y + lado)
  degradado.addColorStop(0, COLOR.accion)
  degradado.addColorStop(1, COLOR.primario)
  ctx.fillStyle = degradado
  rectRedondo(ctx, x, y, lado, lado, lado * 0.3)
  ctx.fill()
  // Birrete de graduación dibujado (no depende de la fuente de íconos)
  const cx = x + lado / 2
  const cy = y + lado / 2
  const u = lado / 100
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(cx, cy - 26 * u)
  ctx.lineTo(cx + 36 * u, cy - 8 * u)
  ctx.lineTo(cx, cy + 10 * u)
  ctx.lineTo(cx - 36 * u, cy - 8 * u)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(cx - 22 * u, cy + 1 * u)
  ctx.lineTo(cx - 22 * u, cy + 16 * u)
  ctx.quadraticCurveTo(cx, cy + 30 * u, cx + 22 * u, cy + 16 * u)
  ctx.lineTo(cx + 22 * u, cy + 1 * u)
  ctx.lineTo(cx, cy + 12 * u)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 3 * u
  ctx.beginPath()
  ctx.moveTo(cx + 30 * u, cy - 5 * u)
  ctx.lineTo(cx + 30 * u, cy + 18 * u)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx + 30 * u, cy + 20 * u, 4 * u, 0, Math.PI * 2)
  ctx.fill()
}

function cargarImagenSvg(svg, lado) {
  const copia = svg.cloneNode(true)
  copia.setAttribute('width', String(lado))
  copia.setAttribute('height', String(lado))
  copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  const texto = new XMLSerializer().serializeToString(copia)
  const url = URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }))
  return new Promise((resolve) => {
    const imagen = new Image()
    imagen.onload = () => {
      URL.revokeObjectURL(url)
      resolve(imagen)
    }
    imagen.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(null)
    }
    imagen.src = url
  })
}

async function dibujarCertificado(certificado, svgQr) {
  if (document.fonts?.ready) await document.fonts.ready

  const canvas = document.createElement('canvas')
  canvas.width = ANCHO
  canvas.height = ALTO
  const ctx = canvas.getContext('2d')
  ctx.textBaseline = 'alphabetic'

  // Fondo y marco con degradado
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, ANCHO, ALTO)
  const m = 70
  const marco = ctx.createLinearGradient(m, m, ANCHO - m, ALTO - m)
  marco.addColorStop(0, COLOR.accion)
  marco.addColorStop(0.45, COLOR.primario)
  marco.addColorStop(1, COLOR.cafe)
  ctx.fillStyle = marco
  rectRedondo(ctx, m, m, ANCHO - 2 * m, ALTO - 2 * m, 44)
  ctx.fill()

  const ix = m + 16
  const iy = m + 16
  const iw = ANCHO - 2 * ix
  const ih = ALTO - 2 * iy
  ctx.save()
  rectRedondo(ctx, ix, iy, iw, ih, 32)
  ctx.clip()
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(ix, iy, iw, ih)
  for (const [cx, cy, color] of [
    [ix, iy, COLOR.azulClaro],
    [ix + iw, iy + ih, COLOR.durazno],
  ]) {
    const brillo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 380)
    brillo.addColorStop(0, color)
    brillo.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = brillo
    ctx.fillRect(ix, iy, iw, ih)
  }
  ctx.restore()
  ctx.strokeStyle = COLOR.duraznoOscuro
  ctx.lineWidth = 2
  rectRedondo(ctx, ix + 26, iy + 26, iw - 52, ih - 52, 20)
  ctx.stroke()

  const izq = ix + 110
  const der = ix + iw - 110
  const anchoUtil = der - izq

  // Encabezado
  let y = iy + 100
  dibujarLogo(ctx, izq, y, 110)
  fuente(ctx, 700, 46, TITULOS)
  ctx.fillStyle = COLOR.primario
  ctx.fillText('Viva Tech', izq + 140, y + 50)
  fuente(ctx, 400, 30, CUERPO)
  ctx.fillStyle = COLOR.textoSuave
  ctx.fillText('Alfabetización digital', izq + 140, y + 96)

  fuente(ctx, 700, 32, MONO, 2)
  const anchoFolio = ctx.measureText(certificado.folio).width + 60
  ctx.strokeStyle = COLOR.borde
  ctx.lineWidth = 2
  rectRedondo(ctx, der - anchoFolio, y + 20, anchoFolio, 70, 35)
  ctx.stroke()
  ctx.fillStyle = COLOR.texto
  ctx.fillText(certificado.folio, der - anchoFolio + 30, y + 67)

  // Título
  y += 250
  fuente(ctx, 700, 118, TITULOS, 5)
  ctx.fillStyle = COLOR.primario
  centrado(ctx, 'CERTIFICADO', y)
  y += 72
  fuente(ctx, 700, 44, TITULOS, 14)
  ctx.fillStyle = COLOR.cafe
  centrado(ctx, 'DE FINALIZACIÓN', y)
  fuente(ctx, 400, 30, CUERPO)

  y += 50
  const linea = ctx.createLinearGradient(ANCHO / 2 - 300, 0, ANCHO / 2 + 300, 0)
  linea.addColorStop(0, 'rgba(255,183,125,0)')
  linea.addColorStop(0.5, COLOR.duraznoOscuro)
  linea.addColorStop(1, 'rgba(255,183,125,0)')
  ctx.fillStyle = linea
  ctx.fillRect(ANCHO / 2 - 300, y - 2, 270, 4)
  ctx.fillRect(ANCHO / 2 + 30, y - 2, 270, 4)
  ctx.save()
  ctx.translate(ANCHO / 2, y)
  ctx.rotate(Math.PI / 4)
  ctx.fillStyle = COLOR.cafe
  ctx.fillRect(-11, -11, 22, 22)
  ctx.restore()

  // Nombre y curso
  y += 90
  fuente(ctx, 400, 36, CUERPO)
  ctx.fillStyle = COLOR.textoSuave
  centrado(ctx, 'Se otorga a', y)

  y += 110
  ajustarTamano(ctx, certificado.nombreCompleto, 700, 86, 48, TITULOS, anchoUtil - 80)
  ctx.fillStyle = COLOR.accion
  centrado(ctx, certificado.nombreCompleto, y)
  const anchoNombre = Math.min(ctx.measureText(certificado.nombreCompleto).width + 80, anchoUtil)
  ctx.fillStyle = COLOR.duraznoOscuro
  ctx.fillRect(ANCHO / 2 - anchoNombre / 2, y + 30, anchoNombre, 4)

  y += 110
  fuente(ctx, 400, 36, CUERPO)
  ctx.fillStyle = COLOR.textoSuave
  centrado(ctx, 'por completar el curso', y)

  y += 50
  let tamCurso = ajustarTamano(ctx, certificado.tituloCurso, 700, 52, 38, TITULOS, anchoUtil - 120)
  let lineasCurso = renglones(ctx, certificado.tituloCurso, anchoUtil - 120)
  if (lineasCurso.length > 2) {
    tamCurso = 38
    fuente(ctx, 700, tamCurso, TITULOS)
    lineasCurso = renglones(ctx, certificado.tituloCurso, anchoUtil - 120).slice(0, 3)
  }
  const altoRenglonCurso = tamCurso * 1.3
  const anchoCurso = Math.max(...lineasCurso.map((l) => ctx.measureText(l).width)) + 80
  const altoCurso = lineasCurso.length * altoRenglonCurso + 40
  ctx.fillStyle = COLOR.durazno
  rectRedondo(ctx, ANCHO / 2 - anchoCurso / 2, y, anchoCurso, altoCurso, 22)
  ctx.fill()
  ctx.fillStyle = COLOR.textoCurso
  lineasCurso.forEach((l, i) => centrado(ctx, l, y + 20 + tamCurso + i * altoRenglonCurso - tamCurso * 0.12))
  y += altoCurso

  const horas = textoHoras(certificado.horasCapacitacion)
  const duracion = textoDuracion(certificado.duracionMinutos)
  if (horas) {
    y += 70
    fuente(ctx, 700, 38, CUERPO)
    ctx.fillStyle = COLOR.primario
    centrado(ctx, `Horas de capacitación: ${horas}`, y)
  }
  if (duracion) {
    y += horas ? 54 : 70
    fuente(ctx, 400, 34, CUERPO)
    ctx.fillStyle = COLOR.textoSuave
    centrado(ctx, `${horas ? 'Tiempo en línea aproximado' : 'Duración aproximada'}: ${duracion}`, y)
  }

  // Pie (se dibuja de abajo hacia arriba para que siempre quepa en la hoja)
  const yAviso = iy + ih - 150
  const yPie = yAviso - 490

  // Módulos completados: dos columnas; si son muchos, la letra se achica.
  const modulos = (certificado.lecciones ?? []).map((l) => l.titulo).filter(Boolean)
  if (modulos.length) {
    const anchoColumna = (anchoUtil - 60) / 2
    const disponible = yPie - 60 - (y + 130)
    const medir = (tam, unRenglon) => {
      fuente(ctx, 400, tam, CUERPO)
      const partir = (titulo) => {
        const lineas = renglones(ctx, titulo, anchoColumna - tam * 1.9)
        if (!unRenglon || lineas.length === 1) return lineas
        let corto = lineas[0]
        while (corto.length > 1 && ctx.measureText(`${corto}…`).width > anchoColumna - tam * 1.9) corto = corto.slice(0, -1)
        return [`${corto.trimEnd()}…`]
      }
      const filas = []
      for (let i = 0; i < modulos.length; i += 2) {
        filas.push([partir(modulos[i]), i + 1 < modulos.length ? partir(modulos[i + 1]) : []])
      }
      const alto = filas.reduce((s, [a, b]) => s + Math.max(a.length, b.length) * tam * 1.35 + tam * 0.55, 0)
      return { tam, filas, alto }
    }
    let lista = null
    for (let tam = 34; tam >= 20 && !lista; tam -= 2) {
      const prueba = medir(tam, false)
      if (prueba.alto <= disponible) lista = prueba
    }
    if (!lista) lista = medir(20, true)

    // Si sobra espacio, la sección baja un poco para que no quede todo arriba.
    y += 100 + Math.max(0, Math.min((disponible - lista.alto) * 0.35, 120))
    fuente(ctx, 700, 36, TITULOS, 3)
    ctx.fillStyle = COLOR.texto
    ctx.fillText('MÓDULOS COMPLETADOS', izq, y)
    y += 30
    const { tam, filas } = lista
    fuente(ctx, 400, tam, CUERPO)
    for (const [a, b] of filas) {
      y += tam * 1.3
      ;[a, b].forEach((lineas, col) => {
        if (!lineas.length) return
        const x = izq + col * (anchoColumna + 60)
        palomita(ctx, x + tam * 0.55, y - tam * 0.33, tam * 0.5)
        lineas.forEach((l, k) => ctx.fillText(l, x + tam * 1.5, y + k * tam * 1.35))
      })
      y += (Math.max(a.length, b.length) - 1) * tam * 1.35 + tam * 0.55
    }
  }

  // Línea divisoria y datos
  ctx.fillStyle = COLOR.bordeSuave
  ctx.fillRect(izq, yPie, anchoUtil, 2)

  const datos = [
    ['Terminó el curso', fechaLarga(certificado.fechaFinalizacionCurso)],
    ['Fecha de emisión', fechaLarga(certificado.fechaEmision)],
    ['Folio', certificado.folio],
  ]
  let yDato = yPie + 90
  for (const [etiqueta, valor] of datos) {
    fuente(ctx, 400, 30, CUERPO)
    ctx.fillStyle = COLOR.textoSuave
    ctx.fillText(etiqueta, izq, yDato)
    if (etiqueta === 'Folio') fuente(ctx, 700, 36, MONO, 2)
    else fuente(ctx, 700, 38, CUERPO)
    ctx.fillStyle = COLOR.texto
    ctx.fillText(valor, izq, yDato + 50)
    yDato += 125
  }

  dibujarSello(ctx, ANCHO / 2 + 40, yPie + 225, anioEmision(certificado.fechaEmision))

  // Código QR (solo si la página lo muestra; en local sin dirección pública no hay QR)
  const imagenQr = svgQr ? await cargarImagenSvg(svgQr, 520) : null
  if (imagenQr) {
    const ladoCaja = 360
    const xCaja = der - ladoCaja
    const yCaja = yPie + 45
    ctx.strokeStyle = COLOR.borde
    ctx.lineWidth = 2
    ctx.fillStyle = '#ffffff'
    rectRedondo(ctx, xCaja, yCaja, ladoCaja, ladoCaja + 30, 22)
    ctx.fill()
    ctx.stroke()
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(imagenQr, xCaja + 55, yCaja + 30, 250, 250)
    ctx.imageSmoothingEnabled = true
    fuente(ctx, 700, 30, CUERPO)
    ctx.fillStyle = COLOR.texto
    ctx.textAlign = 'center'
    ctx.fillText('Escanea para verificar', xCaja + ladoCaja / 2, yCaja + 330)
    ctx.textAlign = 'left'
  }

  // Aviso final
  fuente(ctx, 400, 28, CUERPO)
  ctx.fillStyle = COLOR.textoSuave
  const aviso =
    'Constancia de participación sin validez oficial. Para comprobar que es auténtico, escanea el código QR o entra a la página de verificación.'
  renglones(ctx, aviso, anchoUtil - 60).forEach((l, i) => centrado(ctx, l, yAviso + i * 40))

  return canvas
}

function textoPdfUtf16(texto) {
  let hex = 'FEFF'
  for (const caracter of texto) {
    const codigo = caracter.codePointAt(0)
    if (codigo > 0xffff) continue
    hex += codigo.toString(16).padStart(4, '0').toUpperCase()
  }
  return `<${hex}>`
}

// Arma un PDF de una página tamaño carta con la imagen JPEG a hoja completa.
function armarPdf(jpeg, anchoPx, altoPx, titulo) {
  const codificador = new TextEncoder()
  const partes = []
  const posiciones = []
  let largo = 0
  const agregar = (dato) => {
    const bytes = typeof dato === 'string' ? codificador.encode(dato) : dato
    partes.push(bytes)
    largo += bytes.length
  }
  const objeto = (numero, contenido) => {
    posiciones[numero] = largo
    agregar(`${numero} 0 obj\n${contenido}\nendobj\n`)
  }

  agregar('%PDF-1.4\n%âãÏÓ\n')
  objeto(1, '<< /Type /Catalog /Pages 2 0 R >>')
  objeto(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  objeto(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>')

  posiciones[4] = largo
  agregar(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${anchoPx} /Height ${altoPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
  )
  agregar(jpeg)
  agregar('\nendstream\nendobj\n')

  const dibujo = 'q 612 0 0 792 0 0 cm /Im0 Do Q'
  objeto(5, `<< /Length ${dibujo.length} >>\nstream\n${dibujo}\nendstream`)
  objeto(6, `<< /Title ${textoPdfUtf16(titulo)} /Producer (Viva Tech) >>`)

  const inicioXref = largo
  let xref = 'xref\n0 7\n0000000000 65535 f \n'
  for (let i = 1; i <= 6; i++) xref += `${String(posiciones[i]).padStart(10, '0')} 00000 n \n`
  agregar(xref)
  agregar(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${inicioXref}\n%%EOF\n`)

  return new Blob(partes, { type: 'application/pdf' })
}

/**
 * Crea el PDF del certificado.
 * @param certificado datos del certificado (los mismos que usa <Certificado />)
 * @param svgQr el <svg> del código QR que ya está en la página (puede ser null)
 * @returns {Promise<Blob>}
 */
export async function crearPdfCertificado(certificado, svgQr) {
  const canvas = await dibujarCertificado(certificado, svgQr)
  const jpegBlob = await new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No se pudo crear la imagen'))), 'image/jpeg', 0.92),
  )
  const jpeg = new Uint8Array(await jpegBlob.arrayBuffer())
  return armarPdf(jpeg, ANCHO, ALTO, `Certificado ${certificado.folio} - ${certificado.tituloCurso}`)
}

export function nombreArchivoCertificado(certificado) {
  return `Certificado-${certificado.folio || 'Viva-Tech'}.pdf`
}
