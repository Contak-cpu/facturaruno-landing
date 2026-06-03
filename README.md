# Facturar Uno — Landing

Landing **100% informativa** de la facturación electrónica AFIP/ARCA de **Facturar Uno** (módulo de facturación del ecosistema facil.uno). No tiene base de datos ni emite comprobantes: presenta la información y redirige a **[facil.uno](https://facil.uno)**.

Marca: hexágono oficial en variante **amarilla/dorada** (cada producto del ecosistema usa su color: FácilUno azul, FacilBundles rosa, Fulfillment naranja, Facturar amarillo).

Construida con el formato de landing de **FacilBundles v2** y el resumen interno de facturación (docs internos, no incluidos en este repo).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`) + `tw-animate-css`
- **lucide-react** (íconos) · `clsx` + `tailwind-merge` (helper `cn`)
- `@vercel/analytics`

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
```

## Estructura

```
app/
  layout.tsx                 ← fuentes (Inter + Manrope), metadata, analytics
  globals.css                ← tokens de color (acá cambiás el color de marca)
  page.tsx                   ← home (renderiza <Home/>)
  funciones/                 ← detalle de funcionalidades
  integraciones/             ← Tiendanube, Shopify, ML + AFIP/ARCA
  precios/                   ← planes por volumen
  educacion/                 ← centro educativo (hub) + artículos
    que-es-el-cae/
    tipos-de-comprobante/
    monotributo-vs-responsable-inscripto/
  sitemap.ts · robots.ts · not-found.tsx
components/
  site/                      ← chrome, primitivas y config del sitio
    site-config.ts           ← marca, CTAs (appUrl), navegación y footer
    site-chrome.tsx          ← header (con menú móvil)
    site-footer.tsx · page-shell.tsx · logo.tsx · primitives.tsx · article.tsx
  landing/
    home.tsx                 ← armado de la home
    invoice-mockup.tsx       ← mockup de facturación masiva del hero
lib/
  content.ts                 ← planes, FAQs y artículos (contenido compartido)
  utils.ts                   ← helper cn()
```

## Cómo personalizar

| Querés cambiar | Dónde |
|---|---|
| **Color de marca** | `app/globals.css` → `--primary` y `--ring` en `:root` **y** en `.dark` |
| **Destino de los CTA** | `components/site/site-config.ts` → `SITE.appUrl` / `SITE.loginUrl` |
| **Navegación / footer** | `components/site/site-config.ts` → `NAV`, `FOOTER_GROUPS` |
| **Planes y FAQs** | `lib/content.ts` |
| **Textos del hero / secciones** | `components/landing/home.tsx` |
| **Logo / marca** | `components/site/logo.tsx` |

> El color viaja por el token `--primary`: cambiándolo en un lugar se recolorea todo (acentos, glow, botones, ribbons).

## Notas de contenido

- Los **precios** son de referencia en USDT; el valor vigente se confirma en facil.uno (ver `lib/content.ts` → `PAYMENT_NOTE`).
- Frente al usuario se presenta **un solo modelo** de plan: el límite mensual de comprobantes.

## Deploy

Conectado a **Vercel**. Cada push a `main` despliega producción automáticamente.
