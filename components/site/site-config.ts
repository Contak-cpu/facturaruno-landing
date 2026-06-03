// ───────────────────────────────────────────────────────────
// Configuración central del sitio. Es 100% informativo: todos
// los CTA terminan redirigiendo al ecosistema en facil.uno.
// ───────────────────────────────────────────────────────────

export const SITE = {
  name: 'Facturar Uno',
  product: 'Facturación',
  ecosystem: 'facil.uno',
  domain: 'facturaruno.uno',
  year: 2026,
  // Destino real de TODOS los CTA (signup / app). Última instancia → facil.uno
  appUrl: 'https://facil.uno',
  loginUrl: 'https://facil.uno',
  // Descripción base para metadata/SEO
  description:
    'Facturá electrónicamente ante AFIP/ARCA directo desde tus ventas de Tiendanube, Shopify y MercadoLibre. En lotes, con un solo clic y sin entrar al portal de AFIP.',
} as const

// Navegación principal → rutas dedicadas (no anclas)
export const NAV: { href: string; label: string }[] = [
  { href: '/funciones', label: 'Funciones' },
  { href: '/integraciones', label: 'Integraciones' },
  { href: '/precios', label: 'Precios' },
  { href: '/educacion', label: 'Aprendé' },
]

// Links del footer agrupados
export const FOOTER_GROUPS: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: 'Producto',
    links: [
      { href: '/funciones', label: 'Funciones' },
      { href: '/integraciones', label: 'Integraciones' },
      { href: '/precios', label: 'Precios' },
    ],
  },
  {
    title: 'Aprendé',
    links: [
      { href: '/educacion', label: 'Centro de ayuda' },
      { href: '/educacion/que-es-el-cae', label: '¿Qué es el CAE?' },
      { href: '/educacion/tipos-de-comprobante', label: 'Tipos de comprobante' },
      { href: '/educacion/monotributo-vs-responsable-inscripto', label: 'Monotributo vs. R.I.' },
    ],
  },
  {
    title: 'Empezar',
    links: [
      { href: SITE.appUrl, label: 'Ir a facil.uno', external: true },
      { href: SITE.loginUrl, label: 'Ingresar', external: true },
    ],
  },
]
