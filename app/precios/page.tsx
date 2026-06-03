import type { Metadata } from 'next'
import { ArrowRight, Check, Minus, Wallet, Building, Sparkles, PackageCheck } from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, SectionHeading, Card } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'
import { PLANS, PRICING_FAQS, PAYMENT_NOTE, PLUS_NOTE, INCLUDED_ALL, COMPARISON, PROFILES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Precios',
  description:
    'Planes de Facturar Uno por volumen de comprobantes: Básico, Profesional, Empresarial y Premium. Comparativa detallada, qué incluye cada plan, medios de pago y FAQ.',
}

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="mx-auto size-4 text-primary" strokeWidth={2.5} />
  if (value === false) return <Minus className="mx-auto size-4 text-white/25" />
  return <span className="font-semibold text-white/85">{value}</span>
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
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0a0a0a]">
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
              <CTAButton href={SITE.appUrl} variant={p.highlighted ? 'primary' : 'outline'} className="mt-auto">
                Activar en {SITE.ecosystem}
              </CTAButton>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/45">{PAYMENT_NOTE}</p>
      </section>

      {/* Incluido en todos los planes */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Sin letra chica"
            title={<>Incluido en <span className="text-primary">todos los planes</span></>}
            subtitle="No importa el plan que elijas: estas funciones vienen siempre."
          />
          <div className="mt-10 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {INCLUDED_ALL.map((f) => (
              <div key={f} className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="text-sm text-white/80">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparativa detallada */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Comparativa"
            title={<>Plan a plan, <span className="text-primary">en detalle</span></>}
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="w-[34%] px-3 py-4 text-left text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/40">
                    Función
                  </th>
                  {PLANS.map((p) => (
                    <th
                      key={p.id}
                      className={`px-3 py-4 text-center text-[11px] font-extrabold uppercase tracking-[0.12em] ${
                        p.highlighted ? 'text-primary' : 'text-white/70'
                      }`}
                    >
                      {p.name}
                      <span className="mt-1 block text-[10px] font-semibold normal-case tracking-normal text-white/40">
                        US${p.price}/mes
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-t border-white/10">
                    <td className="px-3 py-3.5 text-left text-white/75">{row.feature}</td>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`px-3 py-3.5 text-center ${PLANS[i]?.highlighted ? 'bg-primary/[0.05]' : ''}`}
                      >
                        <Cell value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cómo elegir tu plan */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="¿Cuál me conviene?"
            title={<>Encontrá tu <span className="text-primary">plan ideal</span></>}
            subtitle="Una guía rápida según en qué etapa estás."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILES.map((p) => (
              <Card key={p.title} className="flex flex-col">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <PackageCheck className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{p.body}</p>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.12em] text-primary">
                  Plan {p.plan}
                </p>
              </Card>
            ))}
          </div>
        </div>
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
            <h3 className="mt-4 text-lg font-bold">Facturar Uno Plus</h3>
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
          Activás tu plan dentro de {SITE.ecosystem} y empezás a facturar tus ventas al instante.
        </p>
        <div className="mt-8 flex justify-center">
          <CTAButton href={SITE.appUrl}>
            Ir a {SITE.ecosystem} <ArrowRight className="size-4" />
          </CTAButton>
        </div>
      </section>
    </PageShell>
  )
}
