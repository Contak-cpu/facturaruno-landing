import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { Article, H2, P, UL, Callout } from '@/components/site/article'

export const metadata: Metadata = {
  title: 'Convenio Multilateral, en simple',
  description:
    'Qué es el Convenio Multilateral, a quién aplica y cómo se ordena el desglose por jurisdicción cuando operás en varias provincias.',
}

export default function Page() {
  return (
    <PageShell>
      <Article
        eyebrow="Guía"
        title="Convenio Multilateral, en simple"
        intro="Si vendés en más de una provincia, en algún momento aparece el Convenio Multilateral. Te contamos qué es y por qué importa al facturar."
      >
        <H2>¿Qué es?</H2>
        <P>
          El Convenio Multilateral es el acuerdo entre las provincias y CABA para repartir el Impuesto sobre los
          Ingresos Brutos cuando una misma actividad se desarrolla en más de una jurisdicción. En lugar de tributar
          todo en un solo lugar, se distribuye la base imponible entre las jurisdicciones donde operás.
        </P>

        <H2>¿A quién le aplica?</H2>
        <UL>
          <li>A quienes realizan actividad económica en dos o más jurisdicciones.</li>
          <li>Por ejemplo: vendés online y despachás a clientes de distintas provincias.</li>
          <li>No es lo mismo que el régimen de Ingresos Brutos local (una sola provincia).</li>
        </UL>

        <Callout>
          El Convenio Multilateral es un tema de liquidación de Ingresos Brutos, distinto de la emisión del
          comprobante en sí. Conviene definirlo con tu contador según dónde tengas actividad.
        </Callout>

        <H2>¿Cómo ayuda Facturar Uno?</H2>
        <P>
          La app incluye una sección de Convenio Multilateral con el desglose por jurisdicción, para que tengas
          ordenada la información de tu actividad en cada provincia y te resulte más simple armar tu liquidación o
          pasársela a tu contador.
        </P>

        <H2>En resumen</H2>
        <UL>
          <li>Es el reparto de Ingresos Brutos entre jurisdicciones.</li>
          <li>Aplica si operás en varias provincias.</li>
          <li>Facturar Uno te da el desglose por jurisdicción como apoyo, no reemplaza el asesoramiento contable.</li>
        </UL>
      </Article>
    </PageShell>
  )
}
