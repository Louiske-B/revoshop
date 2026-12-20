import { useMemo, useState } from 'react'
import FilterBar, { DEFAULT_FILTERS } from '../components/FilterBar'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { products } from '../data/products'

export default function Shop() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const list = useMemo(() => {
    let out = products.filter(
      (p) =>
        (filters.category === 'all' || p.category === filters.category) &&
        (!filters.color || p.colors.some((c) => c.name === filters.color)) &&
        (!filters.size || p.sizes.includes(filters.size)),
    )
    if (filters.sort === 'asc') out = [...out].sort((a, b) => a.price - b.price)
    if (filters.sort === 'desc') out = [...out].sort((a, b) => b.price - a.price)
    return out
  }, [filters])

  const activeCount = (filters.category !== 'all') + !!filters.color + !!filters.size + (filters.sort !== 'featured')

  return (
    <div className="container-revo pb-28 pt-40 md:pt-52">
      <Reveal className="mb-14 md:mb-20">
        <p className="eyebrow mb-5">Collection — Drop 001</p>
        <h1 className="font-display-tight text-5xl font-light uppercase leading-none sm:text-7xl xl:text-9xl">Shop</h1>
        <p className="mt-6 text-sm uppercase tracking-[0.2em] text-white/50" aria-live="polite">
          {list.length} {list.length === 1 ? 'piece' : 'pieces'} · Concept collection
        </p>
      </Reveal>

      <FilterBar filters={filters} setFilters={setFilters} activeCount={activeCount} />

      {list.length === 0 ? (
        <div className="py-32 text-center">
          <p className="font-display-tight text-2xl font-light uppercase md:text-4xl">Nothing matches</p>
          <p className="mt-4 text-sm text-white/55">No pieces fit these filters. Try a different combination.</p>
          <button type="button" onClick={() => setFilters(DEFAULT_FILTERS)} className="btn-ghost mt-10">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {list.map((p) => (
            <ProductCard key={`${p.slug}-${filters.color}`} product={p} initialColor={filters.color && p.colors.some((c) => c.name === filters.color) ? filters.color : undefined} />
          ))}
        </div>
      )}
    </div>
  )
}
