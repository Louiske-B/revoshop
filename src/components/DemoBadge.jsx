/** Small label shown next to every price — REVO® is a concept brand. */
export default function DemoBadge({ className = '' }) {
  return (
    <span
      className={`ml-2 inline-block translate-y-[-1px] border border-white/30 px-1.5 py-[1px] align-middle font-sans text-[8px] font-medium uppercase leading-tight tracking-[0.2em] text-revo-silver ${className}`}
    >
      Demo
    </span>
  )
}
