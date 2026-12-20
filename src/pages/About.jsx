import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import ProductImage from '../components/ProductImage'
import { heroProduct } from '../data/products'

const Section = ({ n, title, children }) => (
  <Reveal className="grid gap-8 border-t border-white/10 py-16 md:grid-cols-12 md:py-24">
    <p className="eyebrow md:col-span-3">{n} — {title}</p>
    <div className="space-y-6 text-lg leading-relaxed text-white/70 md:col-span-8 md:text-2xl md:leading-snug">{children}</div>
  </Reveal>
)

export default function About() {
  return (
    <div className="pt-40 md:pt-52">
      <header className="container-revo pb-24 md:pb-36">
        <Reveal>
          <p className="eyebrow mb-8">About REVO®</p>
          <h1 className="font-display-tight max-w-6xl text-3xl font-light uppercase leading-[1.1] sm:text-5xl xl:text-7xl">
            REVO is more than clothing. <span className="text-revo-silver">It's a mindset.</span> Built for people who move differently, think differently and create their own path.
          </h1>
        </Reveal>
      </header>

      <div className="container-revo">
        <Section n="01" title="The Mindset">
          <p>Movement is not about speed — it is about direction. REVO® is made for the ones who refuse the default route and build their own.</p>
          <p className="text-base text-white/50 md:text-lg">No noise, no trends to chase. Just a quiet, confident position: move different.</p>
        </Section>
        <Section n="02" title="Design Philosophy">
          <p>Technical silhouettes, restrained palettes and hardware that earns its place. Black, charcoal, silver and white — nothing more, nothing less.</p>
          <p className="text-base text-white/50 md:text-lg">Every seam is deliberate. Every panel has a reason. The garment should look like what comes next, and feel like it has always been yours.</p>
        </Section>
      </div>

      <section className="container-revo grid items-center gap-12 border-t border-white/10 py-16 md:grid-cols-12 md:py-24">
        <Reveal className="md:col-span-3">
          <p className="eyebrow">03 — Drop 001</p>
        </Reveal>
        <Reveal className="md:col-span-5">
          <p className="text-lg leading-relaxed text-white/70 md:text-2xl md:leading-snug">
            The first chapter: a Tracksuit in black nylon, a washed Oversized Hoodie, and two heavyweight Tees. Four pieces that set the tone.
          </p>
          <div className="mt-10"><Button to="/new-drops">Discover drop 001 <ArrowRight size={14} /></Button></div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4">
          <div className="aspect-[4/5] overflow-hidden"><ProductImage product={heroProduct} colorName={heroProduct.colors[0].name} /></div>
        </Reveal>
      </section>

      <div className="container-revo pb-32 pt-8">
        <p className="max-w-2xl text-xs uppercase leading-relaxed tracking-[0.2em] text-white/40">
          REVO® is a concept brand. This website is a demonstration — products shown are not for sale.
        </p>
      </div>
    </div>
  )
}
