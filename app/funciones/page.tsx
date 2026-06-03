import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Layers,
  Zap,
  Bot,
  PenLine,
  Building2,
  History,
  BarChart3,
  ShoppingCart,
  Map,
  ShieldCheck,
} from 'lucide-react'
import { PageShell, PageHero } from '@/components/site/page-shell'
import { CTAButton, FeatureCard, SectionHeading, Card, CheckList, Chip } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'

export const metadata: Metadata = {
  title: 'Funciones',
  description:
    'Todo lo que hace Facturar Uno: facturación masiva desde ventas, comprobantes A/B/C, notas de crédito y débito, automatización, multi-empresa, historial, estadísticas y más.',
}

const comprobantes = [
  { code: '01 · 06 · 11', label: 'Factura A / B / C' },
  { code: '04 · 09 · 15', label: 'Nota de Crédito A / B / C' },
  { code: '03 · 08 · 13', label: 'Nota de Débito A / B / C' },
]

const facturarCards = [
  {
    icon: Layers,
    title: 'Desde tus ventas (lo más usado)',
    body: 'Las ventas no facturadas de Tiendanube, Shopify y MercadoLibre llegan solas a una tabla. Filtrás por fecha y medio de pago, seleccionás y facturás.',
  },
  {
    icon: PenLine,
    title: 'Manual',
    body: 'Emití una factura sin venta asociada —servicios, ajustes— cargando el cliente y los ítems a mano.',
  },
  {
    icon: Bot,
    title: 'Automática',
    body: 'Reglas con condiciones (monto, cliente, medio de pago) y acciones (facturar, notificar, enviar PDF) que corren solas al concretarse la venta.',
  },
]

const gestionCards = [
  {
    icon: History,
    title: 'Historial',
    body: 'Tabla con filtros por tipo, estado y orden. Badges Aprobada / Rechazada, ver detalle, descargar PDF, reenviar por email y exportar a CSV.',
  },
  {
    icon: BarChart3,
    title: 'Estadísticas',
    body: 'Total facturado, cantidad de comprobantes, aprobadas y rechazadas, gráficos y exportación a PDF o CSV.',
  },
  {
    icon: ShoppingCart,
    title: 'Compras',
    body: 'Registro manual de las facturas de tus proveedores para tener todo en un mismo lugar.',
  },
  {
    icon: Map,
    title: 'Convenio Multilateral',
    body: 'Desglose por jurisdicción para quienes operan en varias provincias.',
  },
]

const seguridadItems = [
  'PDF del comprobante guardado encriptado',
  'Prevención de duplicados con lock y restricción única por punto de venta, número, tipo y usuario',
  'Validación de los datos del cliente contra el Padrón de AFIP',
  'Cada usuario aislado (multi-tenant) con sus propios certificados',
]

export default function FuncionesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Funciones"
        title={<>Todo para facturar <span className="text-primary">tus ventas</span></>}
        subtitle="Facturar Uno conecta tus tiendas con AFIP/ARCA y emite comprobantes electrónicos reales: en lote, automáticos o manuales. Esto es lo que incluye."
      >
        <CTAButton href={SITE.appUrl}>
          Empezá en facil.uno <ArrowRight className="size-4" />
        </CTAButton>
        <Link
          href="/precios"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0a0a0a]"
        >
          Ver precios
        </Link>
      </PageHero>

      {/* Comprobantes soportados */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Comprobantes"
          title={<>Todos los comprobantes <span className="text-primary">fiscales</span></>}
          subtitle="El sistema restringe automáticamente los tipos disponibles según tu condición frente al IVA."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {comprobantes.map((c) => (
            <Card key={c.label} className="text-center">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{c.code}</p>
              <p className="mt-3 text-lg font-bold">{c.label}</p>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Card>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/70">Condición frente al IVA</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              Responsable Inscripto emite A y B; Monotributista emite C. El sistema te habilita solo lo que
              corresponde a tu condición.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/70">Datos del cliente</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              CUIT (80), DNI (96) o Sin identificar (99); razón social, condición IVA y domicilio. Opción “Sin DNI”
              para Consumidor Final bajo el tope que permite AFIP.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/70">IVA y moneda</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              Alícuotas 0% / 10,5% / 21% / 27%, con cálculo automático de neto gravado e IVA por renglón.
              Moneda: ARS.
            </p>
          </Card>
        </div>
      </section>

      {/* Cómo se factura */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Emisión"
            title={<>Tres formas de <span className="text-primary">facturar</span></>}
            subtitle="Elegí la que se ajusta a tu operación. Todas obtienen CAE real, PDF y QR fiscal."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {facturarCards.map((c) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title}>
                {c.body}
              </FeatureCard>
            ))}
          </div>
          <div className="mt-6">
            <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                <Zap className="size-5" />
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-bold">Facturación masiva con resultado en vivo</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                  Seleccionás 1, 50 o 250 ventas y emitís todos los comprobantes con una barra de progreso. Al
                  final ves el resumen de exitosas y fallidas, con el error exacto de AFIP si lo hubo.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Chip>CAE + N° de comprobante</Chip>
                <Chip>Descarga de PDF</Chip>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Multi-empresa + onboarding */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-2">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary">Multi-empresa</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.01em] sm:text-3xl">
              Para contadores y quien factura para varios CUIT
            </h3>
            <p className="mt-4 text-[17px] leading-relaxed text-white/60">
              Configurás varias empresas representadas, cada una con su CUIT, razón social, punto de venta y
              condición frente al IVA. Multi-empresa y multi-punto de venta de fábrica.
            </p>
            <CheckList
              className="mt-6"
              items={[
                'Empresas representadas (multi-CUIT)',
                'Punto de venta 1–50 por empresa',
                'Ambiente de homologación o producción',
                'Cada usuario aislado con sus propios certificados',
              ]}
            />
          </div>
          <Card>
            <div className="mb-2 flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <Building2 className="size-4" />
              </span>
              <h3 className="text-base font-bold">Onboarding fiscal guiado</h3>
            </div>
            <p className="text-sm text-white/55">
              Un wizard paso a paso te lleva por toda la delegación a ARCA:
            </p>
            <ol className="mt-4 space-y-3">
              {[
                'Cargás CUIT + Razón Social',
                'Subís el certificado digital (.p12/.pfx) y su contraseña',
                'Elegís punto de venta y ambiente',
                'Autorizás los Web Services (WSFE, Padrón, WSCDC) en ARCA',
                'Confirmás la aceptación de la delegación',
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-[#0a0a0a]">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </section>

      {/* Gestión post-emisión */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Después de emitir"
            title={<>Gestión <span className="text-primary">post-emisión</span></>}
            subtitle="Lo que pasa después de facturar también está cubierto."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gestionCards.map((c) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title}>
                {c.body}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      {/* Seguridad */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary">Seguridad y robustez</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.01em] sm:text-3xl">
              Comprobantes confiables, sin duplicados
            </h3>
            <p className="mt-4 text-[17px] leading-relaxed text-white/60">
              La emisión está protegida de punta a punta para que cada comprobante sea único y los datos del
              cliente sean correctos.
            </p>
          </div>
          <Card>
            <CheckList items={seguridadItems} />
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <ShieldCheck className="mx-auto size-10 text-primary" />
        <h2 className="mt-5 text-balance text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          Probá todo esto en facil.uno
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Conectá tus tiendas, delegá AFIP/ARCA y empezá a facturar tus ventas en lote.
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
