import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import Certificado from '../../components/certificado/Certificado.jsx'
import PlantillaPanel from '../../components/panel/PlantillaPanel.jsx'
import { EstadoCarga, EstadoError, EstadoVacio } from '../../components/panel/EstadosCarga.jsx'
import { useDatos } from '../../hooks/useDatos.js'
import { listarMisCertificados } from '../../services/certificadosService.js'
import { urlAgregarLinkedIn, urlCompartirLinkedIn, urlVerificacion } from '../../utils/certificados.js'
import { crearPdfCertificado, nombreArchivoCertificado } from '../../utils/certificadoPdf.js'

function VistaCertificado() {
  const { idCertificado } = useParams()
  const { datos: certificados, cargando, error, reintentar } = useDatos(listarMisCertificados)
  const certificado = certificados?.find((actual) => actual.idCertificado === idCertificado) ?? null
  const noExiste = Boolean(certificados) && !certificado
  const enlaceVerificacion = certificado ? urlVerificacion(certificado.codigoVerificacion) : null
  const contenedorRef = useRef(null)
  const [creandoPdf, setCreandoPdf] = useState(false)
  const [errorPdf, setErrorPdf] = useState('')

  // Crea el PDF de una sola hoja a partir de los datos del certificado.
  async function obtenerPdf() {
    const svgQr = contenedorRef.current?.querySelector('.certificado__qr svg') ?? null
    return crearPdfCertificado(certificado, svgQr)
  }

  async function descargarPdf() {
    setErrorPdf('')
    setCreandoPdf(true)
    try {
      const url = URL.createObjectURL(await obtenerPdf())
      const enlace = document.createElement('a')
      enlace.href = url
      enlace.download = nombreArchivoCertificado(certificado)
      document.body.appendChild(enlace)
      enlace.click()
      enlace.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch {
      setErrorPdf('No se pudo crear el PDF. Inténtalo otra vez.')
    } finally {
      setCreandoPdf(false)
    }
  }

  // Abre el PDF en otra pestaña; ahí el visor de PDF tiene su botón de imprimir.
  async function abrirParaImprimir() {
    setErrorPdf('')
    const ventana = window.open('', '_blank')
    setCreandoPdf(true)
    try {
      const url = URL.createObjectURL(await obtenerPdf())
      if (ventana) ventana.location.href = url
      else window.location.href = url
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch {
      ventana?.close()
      setErrorPdf('No se pudo crear el PDF. Inténtalo otra vez.')
    } finally {
      setCreandoPdf(false)
    }
  }

  return (
    <PlantillaPanel
      titulo={certificado ? `Certificado: ${certificado.tituloCurso}` : 'Tu certificado'}
      regresarA="/estudiante/certificados"
      textoRegresar="Regresar a Mis certificados"
    >
      {cargando && <EstadoCarga texto="Cargando tu certificado…" />}

      {noExiste && (
        <EstadoVacio icono="search_off" titulo="No encontramos este certificado">
          <p>Revisa tus certificados en la lista.</p>
          <div>
            <Link className="vt-btn vt-btn-primary" to="/estudiante/certificados">
              Ir a Mis certificados
            </Link>
          </div>
        </EstadoVacio>
      )}
      {error && <EstadoError error={error} onReintentar={reintentar} />}

      {certificado && (
        <>
          <div ref={contenedorRef}>
            <Certificado certificado={certificado} />
          </div>

          <div className="vt-stack certificado__no-imprimir">
            <div className="vt-cluster">
              <button type="button" className="vt-btn vt-btn-primary" onClick={descargarPdf} disabled={creandoPdf}>
                <span className="vt-icon" aria-hidden="true">
                  download
                </span>
                {creandoPdf ? 'Creando PDF…' : 'Descargar PDF'}
              </button>
              <button type="button" className="vt-btn vt-btn-secondary" onClick={abrirParaImprimir} disabled={creandoPdf}>
                <span className="vt-icon" aria-hidden="true">
                  print
                </span>
                Imprimir
              </button>
              <Link className="vt-btn vt-btn-outline" to={`/verificar/${encodeURIComponent(certificado.codigoVerificacion)}`}>
                <span className="vt-icon" aria-hidden="true">
                  verified
                </span>
                Ver la página de verificación
              </Link>
            </div>
            <p className="vt-body-sm vt-text-muted">
              El PDF sale en una sola hoja tamaño carta. Con «Imprimir» se abre el PDF en otra pestaña y ahí eliges
              imprimir.
            </p>
            {errorPdf && (
              <p className="vt-body-sm" role="alert">
                {errorPdf}
              </p>
            )}

            {enlaceVerificacion && (
              <section className="vt-card vt-card-subtle vt-stack vt-stack-sm" aria-labelledby="titulo-linkedin">
                <h2 id="titulo-linkedin" className="vt-headline-sm">
                  Compártelo en LinkedIn (opcional)
                </h2>
                <p>
                  Es gratis. Si no tienes cuenta, LinkedIn te pedirá iniciar sesión y tú decides si sigues. Quien lo vea
                  podrá comprobarlo en{' '}
                  <span className="certificado__enlace">{enlaceVerificacion}</span>
                </p>
                <div className="vt-cluster">
                  <a
                    className="vt-btn vt-btn-secondary"
                    href={urlAgregarLinkedIn(certificado)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agregar a mi perfil de LinkedIn
                    <span className="vt-visually-hidden"> (se abre en una pestaña nueva)</span>
                    <span className="vt-icon" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                  <a
                    className="vt-btn vt-btn-outline"
                    href={urlCompartirLinkedIn(certificado)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Compartir en LinkedIn
                    <span className="vt-visually-hidden"> (se abre en una pestaña nueva)</span>
                    <span className="vt-icon" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </div>
              </section>
            )}
          </div>
        </>
      )}
    </PlantillaPanel>
  )
}

export default VistaCertificado
