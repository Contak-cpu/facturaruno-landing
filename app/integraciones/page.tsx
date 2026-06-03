import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Store,
  Plug,
  RefreshCw,
  FileCheck2,
  User,
  ListChecks,
  Coins,
  CreditCard,
  CalendarDays,
  FileKey,
} from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, SectionHeading, Card } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'
import { INTEGRATION_FAQS } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Integraciones',
  description:
    'Facturar Uno se conecta con Tiendanube, Shopify y MercadoLibre para traer tus ventas, y con AFIP/ARCA a través de los Web Services oficiales para emitir comprobantes con CAE real.',
}

const platforms = [
  {
    name: 'Tiendanube',
    logo: '/logos/tiendanube.png',
    ring: 'ring-sky-400/20',
    body: 'Tus ventas de Tiendanube llegan solas a la tabla de pendientes de facturar. Facturás cada pedido o todos juntos, en lote.',
    detail: 'Ideal para tiendas que ya operan en Tiendanube y quieren emitir sin volver a cargar datos.',
  },
  {
    name: 'Shopify',
    logo: '/logos/shopify.png',
    ring: 'ring-emerald-400/20',
    body: 'Conectás tu tienda Shopify y las órdenes se vuelven comprobantes electrónicos sin cargar nada a mano.',
    detail: 'Pensado para quienes venden con Shopify y necesitan facturar con CAE argentino.',
  },
  {
    name: 'MercadoLibre',
    logo: '/logos/mercadolibre.png',
    ring: 'ring-amber-400/20',
    body: 'Tus ventas de MercadoLibre entran al flujo de facturación con el cliente, los ítems y los montos ya cargados.',
    detail: 'Para vendedores de ML que quieren cumplir con la factura sin frenar la operación.',
  },
]

const synced = [
  { icon: User, title: 'Datos del cliente', body: 'Nombre o razón social y documento, para completar el comprobante.' },
  { icon: ListChecks, title: 'Ítems del pedido', body: 'El detalle de lo vendido pasa a los renglones de la factura.' },
  { icon: Coins, title: 'Importes y totales', body: 'Montos por ítem y total, con el cálculo de neto e IVA.' },
  { icon: CreditCard, title: 'Medio de pago', body: 'Te sirve para filtrar y decidir qué ventas facturar.' },
  { icon: CalendarDays, title: 'Fecha de la venta', body: 'Para emitir con la fecha de hoy, la de la venta o una personalizada.' },
]

const afipReqs = [
  { icon: FileKey, title: 'Certificado digital', body: 'Archivo .p12 / .pfx con contraseña, que identifica tu CUIT ante AFIP.' },
  { icon: Store, title: 'Punto de venta', body: 'Un punto de venta habilitado para facturación electrónica (1–50).' },
  { icon: FileCheck2, title: 'Condición frente al IVA', body: 'Responsable Inscripto o Monotributista: define los comprobantes que emitís.' },
]

export default function IntegracionesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Integraciones"
        title={<>Tus tiendas y AFIP, <span className="text-primary">conectadas</span></>}
        subtitle="Facturar Uno trae tus ventas desde las plataformas donde vendés y las convierte en comprobantes electrónicos ante AFIP/ARCA."
      >
        <CTAButton href={SITE.appUrl}>
          Conectar en {SITE.ecosystem} <ArrowRight className="size-4" />
        </CTAButton>
      </PageHero>

      {/* Plataformas de venta */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Plataformas de venta"
          title={<>Donde <span className="text-primary">vendés</span></>}
          subtitle="Tres canales conectados. Tus ventas llegan solas, sin copiar datos."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {platforms.map((p) => (
            <Card key={p.name} className={`flex flex-col ring-1 ${p.ring}`}>
              <h3 className="sr-only">{p.name}</h3>
              <div className="flex h-20 items-center justify-center rounded-xl bg-white px-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={`Logo de ${p.name}`} className="max-h-12 w-auto object-contain" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/55">{p.body}</p>
              <p className="mt-4 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-white/45">
                {p.detail}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Qué datos sincronizamos */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Sincronización"
            title={<>Qué traemos de <span className="text-primary">cada venta</span></>}
            subtitle="Cada venta llega con los datos necesarios para facturar. Vos confirmás, no transcribís."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {synced.map((s) => (
              <Card key={s.title}>
                <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-3 text-sm font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">{s.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AFIP / ARCA */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary">Organismo fiscal</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.01em] sm:text-3xl">
              Conexión directa a AFIP / ARCA
            </h3>
            <p className="mt-4 text-[17px] leading-relaxed text-white/60">
              La emisión usa los Web Services oficiales de AFIP/ARCA. Autorizás la delegación una vez con un
              wizard guiado y a partir de ahí emitís comprobantes con CAE real, sin entrar al portal.
            </p>
          </div>
          <Card>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/70">
              Web Services que se usan
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ['WSFE', 'Emisión de comprobantes y obtención del CAE'],
                ['WSAA', 'Autenticación segura ante AFIP'],
                ['Padrón', 'Validación de datos del cliente / constancia de inscripción'],
                ['WSCDC', 'Constatación de comprobantes'],
              ].map(([code, desc]) => (
                <li key={code} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 rounded-md bg-primary/15 px-2 py-1 font-mono text-[11px] font-bold text-primary">
                    {code}
                  </span>
                  <span className="text-white/65">{desc}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Requisitos para conectar AFIP */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Antes de empezar"
            title={<>Qué necesitás para <span className="text-primary">conectar AFIP</span></>}
            subtitle="Tres cosas, una sola vez. Después facturás siempre desde la app."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {afipReqs.map((r) => (
              <Card key={r.title}>
                <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{r.body}</p>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-white/45">
            ¿Cómo se hace?{' '}
            <Link href="/educacion/como-conectar-afip-arca" className="font-semibold text-primary hover:underline">
              Mirá la guía paso a paso →
            </Link>
          </p>
        </div>
      </section>

      {/* Flujo */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Cómo se sincroniza"
            title={<>De la venta <span className="text-primary">a la factura</span></>}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Plug, title: 'Conectás la tienda', body: 'Vinculás Tiendanube, Shopify o MercadoLibre una sola vez.' },
              { icon: RefreshCw, title: 'Las ventas se sincronizan', body: 'Cada venta no facturada cae sola a “pendientes de facturar”.' },
              { icon: FileCheck2, title: 'Facturás con CAE real', body: 'Emitís en lote y obtenés CAE, PDF y QR fiscal de AFIP/ARCA.' },
            ].map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="font-mono text-sm font-extrabold text-primary">0{i + 1} /</span>
                <span className="mt-5 inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-white/55">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ integraciones */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Dudas" title={<>Sobre las <span className="text-primary">integraciones</span></>} />
          <div className="mt-10 divide-y divide-white/10">
            {INTEGRATION_FAQS.map((f) => (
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
          Conectá tus ventas con AFIP
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Todo el flujo vive en {SITE.ecosystem}. Desde acá te llevamos directo a conectarlo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CTAButton href={SITE.appUrl}>
            Empezá ahora <ArrowRight className="size-4" />
          </CTAButton>
          <Link
            href="/funciones"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0a0a0a]"
          >
            Ver funciones
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
