import { Check, QrCode, Zap } from 'lucide-react'

type Row = {
  client: string
  origin: 'Tiendanube' | 'Shopify' | 'MercadoLibre'
  type: string
  total: string
  selected: boolean
}

const ROWS: Row[] = [
  { client: 'Comercial Andina S.R.L.', origin: 'Tiendanube', type: 'Factura A', total: '$ 124.500', selected: true },
  { client: 'M. González', origin: 'MercadoLibre', type: 'Factura B', total: '$ 38.900', selected: true },
  { client: 'Distribuidora Sur', origin: 'Shopify', type: 'Factura A', total: '$ 210.300', selected: true },
  { client: 'Consumidor Final', origin: 'Tiendanube', type: 'Factura B', total: '$ 9.990', selected: false },
]

const ORIGIN_STYLE: Record<Row['origin'], string> = {
  Tiendanube: 'bg-sky-100 text-sky-700',
  Shopify: 'bg-emerald-100 text-emerald-700',
  MercadoLibre: 'bg-amber-100 text-amber-700',
}

export function InvoiceMockup() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-neutral-900 shadow-2xl shadow-primary/10">
      {/* barra de navegador */}
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-green-400" />
        <span className="ml-2 hidden truncate rounded-md bg-white px-3 py-1 text-xs text-neutral-400 sm:block">
          facil.uno/facturacion/ventas
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* encabezado */}
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold leading-tight">Pendientes de facturar</p>
            <p className="text-[11px] text-neutral-500">Ventas que llegaron solas desde tus tiendas</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            3 seleccionadas
          </span>
        </div>

        {/* tabla */}
        <div className="overflow-hidden rounded-xl border border-neutral-200">
          {ROWS.map((r, i) => (
            <div
              key={r.client}
              className={`flex items-center gap-3 px-3 py-2.5 ${i > 0 ? 'border-t border-neutral-100' : ''} ${
                r.selected ? 'bg-primary/[0.04]' : ''
              }`}
            >
              <span
                className={`flex size-4 shrink-0 items-center justify-center rounded border ${
                  r.selected ? 'border-primary bg-primary text-[#0a0a0a]' : 'border-neutral-300'
                }`}
              >
                {r.selected && <Check className="size-3" strokeWidth={3} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold leading-none">{r.client}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${ORIGIN_STYLE[r.origin]}`}>
                    {r.origin}
                  </span>
                  <span className="text-[10px] text-neutral-400">{r.type}</span>
                </div>
              </div>
              <span className="text-[13px] font-extrabold tabular-nums">{r.total}</span>
            </div>
          ))}
        </div>

        {/* botón de acción */}
        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold uppercase tracking-wide text-[#0a0a0a]">
          <Zap className="size-4" /> Facturar 3 seleccionadas
        </button>

        {/* resultado: emisión en vivo */}
        <div className="fb-pulse mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <div className="flex items-center justify-between text-[12px] font-semibold text-emerald-800">
            <span className="flex items-center gap-1.5">
              <Check className="size-4" strokeWidth={3} /> 3 de 3 emitidas
            </span>
            <span className="tabular-nums">100%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-emerald-200">
            <div className="h-full w-full rounded-full bg-emerald-500" />
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-lg bg-white p-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-neutral-900 text-white">
              <QrCode className="size-5" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[12px] font-bold">CAE 74028301946523</p>
              <p className="text-[10px] text-neutral-500">Factura A 0003-00012845 · PDF listo para enviar</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700">
              Aprobada
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
