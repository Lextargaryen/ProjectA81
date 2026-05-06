'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface SuccessToastProps {
  show: boolean
  message: string
}

export function SuccessToast({ show, message }: SuccessToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center gap-3 bg-card border border-border shadow-xl shadow-primary/10 rounded-full px-6 py-4">
            {/* Animated checkmark */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 500, damping: 25 }}
              className="w-8 h-8 rounded-full bg-success flex items-center justify-center"
            >
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
                className="w-5 h-5 text-success-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
                />
              </motion.svg>
            </motion.div>
            <span className="text-foreground font-medium pr-2">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
