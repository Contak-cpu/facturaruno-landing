import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: '¿Qué es el CAE?',
  description:
    'El CAE (Código de Autorización Electrónico) es lo que vuelve válida a tu factura ante AFIP/ARCA. Qué es, para qué sirve y cómo se obtiene al facturar electrónicamente.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="¿Qué es el CAE?"
        intro="El CAE es el número que transforma un PDF cualquiera en una factura electrónica válida. Sin CAE, no hay comprobante fiscal. Te lo explicamos en simple."
      >
        <H2>CAE: Código de Autorización Electrónico</H2>
        <P>
          El CAE es el código que AFIP/ARCA le asigna a cada comprobante en el momento de emitirlo. Es la prueba
          de que el organismo autorizó esa factura: le da validez fiscal y la hace oponible ante terceros. Cada
          comprobante autorizado tiene su propio CAE y una fecha de vencimiento del CAE.
        </P>

        <H2>¿Para qué sirve?</H2>
        <UL>
          <li>Confirma que la factura fue declarada y autorizada por AFIP/ARCA.</li>
          <li>Acompaña al comprobante junto con el QR fiscal que permite verificarlo.</li>
          <li>Es lo que tu cliente necesita para usar la factura (por ejemplo, para computar el IVA).</li>
        </UL>

        <H2>¿Cómo se obtiene?</H2>
        <P>
          Al emitir electrónicamente, el sistema se comunica con el Web Service de facturación de AFIP (WSFE),
          envía los datos del comprobante y, si todo está correcto, AFIP devuelve el CAE en el acto. Si algo no
          cierra —un dato del cliente, un importe—, AFIP rechaza el comprobante y devuelve el motivo exacto.
        </P>

        <Callout>
          En Facturar Uno este ida y vuelta es automático: emitís desde tus ventas y obtenés el CAE real, el número
          de comprobante y el PDF con QR sin entrar al portal de AFIP. Si una factura falla, ves el error puntual
          de AFIP para corregirla.
        </Callout>

        <H2>CAE en la factura</H2>
        <P>
          Una factura electrónica válida muestra el CAE, su fecha de vencimiento y el QR fiscal. Con ese QR,
          cualquiera puede constatar el comprobante en los sistemas de AFIP. Por eso, cuando facturás en lote,
          cada comprobante sale ya con su CAE listo para descargar y enviar al cliente.
        </P>
      </Article>
    </PageShell>
  )
}
