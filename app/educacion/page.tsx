import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, SectionHeading } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'
import { ARTICLES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Aprendé sobre facturación electrónica',
  description:
    'Guías claras sobre facturación electrónica AFIP/ARCA: qué es el CAE, tipos de comprobante (A, B, C), monotributo vs. responsable inscripto y más.',
}

const conceptos: { q: string; a: string }[] = [
  {
    q: '¿Qué es la facturación electrónica?',
    a: 'Es el régimen por el que los comprobantes (facturas, notas de crédito y débito) se emiten de forma digital y son autorizados por AFIP/ARCA en el momento, con un CAE. Reemplaza a la factura en papel y es obligatoria para la mayoría de los contribuyentes.',
  },
  {
    q: '¿Qué es un punto de venta?',
    a: 'Es el número que identifica desde dónde emitís los comprobantes (por ejemplo, una sucursal o un canal). Cada punto de venta lleva su propia numeración correlativa. En FácilUno configurás uno o varios, del 1 al 50.',
  },
  {
    q: '¿Qué es la condición frente al IVA?',
    a: 'Define cómo tributás: Responsable Inscripto, Monotributista, Exento, etc. Determina qué comprobantes podés emitir (A/B si sos R.I., C si sos Monotributista) y cómo se discrimina el IVA.',
  },
  {
    q: '¿Qué es delegar los Web Services en ARCA?',
    a: 'Es autorizar a la aplicación a operar ante AFIP/ARCA en tu nombre para emitir comprobantes. Se hace una sola vez, con tu certificado digital, mediante un wizard guiado dentro de FácilUno.',
  },
  {
    q: '¿Qué es el Convenio Multilateral?',
    a: 'Es el régimen para quienes desarrollan actividad en más de una jurisdicción provincial. FácilUno te ofrece un desglose por jurisdicción para ayudarte a ordenar esa información.',
  },
]

export default function EducacionPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Aprendé"
        title={<>Facturación electrónica, <span className="text-primary">en claro</span></>}
        subtitle="Guías simples para entender cómo funciona la facturación ante AFIP/ARCA. Sin vueltas y sin tecnicismos innecesarios."
      />

      {/* Artículos */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <SectionHeading eyebrow="Guías" title={<>Empezá por <span className="text-primary">acá</span></>} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ARTICLES.map((a) => (
            <Link
              key={a.slug}
              href={`/educacion/${a.slug}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/40 hover:bg-primary/[0.04]"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <BookOpen className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug">{a.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{a.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-primary">
                Leer guía <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Conceptos rápidos */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Glosario" title={<>Conceptos <span className="text-primary">rápidos</span></>} />
          <div className="mt-10 divide-y divide-white/10">
            {conceptos.map((c) => (
              <details key={c.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-bold text-white marker:content-none">
                  {c.q}
                  <span className="text-2xl font-light text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{c.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <h2 className="text-balance text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          De la teoría a facturar de verdad
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Cuando quieras pasar a la práctica, todo el flujo te espera en facil.uno.
        </p>
        <div className="mt-8 flex justify-center">
          <CTAButton href={SITE.appUrl}>
            Empezá ahora <ArrowRight className="size-4" />
          </CTAButton>
        </div>
      </section>
    </PageShell>
  )
}
