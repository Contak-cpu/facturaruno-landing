import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: 'Cómo facturar muchas ventas de una',
  description:
    'El paso a paso para emitir comprobantes en lote desde tus ventas de Tiendanube, Shopify y MercadoLibre, sin cargar cada factura a mano.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="Cómo facturar muchas ventas de una"
        intro="Facturar de a una es tedioso y propenso a errores. La facturación masiva te deja emitir decenas o cientos de comprobantes en un solo paso. Así funciona."
      >
        <H2>El problema de facturar a mano</H2>
        <P>
          Si vendés en volumen, cargar cada comprobante en el portal de AFIP —copiando cliente, ítems e importes
          uno por uno— se vuelve lento y arriesgado. Un dato mal copiado es un comprobante rechazado.
        </P>

        <H2>El flujo en lote, paso a paso</H2>
        <UL>
          <li><strong className="text-white">1. Tus ventas llegan solas:</strong> las ventas no facturadas de tus tiendas caen a una tabla de “pendientes de facturar”.</li>
          <li><strong className="text-white">2. Filtrás y seleccionás:</strong> por fecha o medio de pago, marcás 1, 50 o 250 ventas.</li>
          <li><strong className="text-white">3. Validás y elegís:</strong> confirmás los datos del cliente, el tipo de comprobante, la fecha y la empresa emisora.</li>
          <li><strong className="text-white">4. Emitís todo de una:</strong> el sistema procesa el lote con una barra de progreso en vivo.</li>
          <li><strong className="text-white">5. Revisás el resultado:</strong> ves cuántas salieron bien y cuántas fallaron, con el CAE de cada una y el error exacto de AFIP si lo hubo.</li>
        </UL>

        <Callout>
          La clave: como facturás <strong className="text-white">desde la venta</strong> y no desde cero, los datos
          ya vienen cargados. Vos confirmás, no transcribís.
        </Callout>

        <H2>¿Y si una factura falla?</H2>
        <P>
          En un lote grande puede haber un caso con un dato incompleto. En lugar de frenar todo, el sistema emite
          las que están bien y te marca las que fallaron con el motivo puntual, para que las corrijas y reintentes
          solo esas.
        </P>

        <H2>Qué obtenés al final</H2>
        <UL>
          <li>El CAE real y el número de cada comprobante.</li>
          <li>El PDF con QR fiscal, listo para descargar o enviar por email.</li>
          <li>Todo registrado en el historial, con badges de Aprobada / Rechazada.</li>
        </UL>
      </Article>
    </PageShell>
  )
}
