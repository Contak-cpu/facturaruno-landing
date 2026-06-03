import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ShoppingBag, Store, Tag, Plug, RefreshCw, FileCheck2 } from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, SectionHeading, Card } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'

export const metadata: Metadata = {
  title: 'Integraciones',
  description:
    'FácilUno se conecta con Tiendanube, Shopify y MercadoLibre para traer tus ventas, y con AFIP/ARCA a través de los Web Services oficiales para emitir comprobantes con CAE real.',
}

const platforms = [
  {
    name: 'Tiendanube',
    icon: Store,
    color: 'text-sky-400',
    ring: 'ring-sky-400/30',
    body: 'Tus ventas de Tiendanube llegan solas a la tabla de pendientes de facturar. Facturás cada pedido o todos juntos, en lote.',
  },
  {
    name: 'Shopify',
    icon: ShoppingBag,
    color: 'text-emerald-400',
    ring: 'ring-emerald-400/30',
    body: 'Conectás tu tienda Shopify y las órdenes se vuelven comprobantes electrónicos sin volver a cargar los datos a mano.',
  },
  {
    name: 'MercadoLibre',
    icon: Tag,
    color: 'text-amber-400',
    ring: 'ring-amber-400/30',
    body: 'Tus ventas de MercadoLibre entran al flujo de facturación con el cliente, los ítems y los montos ya cargados.',
  },
]

const flow = [
  {
    icon: Plug,
    title: 'Conectás la tienda',
    body: 'Vinculás Tiendanube, Shopify o MercadoLibre una sola vez.',
  },
  {
    icon: RefreshCw,
    title: 'Las ventas se sincronizan',
    body: 'Cada venta no facturada cae sola a “pendientes de facturar”.',
  },
  {
    icon: FileCheck2,
    title: 'Facturás con CAE real',
    body: 'Emitís en lote y obtenés CAE, PDF y QR fiscal de AFIP/ARCA.',
  },
]

export default function IntegracionesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Integraciones"
        title={<>Tus tiendas y AFIP, <span className="text-primary">conectadas</span></>}
        subtitle="FácilUno trae tus ventas desde las plataformas donde vendés y las convierte en comprobantes electrónicos ante AFIP/ARCA."
      >
        <CTAButton href={SITE.appUrl}>
          Conectar en facil.uno <ArrowRight className="size-4" />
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
            <Card key={p.name} className={`ring-1 ${p.ring}`}>
              <span className={`grid size-12 place-items-center rounded-xl bg-white/[0.04] ${p.color}`}>
                <p.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{p.body}</p>
            </Card>
          ))}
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

      {/* Flujo */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Cómo se sincroniza"
            title={<>De la venta <span className="text-primary">a la factura</span></>}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {flow.map((s, i) => (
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

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <h2 className="text-balance text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          Conectá tus ventas con AFIP
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Todo el flujo vive en facil.uno. Desde acá te llevamos directo a conectarlo.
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
