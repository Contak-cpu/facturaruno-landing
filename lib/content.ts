// ───────────────────────────────────────────────────────────
// Contenido compartido (planes, FAQs). Fuente: resumen-facturacion.md
// Precios de referencia en USDT — los vigentes se confirman en facil.uno.
// ───────────────────────────────────────────────────────────

export type Plan = {
  id: string
  name: string
  price: number // USDT / mes
  invoices: string // comprobantes/mes
  tagline: string
  features: string[]
  highlighted?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'basico',
    name: 'Básico',
    price: 39,
    invoices: '500',
    tagline: 'Para arrancar a facturar tus ventas online.',
    features: [
      '500 comprobantes por mes',
      'Factura A / B / C + Notas de Crédito y Débito',
      'CAE real de AFIP con PDF + QR fiscal',
      'Facturación desde ventas (Tiendanube, Shopify, ML)',
      'Historial y estadísticas',
    ],
  },
  {
    id: 'profesional',
    name: 'Profesional',
    price: 65,
    invoices: '1.000',
    tagline: 'Para vender en volumen sin frenar la operación.',
    highlighted: true,
    features: [
      '1.000 comprobantes por mes',
      'Todo lo del plan Básico',
      'Facturación masiva en lote (1, 50 o 250 ventas)',
      'Automatización con reglas',
      'Multi-empresa y multi-punto de venta',
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    price: 85,
    invoices: '1.750',
    tagline: 'Para contadores y quien factura para varios CUIT.',
    features: [
      '1.750 comprobantes por mes',
      'Todo lo del plan Profesional',
      '+150 créditos de envío de PDF por email',
      'Empresas representadas (multi-CUIT)',
      'Exportación CSV y PDF',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99,
    invoices: '2.500',
    tagline: 'Para el máximo volumen de emisión.',
    features: [
      '2.500 comprobantes por mes',
      'Todo lo del plan Empresarial',
      'Mayor capacidad de emisión mensual',
      'Soporte prioritario',
      'Ideal para operaciones de alto volumen',
    ],
  },
]

export const PAYMENT_NOTE = 'Pago en USDT (BEP20) o transferencia bancaria. Precios de referencia: el valor vigente se confirma al activar tu plan en facil.uno.'

export const PLUS_NOTE = 'FácilUno Plus: 10% de descuento en los planes de facturación y en créditos de envío.'

// Artículos del centro educativo (/educacion)
export const ARTICLES: { slug: string; title: string; excerpt: string }[] = [
  {
    slug: 'que-es-el-cae',
    title: '¿Qué es el CAE?',
    excerpt: 'El Código de Autorización Electrónico que vuelve válida a tu factura ante AFIP. Qué es, para qué sirve y cómo se obtiene.',
  },
  {
    slug: 'tipos-de-comprobante',
    title: 'Factura A, B y C: cuál emitir',
    excerpt: 'Las diferencias entre los tipos de comprobante y cómo saber cuál te corresponde según tu condición y la de tu cliente.',
  },
  {
    slug: 'monotributo-vs-responsable-inscripto',
    title: 'Monotributo vs. Responsable Inscripto',
    excerpt: 'Qué cambia a la hora de facturar según tu condición frente al IVA, y qué comprobantes podés emitir en cada caso.',
  },
]

// FAQ general (home)
export const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Tengo que entrar al portal de AFIP para facturar?',
    a: 'No. FácilUno se conecta a AFIP/ARCA por vos a través de los Web Services oficiales. Emitís el comprobante, obtenés el CAE real y descargás el PDF con QR fiscal sin salir de la app.',
  },
  {
    q: '¿Desde dónde llegan las ventas a facturar?',
    a: 'De tus tiendas conectadas: Tiendanube, Shopify y MercadoLibre. Las ventas caen solas a una tabla de “pendientes de facturar”, así facturás desde la venta y no desde cero.',
  },
  {
    q: '¿Puedo facturar muchas ventas juntas?',
    a: 'Sí. Seleccionás 1, 50 o 250 ventas y emitís todos los comprobantes de una, con una barra de progreso en vivo y el detalle de exitosas y fallidas.',
  },
  {
    q: '¿Sirve si soy Monotributista?',
    a: 'Sí. El sistema detecta tu condición frente al IVA y te habilita los comprobantes que te corresponden: Factura C si sos Monotributista, A y B si sos Responsable Inscripto.',
  },
  {
    q: '¿Puedo facturar para varios CUIT?',
    a: 'Sí. Es multi-empresa y multi-punto de venta: ideal para contadores o para quien factura para distintas razones sociales, cada una con su configuración.',
  },
  {
    q: '¿Este sitio es la aplicación?',
    a: 'No. Este sitio es informativo. La facturación vive dentro del ecosistema facil.uno: desde acá te llevamos directo a empezar.',
  },
]

// FAQ de precios (/precios)
export const PRICING_FAQS: { q: string; a: string }[] = [
  {
    q: '¿Qué pasa si supero los comprobantes de mi plan?',
    a: 'Cada plan tiene un límite mensual de comprobantes. Si tu volumen crece, pasás a un plan superior cuando lo necesites, sin perder tu configuración ni tu historial.',
  },
  {
    q: '¿Cómo se paga?',
    a: 'Podés pagar en USDT (red BEP20) o por transferencia bancaria. Los precios son de referencia en USDT; el valor final vigente se confirma al activar el plan en facil.uno.',
  },
  {
    q: '¿Qué es FácilUno Plus?',
    a: 'Es el beneficio del ecosistema: 10% de descuento en los planes de facturación y en los créditos de envío de comprobantes por email.',
  },
  {
    q: '¿Los precios incluyen el CAE de AFIP?',
    a: 'Sí. Emitir el comprobante y obtener el CAE real de AFIP/ARCA está incluido en todos los planes. No pagás aparte por comprobante autorizado dentro de tu límite mensual.',
  },
]
