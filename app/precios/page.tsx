import type { Metadata } from 'next'
import { ArrowRight, Check, Wallet, Building, Sparkles } from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, SectionHeading, Card } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'
import { PLANS, PRICING_FAQS, PAYMENT_NOTE, PLUS_NOTE } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Precios',
  description:
    'Planes de FácilUno por volumen de comprobantes: Básico, Profesional, Empresarial y Premium. Pago en USDT o transferencia. Precios de referencia; el valor vigente se confirma en facil.uno.',
}

export default function PreciosPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Precios"
        title={<>Planes por <span className="text-primary">volumen</span></>}
        subtitle="Elegí según cuántos comprobantes emitís por mes. Todos incluyen CAE real de AFIP, PDF con QR fiscal y facturación desde tus ventas."
      />

      {/* Planes */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                p.highlighted ? 'border-primary bg-primary/[0.07] ring-1 ring-primary/30' : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                  Más elegido
                </span>
              )}
              <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-white/70">{p.name}</h3>
              <p className="mt-2 min-h-10 text-sm text-white/55">{p.tagline}</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight">US${p.price}</span>
                <span className="pb-1.5 text-sm text-white/50">/mes</span>
              </div>
              <p className="mt-2 text-sm text-white/55">
                <span className="font-bold text-white">{p.invoices}</span> comprobantes / mes
              </p>
              <ul className="my-6 space-y-3 text-sm">
                {p.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-white/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <CTAButton
                href={SITE.appUrl}
                variant={p.highlighted ? 'primary' : 'outline'}
                className="mt-auto"
              >
                Activar en facil.uno
              </CTAButton>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/45">{PAYMENT_NOTE}</p>
      </section>

      {/* Pago + Plus */}
      <section className="border-t border-white/10 px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          <Card>
            <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
              <Wallet className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold">USDT (BEP20)</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/55">
              Pagá tu plan en USDT por la red BEP20, de forma rápida y simple.
            </p>
          </Card>
          <Card>
            <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
              <Building className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold">Transferencia bancaria</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/55">
              ¿Preferís transferencia? También podés abonar tu plan por banco.
            </p>
          </Card>
          <Card className="border-primary/40 bg-primary/[0.06]">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
              <Sparkles className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold">FácilUno Plus</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">{PLUS_NOTE}</p>
          </Card>
        </div>
      </section>

      {/* FAQ precios */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Dudas de precios" title={<>Sobre los <span className="text-primary">planes</span></>} />
          <div className="mt-10 divide-y divide-white/10">
            {PRICING_FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-bold text-white marker:content-none">
                  {f.q}
                  <span className="text-2xl font-light text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <h2 className="text-balance text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          Empezá con el plan que necesités
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Activás tu plan dentro de facil.uno y empezás a facturar tus ventas al instante.
        </p>
        <div className="mt-8 flex justify-center">
          <CTAButton href={SITE.appUrl}>
            Ir a facil.uno <ArrowRight className="size-4" />
          </CTAButton>
        </div>
      </section>
    </PageShell>
  )
}
