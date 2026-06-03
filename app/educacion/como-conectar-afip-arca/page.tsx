import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: 'Cómo conectar AFIP/ARCA paso a paso',
  description:
    'Qué necesitás (certificado digital, punto de venta, condición frente al IVA) y cómo delegar los Web Services de ARCA para empezar a facturar electrónicamente.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="Cómo conectar AFIP/ARCA paso a paso"
        intro="Para emitir comprobantes electrónicos hay que autorizar a la app a operar ante AFIP/ARCA en tu nombre. Se hace una sola vez. Esto es lo que necesitás y cómo es el proceso."
      >
        <H2>Qué necesitás tener a mano</H2>
        <UL>
          <li><strong className="text-white">CUIT y razón social</strong> de quien va a facturar.</li>
          <li><strong className="text-white">Certificado digital</strong> (archivo .p12 / .pfx) con su contraseña.</li>
          <li><strong className="text-white">Punto de venta</strong> habilitado para facturación electrónica (del 1 al 50).</li>
          <li>Tu <strong className="text-white">condición frente al IVA</strong> (Responsable Inscripto o Monotributista).</li>
        </UL>

        <H2>El wizard de delegación, paso a paso</H2>
        <UL>
          <li><strong className="text-white">1.</strong> Cargás tu CUIT y razón social.</li>
          <li><strong className="text-white">2.</strong> Subís el certificado digital y su contraseña.</li>
          <li><strong className="text-white">3.</strong> Elegís el punto de venta y el ambiente (homologación para probar o producción para facturar de verdad).</li>
          <li><strong className="text-white">4.</strong> Autorizás los Web Services necesarios (WSFE para facturar, Padrón, WSCDC).</li>
          <li><strong className="text-white">5.</strong> Completás la aceptación de la delegación en ARCA.</li>
        </UL>

        <Callout>
          ¿Homologación o producción? Homologación es el ambiente de prueba: emitís comprobantes que no tienen
          validez fiscal para verificar que todo funciona. Cuando estás listo, pasás a producción.
        </Callout>

        <H2>¿Qué son los Web Services?</H2>
        <P>
          Son los servicios oficiales de AFIP a los que la app se conecta para operar: WSAA autentica de forma
          segura, WSFE emite el comprobante y devuelve el CAE, el Padrón valida los datos del cliente y WSCDC
          permite constatar comprobantes. No tenés que tocarlos a mano: el wizard deja todo configurado.
        </P>

        <H2>Multi-empresa</H2>
        <P>
          Si facturás para varios CUIT —típico en contadores—, repetís la configuración por cada empresa
          representada, cada una con su certificado, punto de venta y condición. Después facturás para cualquiera de
          ellas desde el mismo lugar.
        </P>
      </Article>
    </PageShell>
  )
}
