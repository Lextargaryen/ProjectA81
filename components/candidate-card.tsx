'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface CandidateCardProps {
  id: string
  name: string
  title: string
  description: string
  imageUrl: string
  isSelected: boolean
  onToggle: () => void
  disabled: boolean
  index: number
}

export function CandidateCard({
  name,
  title,
  description,
  imageUrl,
  isSelected,
  onToggle,
  disabled,
  index
}: CandidateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
    >
      <motion.button
        onClick={onToggle}
        disabled={disabled && !isSelected}
        whileHover={!disabled || isSelected ? { y: -4 } : {}}
        whileTap={!disabled || isSelected ? { scale: 0.98 } : {}}
        className={`
          relative w-full text-left bg-card rounded-2xl overflow-hidden
          border-2 transition-all duration-300
          ${isSelected 
            ? 'border-primary shadow-lg shadow-primary/20' 
            : 'border-border/50 hover:border-border'
          }
          ${disabled && !isSelected 
            ? 'opacity-50 cursor-not-allowed' 
            : 'cursor-pointer'
          }
        `}
      >
        {/* Selection indicator */}
        <motion.div
          initial={false}
          animate={{ 
            scale: isSelected ? 1 : 0,
            opacity: isSelected ? 1 : 0
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-primary flex items-center justify-center"
        >
          <svg 
            className="w-5 h-5 text-primary-foreground" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2.5} 
              d="M5 13l4 4L19 7" 
            />
          </svg>
        </motion.div>

        {/* Glow effect on selection */}
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"
          />
        )}

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-serif text-xl font-medium text-foreground mb-1">
            {name}
          </h3>
          <p className="text-primary text-sm font-medium mb-3">
            {title}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>

        {/* Selection ring animation */}
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ 
              opacity: [0.5, 0, 0.5],
              scale: [1, 1.02, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute inset-0 rounded-2xl border-2 border-primary pointer-events-none"
          />
        )}
      </motion.button>
    </motion.div>
  )
}
