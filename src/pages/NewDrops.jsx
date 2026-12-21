import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import DemoBadge from '../components/DemoBadge'
import { formatPrice, heroProduct, products } from '../data/products'

export default function NewDrops() {
  return (
    <div className="pt-40 md:pt-52">
      <div className="container-revo">
        <Reveal>
          <p className="eyebrow mb-5">Now showing</p>
          <h1 className="font-display-tight text-6xl font-light uppercase leading-[0.9] sm:text-8xl xl:text-[11rem]">
            Drop <span className="text-revo-silver">001</span>
          </h1>
        </Reveal>
      </div>

      <section className="container-revo grid items-center gap-12 py-24 md:py-36 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="aspect-[4/5] overflow-hidden">
            <ProductImage product={heroProduct} colorName={heroProduct.colors[0].name} eager />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-5">Hero piece</p>
          <h2 className="font-display-tight text-3xl font-light uppercase leading-tight md:text-5xl">{heroProduct.name}</h2>
          <p className="mt-6 text-white/70">
            {formatPrice(heroProduct.price)}
            <DemoBadge />
          </p>
          <p className="mt-8 max-w-lg leading-relaxed text-white/65">
            Black nylon. White piping. Sharp lines. The visual direction of DROP 001 starts here — a matching set that reads like a uniform for people who move differently.
          </p>
          <ul className="mt-8 space-y-2 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] text-revo-silver">
            <li>— Curved white piping on black nylon</li>
            <li>— Stand-up collar, elastic cuffs, toggle hems</li>
            <li>— Matching drawstring pants</li>
          </ul>
          <div className="mt-10">
            <Button to={`/product/${heroProduct.slug}`}>
              View piece <ArrowRight size={14} />
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="container-revo pb-32">
        <Reveal className="mb-12">
          <p className="eyebrow mb-4">Full drop</p>
          <h2 className="font-display-tight text-3xl font-light uppercase md:text-5xl">Seven pieces</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-16 text-center text-[11px] uppercase tracking-[0.25em] text-white/40">Concept pieces — not available for purchase</p>
      </section>
    </div>
  )
}
