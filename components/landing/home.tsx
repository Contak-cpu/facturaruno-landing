import Link from 'next/link'
import {
  ArrowRight,
  Check,
  X,
  Store,
  Layers,
  ShieldCheck,
  Zap,
  Bot,
  History,
  FileCheck2,
  Building2,
  Mail,
} from 'lucide-react'
import { InvoiceMockup } from '@/components/landing/invoice-mockup'
import {
  CTAButton,
  Chip,
  FeatureRow,
  MiniCard,
  NumberedLabel,
  PILL,
  Reassure,
  SectionHeading,
  Stat,
} from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'
import { FAQS, PLANS } from '@/lib/content'

const steps = [
  {
    n: '01',
    icon: Store,
    title: 'Conectá tu tienda y AFIP',
    desc: 'Vinculás Tiendanube, Shopify o MercadoLibre y delegás los Web Services de ARCA con un wizard paso a paso.',
  },
  {
    n: '02',
    icon: Layers,
    title: 'Revisá tus pendientes',
    desc: 'Las ventas caen solas a una tabla de “pendientes de facturar”. Filtrás por fecha y medio de pago.',
  },
  {
    n: '03',
    icon: Zap,
    title: 'Facturá en lote',
    desc: 'Seleccionás las ventas, elegís el tipo de comprobante y emitís todo de una. CAE, PDF y QR listos.',
  },
]

const heroChips = [
  'Factura A / B / C',
  'Notas de Crédito y Débito',
  'CAE real de AFIP',
  'PDF + QR fiscal',
]

const compareBad = [
  'Cargás cada comprobante a mano en el portal de AFIP',
  'Copiás los datos de cada venta, uno por uno',
  'Sin conexión con tus ventas de Tiendanube, Shopify o ML',
  'La numeración y el PDF los resolvés vos',
]
const compareGood = [
  'Las ventas llegan solas a “pendientes de facturar”',
  'Facturás 1, 50 o 250 ventas en lote, en un clic',
  'CAE real, PDF con QR y envío por email automáticos',
  'Multi-empresa, automatización e historial incluidos',
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-[20%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[13px] text-white/70">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Conectado a <b className="font-semibold text-white">AFIP / ARCA</b>
              <span className="text-white/30">·</span> Tiendanube · Shopify · ML
            </div>

            <h1 className="text-balance text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Facturá desde
              <br />
              <span className="text-primary">tus ventas.</span>
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-lg text-white/60">
              Emití comprobantes electrónicos ante AFIP/ARCA directo desde tus ventas de Tiendanube, Shopify
              y MercadoLibre. En lotes, con un clic y{' '}
              <span className="font-semibold text-white">sin entrar al portal de AFIP</span>.
            </p>

            <div className="mt-7 flex max-w-xl flex-wrap gap-2">
              {heroChips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CTAButton href={SITE.appUrl}>
                Empezá en facil.uno <ArrowRight className="size-4" />
              </CTAButton>
              <Link href="/funciones" className={`${PILL} border border-white/20 text-white hover:bg-white hover:text-[#0a0a0a]`}>
                Ver funciones
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/50">
              <Reassure>Sin entrar a AFIP</Reassure>
              <Reassure>CAE real al instante</Reassure>
              <Reassure>Multi-empresa</Reassure>
            </div>
          </div>

          <div className="relative">
            <span className="absolute -top-3 left-6 z-10 rounded-md bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0a0a0a] shadow-lg shadow-primary/40">
              Así facturás tus ventas
            </span>
            <InvoiceMockup />
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="border-y border-white/10 px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 py-12 md:grid-cols-4">
          <Stat value={<><em className="not-italic text-primary">1</em> clic</>} label="para facturar 1, 50 o 250 ventas en lote" />
          <Stat value={<em className="not-italic text-primary">3</em>} label="plataformas: Tiendanube, Shopify y MercadoLibre" />
          <Stat value={<span className="text-primary">CAE</span>} label="real de AFIP con PDF + QR fiscal en cada factura" />
          <Stat value={<em className="not-italic text-primary">0</em>} label="veces que entrás al portal de AFIP" />
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          n="01"
          eyebrow="Cómo funciona"
          title={<>De la venta a la factura <span className="text-primary">en 3 pasos</span></>}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <span className="font-mono text-sm font-extrabold text-primary">{s.n} /</span>
              <span className="mt-5 inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-white/55">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature: Facturación masiva */}
      <FeatureRow
        id="masiva"
        tag="Facturación masiva"
        title="El mismo trabajo de 250 facturas, en un clic."
        text="Seleccionás las ventas, validás los datos del cliente, elegís el tipo de comprobante y emitís todo de una, con una barra de progreso en vivo y el detalle de exitosas y fallidas."
        chips={['Selección por lote', 'Progreso en vivo', 'Error exacto de AFIP si falla']}
        mini={
          <MiniCard>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold">Emitiendo lote</p>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                248 / 250
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-neutral-200">
              <div className="h-full w-[99%] rounded-full bg-emerald-500" />
            </div>
            <div className="mt-3 space-y-2">
              {[
                { name: 'Factura A 0003-00012843', ok: true },
                { name: 'Factura B 0003-00012844', ok: true },
                { name: 'Factura A 0003-00012845', ok: true },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between rounded-lg border border-neutral-200 px-2.5 py-2">
                  <span className="text-[12px] font-semibold">{row.name}</span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                    <Check className="size-3.5" strokeWidth={3} /> CAE
                  </span>
                </div>
              ))}
            </div>
          </MiniCard>
        }
      />

      {/* Feature: Automatización */}
      <FeatureRow
        reverse
        id="automatizacion"
        tag="Automatización"
        title="Reglas que facturan solas al concretarse la venta."
        text="Definís condiciones —monto, cliente, medio de pago— y acciones —facturar, notificar, enviar el PDF por email—. La operación corre sola y vos mirás el resultado."
        chips={['Condiciones por monto / pago', 'Facturar + notificar', 'Envío de PDF por email']}
        mini={
          <MiniCard>
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                <Bot className="size-4" />
              </span>
              <p className="text-sm font-bold">Regla activa</p>
              <span className="ml-auto rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                Encendida
              </span>
            </div>
            <div className="space-y-2 text-[12px]">
              <div className="rounded-lg bg-neutral-100 px-3 py-2">
                <span className="font-bold text-neutral-500">SI</span> la venta está pagada y el monto &gt; $0
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2">
                <FileCheck2 className="size-4 text-emerald-600" />
                <span><span className="font-bold text-emerald-700">ENTONCES</span> emitir factura</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2">
                <Mail className="size-4 text-emerald-600" />
                <span><span className="font-bold text-emerald-700">Y</span> enviar el PDF al cliente</span>
              </div>
            </div>
          </MiniCard>
        }
      />

      {/* Feature: Gestión post-emisión */}
      <FeatureRow
        id="gestion"
        tag="Gestión post-emisión"
        title="Todo lo emitido, ordenado y a mano."
        text="Historial con filtros, badges de Aprobada/Rechazada, ver detalle, descargar el PDF, reenviar por email y exportar a CSV. Más estadísticas, compras y convenio multilateral."
        chips={['Historial y estadísticas', 'Reenvío y export CSV', 'Prevención de duplicados']}
        mini={
          <MiniCard>
            <p className="mb-3 text-sm font-bold">Historial de comprobantes</p>
            <div className="overflow-hidden rounded-xl border border-neutral-200">
              {[
                { c: 'Comercial Andina', t: 'Factura A', state: 'Aprobada', ok: true },
                { c: 'M. González', t: 'Factura B', state: 'Aprobada', ok: true },
                { c: 'Tienda Norte', t: 'Nota de Crédito B', state: 'Rechazada', ok: false },
              ].map((row, i) => (
                <div key={row.c} className={`flex items-center justify-between px-3 py-2.5 ${i > 0 ? 'border-t border-neutral-100' : ''}`}>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold">{row.c}</p>
                    <p className="text-[10px] text-neutral-400">{row.t}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${row.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </MiniCard>
        }
      />

      {/* Comparativa */}
      <section className="border-t border-white/10 px-5 py-24 sm:px-8">
        <SectionHeading
          n="02"
          eyebrow="Por qué Facturar Uno"
          title={<>Lo que el portal de AFIP <span className="text-primary">te complica.</span></>}
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white/55">
              <X className="size-5" /> A mano, en el portal de AFIP
            </h3>
            <ul className="space-y-3.5">
              {compareBad.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-white/55">
                  <X className="mt-0.5 size-4 shrink-0 text-white/30" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-primary bg-primary/[0.05] p-7">
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-primary">
              <Check className="size-5" /> Con Facturar Uno
            </h3>
            <ul className="space-y-3.5">
              {compareGood.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Precios (resumen) */}
      <section id="precios" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          n="03"
          eyebrow="Precios"
          title={<>Un plan por <span className="text-primary">volumen de facturas</span></>}
          subtitle="Elegí según cuántos comprobantes emitís por mes. Todos incluyen CAE real de AFIP."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight">US${p.price}</span>
                <span className="pb-1.5 text-sm text-white/50">/mes</span>
              </div>
              <p className="mt-2 text-sm text-white/55">
                <span className="font-bold text-white">{p.invoices}</span> comprobantes / mes
              </p>
              <Link
                href="/precios"
                className={`mt-5 ${PILL} justify-center ${
                  p.highlighted ? 'bg-primary text-[#0a0a0a] hover:bg-primary/90' : 'border border-white/20 text-white hover:bg-white hover:text-[#0a0a0a]'
                }`}
              >
                Ver plan
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-white/45">
          Precios de referencia en USDT.{' '}
          <Link href="/precios" className="font-semibold text-primary hover:underline">
            Ver todos los detalles de precios →
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/10 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading n="04" eyebrow="Dudas" title={<>Preguntas <span className="text-primary">frecuentes</span></>} />
          <div className="mt-10 divide-y divide-white/10">
            {FAQS.map((f) => (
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

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-20 text-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-primary/10 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] font-semibold text-white/60">
              <ShieldCheck className="size-4 text-primary" /> Parte del ecosistema facil.uno
            </span>
            <h2 className="text-balance text-4xl font-extrabold uppercase leading-[1] tracking-[-0.02em] sm:text-6xl">
              Dejá de entrar a AFIP <span className="text-primary">a mano.</span>
            </h2>
            <p className="text-pretty text-lg text-white/60">
              Conectá tus tiendas y empezá a facturar tus ventas en lote desde facil.uno.
            </p>
            <div className="flex justify-center">
              <CTAButton href={SITE.appUrl}>
                Empezá ahora <ArrowRight className="size-4" />
              </CTAButton>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[13px] text-white/50">
              <Reassure>Multi-empresa</Reassure>
              <Reassure>CAE real de AFIP</Reassure>
              <Reassure>PDF + QR fiscal</Reassure>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
