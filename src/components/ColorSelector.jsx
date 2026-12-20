/** Colour swatches. `value` is the selected colour name. */
export default function ColorSelector({ colors, value, onChange, size = 'md', showName = false, className = '' }) {
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-7 w-7'
  return (
    <div className={className}>
      {showName && (
        <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-revo-silver">
          Colour <span className="ml-2 text-white">{value}</span>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Colour">
        {colors.map((c) => {
          const active = c.name === value
          return (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={c.name}
              title={c.name}
              onClick={(e) => {
                e.stopPropagation()
                onChange(c.name)
              }}
              className={`rounded-full p-[3px] ring-1 transition ${active ? 'ring-revo-silver' : 'ring-transparent hover:ring-white/40'}`}
            >
              <span className={`block rounded-full border border-white/30 ${dim}`} style={{ background: c.hex }} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
