'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface VoteCounterProps {
  current: number
  max: number
}

export function VoteCounter({ current, max }: VoteCounterProps) {
  const dots = Array.from({ length: max }, (_, i) => i)

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        {dots.map((i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{
              scale: i < current ? 1 : 0.8,
              backgroundColor: i < current 
                ? 'var(--primary)' 
                : 'var(--muted)'
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="w-3 h-3 rounded-full"
          />
        ))}
      </div>
      <div className="flex items-baseline gap-1">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={current}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="text-2xl font-serif font-medium text-foreground"
          >
            {current}
          </motion.span>
        </AnimatePresence>
        <span className="text-muted-foreground">/</span>
        <span className="text-muted-foreground">{max}</span>
      </div>
      <span className="text-sm text-muted-foreground">
        {current === max ? 'Maximum reached' : `vote${current === 1 ? '' : 's'} selected`}
      </span>
    </div>
  )
}
