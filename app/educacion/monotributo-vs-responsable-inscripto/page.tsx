import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: 'Monotributo vs. Responsable Inscripto',
  description:
    'Qué cambia a la hora de facturar según tu condición frente al IVA: qué comprobantes emite un Monotributista y cuáles un Responsable Inscripto.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="Monotributo vs. Responsable Inscripto"
        intro="Tu condición frente al IVA define qué facturás y cómo. Esta es la diferencia que más impacta al emitir comprobantes."
      >
        <H2>Monotributista</H2>
        <P>
          El Monotributo es un régimen simplificado: pagás una cuota fija mensual que ya incluye los impuestos. Por
          eso, al facturar no discriminás IVA.
        </P>
        <UL>
          <li>Emitís <strong className="text-white">Factura C</strong> (y Notas de Crédito/Débito C).</li>
          <li>No discriminás IVA en el comprobante.</li>
          <li>Tenés categorías según tu nivel de facturación anual.</li>
        </UL>

        <H2>Responsable Inscripto</H2>
        <P>
          El Responsable Inscripto tributa IVA por separado. Según a quién le vendas, cambia la letra del
          comprobante.
        </P>
        <UL>
          <li>
            Emitís <strong className="text-white">Factura A</strong> a otros Responsables Inscriptos (con IVA
            discriminado).
          </li>
          <li>
            Emitís <strong className="text-white">Factura B</strong> a Consumidores Finales, Monotributistas o
            Exentos (IVA incluido).
          </li>
          <li>Trabajás con alícuotas de IVA (por ejemplo 10,5%, 21%, 27%).</li>
        </UL>

        <Callout>
          En Facturar Uno elegís tu condición una vez, en la configuración. A partir de ahí el sistema te muestra solo
          los comprobantes que te corresponden y calcula el neto gravado y el IVA por renglón de forma automática.
        </Callout>

        <H2>¿Cuál me conviene?</H2>
        <P>
          Eso depende de tu nivel de facturación, tus gastos y tus clientes —y es una decisión que conviene
          conversar con tu contador—. Lo importante para facturar es tener clara tu condición: con eso, la emisión
          electrónica se vuelve un trámite de segundos.
        </P>
      </Article>
    </PageShell>
  )
}
