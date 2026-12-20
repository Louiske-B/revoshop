import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { allColors, allSizes, categories } from '@/data/products'

export const DEFAULT_FILTERS = { category: 'all', color: null, size: null, sort: 'featured' }

const chip = (active) =>
  `border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition ${active ? 'border-white bg-white text-revo-black' : 'border-white/20 text-white/80 hover:border-white'}`

export default function FilterBar({ filters, setFilters, activeCount }) {
  const [open, setOpen] = useState(false)
  const set = (k, v) => setFilters((f) => ({ ...f, [k]: v }))

  return (
    <div className="border-y border-white/10 py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={filters.category === c.id} onClick={() => set('category', c.id)} className={chip(filters.category === c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] md:hidden">
            <SlidersHorizontal size={14} /> Filters
          </button>
          <label className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-revo-silver">
            Sort
            <select
              value={filters.sort}
              onChange={(e) => set('sort', e.target.value)}
              className="cursor-pointer border border-white/20 bg-revo-black px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-white focus:border-revo-silver focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="asc">Price: low – high</option>
              <option value="desc">Price: high – low</option>
            </select>
          </label>
        </div>
      </div>

      <div className={`${open ? 'mt-6 block' : 'hidden'} space-y-6 md:mt-6 md:block`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <span className="w-16 text-[11px] uppercase tracking-[0.25em] text-revo-silver">Colour</span>
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Colour filter">
            {allColors.map((c) => {
              const active = filters.color === c.name
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={active}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => set('color', active ? null : c.name)}
                  className={`rounded-full p-[3px] ring-1 transition ${active ? 'ring-revo-silver' : 'ring-transparent hover:ring-white/40'}`}
                >
                  <span className="block h-6 w-6 rounded-full border border-white/30" style={{ background: c.hex }} />
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <span className="w-16 text-[11px] uppercase tracking-[0.25em] text-revo-silver">Size</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Size filter">
            {allSizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filters.size === s}
                onClick={() => set('size', filters.size === s ? null : s)}
                className={`h-9 min-w-[2.6rem] border px-2 text-[11px] uppercase tracking-[0.1em] transition ${filters.size === s ? 'border-white bg-white text-revo-black' : 'border-white/20 hover:border-white'}`}
              >
                {s}
              </button>
            ))}
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="self-start text-[11px] uppercase tracking-[0.2em] text-revo-silver underline underline-offset-4 hover:text-white md:ml-auto"
            >
              Clear all ({activeCount})
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
