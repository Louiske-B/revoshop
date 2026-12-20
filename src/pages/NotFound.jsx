import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="container-revo flex min-h-screen flex-col items-start justify-center pb-20 pt-40">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="font-display-tight text-6xl font-light uppercase leading-none sm:text-8xl xl:text-[10rem]">Off<br />route.</h1>
      <p className="mt-8 max-w-md text-white/60">This page does not exist. Keep moving.</p>
      <div className="mt-10"><Button to="/shop">Back to collection</Button></div>
    </div>
  )
}
