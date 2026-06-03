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

export const PLUS_NOTE = 'Facturar Uno Plus: 10% de descuento en los planes de facturación y en créditos de envío.'

// Artículos del centro educativo (/educacion)
export type ArticleCategory = 'Conceptos' | 'Cómo hacerlo'
export type Article = { slug: string; title: string; excerpt: string; category: ArticleCategory; minutes: number }

export const ARTICLES: Article[] = [
  {
    slug: 'que-es-el-cae',
    title: '¿Qué es el CAE?',
    excerpt: 'El Código de Autorización Electrónico que vuelve válida a tu factura ante AFIP. Qué es, para qué sirve y cómo se obtiene.',
    category: 'Conceptos',
    minutes: 3,
  },
  {
    slug: 'tipos-de-comprobante',
    title: 'Factura A, B y C: cuál emitir',
    excerpt: 'Las diferencias entre los tipos de comprobante y cómo saber cuál te corresponde según tu condición y la de tu cliente.',
    category: 'Conceptos',
    minutes: 4,
  },
  {
    slug: 'monotributo-vs-responsable-inscripto',
    title: 'Monotributo vs. Responsable Inscripto',
    excerpt: 'Qué cambia a la hora de facturar según tu condición frente al IVA, y qué comprobantes podés emitir en cada caso.',
    category: 'Conceptos',
    minutes: 4,
  },
  {
    slug: 'convenio-multilateral',
    title: 'Convenio Multilateral, en simple',
    excerpt: 'Qué es el régimen para quienes operan en varias provincias y cómo se ordena el desglose por jurisdicción.',
    category: 'Conceptos',
    minutes: 3,
  },
  {
    slug: 'facturacion-masiva',
    title: 'Cómo facturar muchas ventas de una',
    excerpt: 'El paso a paso para emitir comprobantes en lote desde tus ventas, sin cargar cada uno a mano.',
    category: 'Cómo hacerlo',
    minutes: 4,
  },
  {
    slug: 'como-conectar-afip-arca',
    title: 'Cómo conectar AFIP/ARCA paso a paso',
    excerpt: 'Qué necesitás (certificado, punto de venta) y cómo delegar los Web Services de ARCA para empezar a facturar.',
    category: 'Cómo hacerlo',
    minutes: 5,
  },
]

// Lo que incluyen TODOS los planes (/precios)
export const INCLUDED_ALL: string[] = [
  'CAE real de AFIP en cada comprobante',
  'PDF con QR fiscal listo para enviar',
  'Facturación desde tus ventas (Tiendanube, Shopify, ML)',
  'Factura A / B / C + Notas de Crédito y Débito',
  'Facturación manual (sin venta asociada)',
  'Historial con filtros y estadísticas',
  'Multi-punto de venta',
  'Validación de clientes contra el Padrón de AFIP',
  'Exportación a CSV y PDF',
  'Reenvío de comprobantes por email',
]

// Matriz comparativa por plan (orden: Básico, Profesional, Empresarial, Premium)
export type CompareRow = { feature: string; values: (string | boolean)[] }
export const COMPARISON: CompareRow[] = [
  { feature: 'Comprobantes por mes', values: ['500', '1.000', '1.750', '2.500'] },
  { feature: 'Facturación desde ventas', values: [true, true, true, true] },
  { feature: 'Facturación masiva en lote', values: [true, true, true, true] },
  { feature: 'Automatización con reglas', values: [false, true, true, true] },
  { feature: 'Multi-empresa (multi-CUIT)', values: [false, true, true, true] },
  { feature: 'Créditos de envío por email', values: ['—', '—', '+150', '+150'] },
  { feature: 'Soporte prioritario', values: [false, false, false, true] },
]

// Perfiles para "cómo elegir tu plan" (/precios)
export const PROFILES: { title: string; body: string; plan: string }[] = [
  {
    title: 'Recién arrancás a vender online',
    body: 'Pocas ventas por mes y querés dejar de entrar a AFIP a mano.',
    plan: 'Básico',
  },
  {
    title: 'Tu negocio está creciendo',
    body: 'Vendés en volumen y querés automatizar y facturar para varias empresas.',
    plan: 'Profesional',
  },
  {
    title: 'Sos contador o gestionás varios CUIT',
    body: 'Facturás para distintas razones sociales y enviás muchos PDF.',
    plan: 'Empresarial',
  },
  {
    title: 'Operás a alto volumen',
    body: 'Emitís miles de comprobantes por mes y necesitás soporte prioritario.',
    plan: 'Premium',
  },
]

// FAQ de integraciones (/integraciones)
export const INTEGRATION_FAQS: { q: string; a: string }[] = [
  {
    q: '¿Necesito instalar un plugin en mi tienda?',
    a: 'No tenés que programar nada. La conexión se hace autorizando la integración una sola vez; a partir de ahí las ventas se sincronizan solas hacia tus pendientes de facturar.',
  },
  {
    q: '¿Puedo conectar varias tiendas a la vez?',
    a: 'Sí. Podés tener Tiendanube, Shopify y MercadoLibre conectadas en paralelo y facturar las ventas de todas desde un mismo lugar.',
  },
  {
    q: '¿Qué pasa con las ventas que ya tenía?',
    a: 'El flujo trabaja sobre tus ventas no facturadas: las que están pendientes aparecen para que las emitas cuando quieras, filtrando por fecha o medio de pago.',
  },
  {
    q: '¿Qué necesito del lado de AFIP/ARCA?',
    a: 'Tu CUIT, tu certificado digital (.p12/.pfx) con su contraseña y un punto de venta. El wizard te guía para delegar los Web Services y dejar todo listo para emitir.',
  },
]

// FAQ general (home)
export const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Tengo que entrar al portal de AFIP para facturar?',
    a: 'No. Facturar Uno se conecta a AFIP/ARCA por vos a través de los Web Services oficiales. Emitís el comprobante, obtenés el CAE real y descargás el PDF con QR fiscal sin salir de la app.',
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
    q: '¿Qué es Facturar Uno Plus?',
    a: 'Es el beneficio del ecosistema: 10% de descuento en los planes de facturación y en los créditos de envío de comprobantes por email.',
  },
  {
    q: '¿Los precios incluyen el CAE de AFIP?',
    a: 'Sí. Emitir el comprobante y obtener el CAE real de AFIP/ARCA está incluido en todos los planes. No pagás aparte por comprobante autorizado dentro de tu límite mensual.',
  },
]
