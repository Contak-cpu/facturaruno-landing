// Hexágono oficial de la marca (misma geometría que facil.uno / fulfillment),
// en la variante DORADA/AMARILLA que corresponde a Facturar Uno.
export function HexMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={(size * 52) / 46}
      viewBox="0 0 46 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="fu-fact-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C842" />
          <stop offset="100%" stopColor="#A86F00" />
        </linearGradient>
        <linearGradient id="fu-fact-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE89A" />
          <stop offset="100%" stopColor="#F5C842" />
        </linearGradient>
        <linearGradient id="fu-fact-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DDA518" />
          <stop offset="100%" stopColor="#7A4E00" />
        </linearGradient>
      </defs>
      <polygon points="23,2 42,13 42,36 23,47 4,36 4,13" fill="url(#fu-fact-bg)" />
      <polygon points="9,20 23,12 37,20 23,28" fill="url(#fu-fact-top)" />
      <polygon points="9,20 23,28 9,36" fill="rgba(255,255,255,0.20)" />
      <polygon points="37,20 37,36 23,28" fill="url(#fu-fact-right)" />
      <line x1="23" y1="12" x2="23" y2="28" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
      <line x1="9" y1="20" x2="23" y2="28" stroke="rgba(255,255,255,0.26)" strokeWidth="0.75" />
      <line x1="37" y1="20" x2="23" y2="28" stroke="rgba(0,0,0,0.14)" strokeWidth="0.75" />
    </svg>
  )
}

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <HexMark size={30} />
      {!collapsed && (
        <span className="text-lg font-bold tracking-tight text-white">
          Facturar <span className="text-primary">Uno</span>
        </span>
      )}
    </div>
  )
}
