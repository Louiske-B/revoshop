import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import ProductImage from '../components/ProductImage'
import ProductCard from '../components/ProductCard'
import Newsletter from '../components/Newsletter'
import DemoBadge from '../components/DemoBadge'
import { formatPrice, heroProduct, products } from '../data/products'

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80])

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 30)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 20)
  }

  return (
    <section ref={ref} onMouseMove={onMove} className="grain relative isolate flex min-h-screen items-center overflow-hidden bg-revo-black">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_40%,#242424_0%,#121212_45%,#080808_80%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" aria-hidden="true" />

      <div className="container-revo relative grid w-full items-center gap-6 pb-16 pt-36 lg:grid-cols-[1.05fr_1fr] lg:pt-28">
        <motion.div style={{ y: textY }} className="relative z-10 order-2 lg:order-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3 }}>
            <Logo className="mb-8 h-8 md:mb-12 md:h-12" title="REVO" />
            <h1 className="font-display-tight text-[2.6rem] font-light uppercase leading-[0.98] sm:text-6xl xl:text-[5.5rem]">
              Move
              <br />
              Different.
            </h1>
            <p className="mt-6 max-w-md text-base text-white/70 md:mt-8 md:text-lg">The next generation of streetwear.</p>
            <div className="mt-10">
              <Button to="/shop">
                Explore collection <ArrowRight size={14} />
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: scrollY }} className="relative order-1 mx-auto w-full max-w-[26rem] lg:order-2 lg:max-w-[40rem]">
          <div className="absolute inset-[-6%] -z-10 rounded-[50%] bg-black blur-2xl" aria-hidden="true" />
          <motion.div style={{ x: sx, y: sy }}>
            <div className="animate-float">
              <div className="aspect-[4/5] w-full [mask-image:radial-gradient(ellipse_at_center,#000_55%,transparent_78%)]">
                <ProductImage product={heroProduct} colorName={heroProduct.colors[0].name} eager bare />
              </div>
            </div>
          </motion.div>
          <div className="absolute inset-x-[15%] bottom-4 -z-10 h-10 rounded-full bg-black/60 blur-2xl" aria-hidden="true" />
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 lg:flex" aria-hidden="true">
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-revo-silver to-transparent" />
      </div>
    </section>
  )
}

function DropFeature() {
  return (
    <section className="py-28 md:py-44">
      <div className="container-revo grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5 lg:pr-8">
          <p className="eyebrow mb-6">The first chapter</p>
          <h2 className="font-display-tight text-6xl font-light uppercase leading-[0.95] sm:text-7xl xl:text-8xl">
            Drop
            <br />
            <span className="text-revo-silver">001</span>
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-white/65">
            Seven pieces. One direction. Heavyweight cotton, vintage washes and sharp nylon lines — built for people who move differently.
            The Tracksuit leads the collection.
          </p>
          <p className="mt-6 text-sm text-white/80">
            {heroProduct.name} · {formatPrice(heroProduct.price)}
            <DemoBadge />
          </p>
          <div className="mt-10">
            <Button to="/new-drops" variant="ghost">
              View the drop <ArrowRight size={14} />
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <Link to={`/product/${heroProduct.slug}`} className="group relative block aspect-[4/5] overflow-hidden sm:aspect-[5/5] lg:aspect-[6/6]" aria-label="View the REVO Tracksuit">
            <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]">
              <ProductImage product={heroProduct} colorName={heroProduct.colors[0].name} index={1} />
            </div>
            <div className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-0">
              <ProductImage product={heroProduct} colorName={heroProduct.colors[0].name} index={0} />
            </div>
            <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-revo-silver">Hero piece — The Tracksuit</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Preview() {
  return (
    <section className="pb-28 md:pb-44">
      <div className="container-revo">
        <Reveal className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Selected pieces</p>
            <h2 className="font-display-tight text-3xl font-light uppercase md:text-5xl">The collection</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-revo-silver transition hover:text-white sm:flex">
            Shop all <ArrowRight size={14} />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {products.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const row = Array.from({ length: 6 })
  return (
    <section className="overflow-hidden border-y border-white/10 py-10 md:py-16" aria-label="MOVE DIFFERENT.">
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((_, i) => (
              <span key={i} className="font-display-tight whitespace-nowrap px-6 text-[4.5rem] font-light uppercase leading-none text-transparent [-webkit-text-stroke:1px_#C0C0C0] sm:text-[8rem] md:px-10 md:text-[11rem] [&:nth-child(even)]:text-white [&:nth-child(even)]:[-webkit-text-stroke:0]">
                Move Different.
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="sr-only">MOVE DIFFERENT.</p>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <DropFeature />
      <Preview />
      <Marquee />
      <Newsletter />
    </>
  )
}
