import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: 'Factura A, B y C: cuál emitir',
  description:
    'Diferencias entre Factura A, B y C, notas de crédito y débito, y cómo saber cuál te corresponde según tu condición frente al IVA y la de tu cliente.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="Factura A, B y C: cuál emitir"
        intro="La letra de la factura depende de tu condición frente al IVA y la de tu cliente. Acá va la versión sin vueltas."
      >
        <H2>Las tres letras, en simple</H2>
        <UL>
          <li>
            <strong className="text-white">Factura A:</strong> la emite un Responsable Inscripto a otro Responsable
            Inscripto. Discrimina el IVA en el comprobante.
          </li>
          <li>
            <strong className="text-white">Factura B:</strong> la emite un Responsable Inscripto a un Consumidor
            Final, Monotributista o Exento. El IVA va incluido, no discriminado.
          </li>
          <li>
            <strong className="text-white">Factura C:</strong> la emite un Monotributista (o Exento) a cualquier
            cliente. No discrimina IVA porque el monotributo no lo factura por separado.
          </li>
        </UL>

        <Callout>
          Regla rápida: si sos Monotributista, emitís <strong className="text-white">C</strong>. Si sos
          Responsable Inscripto, emitís <strong className="text-white">A</strong> a otro inscripto y{' '}
          <strong className="text-white">B</strong> al resto.
        </Callout>

        <H2>No solo facturas: notas de crédito y débito</H2>
        <P>
          Además de las facturas, el régimen incluye notas de crédito (para anular o descontar) y notas de débito
          (para sumar importes), también en sus versiones A, B y C según el mismo criterio que la factura original.
        </P>
        <UL>
          <li>Nota de Crédito A / B / C — para devoluciones, anulaciones o descuentos.</li>
          <li>Nota de Débito A / B / C — para recargos o ajustes a favor del emisor.</li>
        </UL>

        <H2>¿Y los datos del cliente?</H2>
        <P>
          Para una Factura A necesitás el CUIT del cliente y su condición de inscripto. Para una B a consumidor
          final, podés identificarlo con DNI o, por debajo del tope de monto que fija AFIP, emitir sin identificar
          (Consumidor Final). El tipo de documento puede ser CUIT (80), DNI (96) o Sin identificar (99).
        </P>

        <Callout>
          En Facturar Uno no tenés que memorizar esto: el sistema detecta tu condición frente al IVA y te habilita
          solo los comprobantes que podés emitir, y valida los datos del cliente contra el Padrón de AFIP.
        </Callout>
      </Article>
    </PageShell>
  )
}
