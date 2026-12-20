/** Size chips. Concept pieces: every size is selectable, no stock claims. */
export default function SizeSelector({ sizes, value, onChange, error, compact = false }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
        {sizes.map((s) => {
          const active = s === value
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={(e) => {
                e.stopPropagation()
                onChange(s)
              }}
              className={`${compact ? 'h-9 min-w-[2.5rem] text-[11px]' : 'h-12 min-w-[3.25rem] text-xs'} border px-3 font-medium uppercase tracking-[0.12em] transition ${
                active ? 'border-white bg-white text-revo-black' : error ? 'border-dashed border-white/60 text-white' : 'border-white/25 text-white hover:border-white'
              }`}
            >
              {s}
            </button>
          )
        })}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-xs uppercase tracking-[0.18em] text-white">
          ↑ {error}
        </p>
      )}
    </div>
  )
}
