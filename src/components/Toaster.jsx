import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useUI } from '@/context/UIContext'

export default function Toaster() {
  const { toasts } = useUI()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center gap-3 border border-white/20 bg-revo-charcoal px-5 py-3 text-xs uppercase tracking-[0.18em] shadow-2xl"
          >
            <Check size={14} className="text-revo-silver" /> {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
