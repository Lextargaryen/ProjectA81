'use client'

import { useState, useTransition } from 'react'
import { motion } from 'framer-motion'
import { CandidateCard } from '@/components/candidate-card'
import { VoteCounter } from '@/components/vote-counter'
import { SuccessToast } from '@/components/success-toast'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const MAX_VOTES = 3

interface Candidate {
  id: string
  name: string
  title: string
  description: string
  image_url: string
}

interface VotingClientProps {
  candidates: Candidate[]
  initialSelectedIds: string[]
  userId: string
  userEmail: string
}

export function VotingClient({ 
  candidates, 
  initialSelectedIds, 
  userId,
  userEmail 
}: VotingClientProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [isSaving, setIsSaving] = useState(false)
  const router = useRouter()

  const handleToggle = async (candidateId: string) => {
    const isSelected = selectedIds.includes(candidateId)
    
    if (isSelected) {
      // Remove vote
      setSelectedIds(prev => prev.filter(id => id !== candidateId))
      
      const supabase = createClient()
      await supabase
        .from('votes')
        .delete()
        .eq('user_id', userId)
        .eq('candidate_id', candidateId)
    } else if (selectedIds.length < MAX_VOTES) {
      // Add vote
      setSelectedIds(prev => [...prev, candidateId])
      
      const supabase = createClient()
      await supabase
        .from('votes')
        .insert({
          user_id: userId,
          candidate_id: candidateId
        })
    }
  }

  const handleSubmit = async () => {
    if (selectedIds.length === 0) return
    
    setIsSaving(true)
    
    // Small delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setIsSaving(false)
    setShowSuccess(true)
    
    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 3000)
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    startTransition(() => {
      router.push('/auth/login')
      router.refresh()
    })
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <svg 
                  className="w-5 h-5 text-primary" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              <span className="font-serif text-lg font-medium">Cast Your Vote</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                {userEmail}
              </span>
              <button
                onClick={handleSignOut}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Title section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-10"
        >
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            Select Your Candidates
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose up to {MAX_VOTES} candidates who you believe will best represent our community. 
            You can change your selection at any time.
          </p>
        </motion.div>

        {/* Vote counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <VoteCounter current={selectedIds.length} max={MAX_VOTES} />
        </motion.div>

        {/* Candidates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {candidates.map((candidate, index) => (
            <CandidateCard
              key={candidate.id}
              id={candidate.id}
              name={candidate.name}
              title={candidate.title}
              description={candidate.description || ''}
              imageUrl={candidate.image_url || ''}
              isSelected={selectedIds.includes(candidate.id)}
              onToggle={() => handleToggle(candidate.id)}
              disabled={selectedIds.length >= MAX_VOTES}
              index={index}
            />
          ))}
        </div>

        {/* Submit button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: selectedIds.length > 0 ? 1.02 : 1 }}
            whileTap={{ scale: selectedIds.length > 0 ? 0.98 : 1 }}
            onClick={handleSubmit}
            disabled={selectedIds.length === 0 || isSaving}
            className={`
              px-10 py-4 rounded-xl font-medium text-lg
              transition-all duration-300
              ${selectedIds.length > 0
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
              }
            `}
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                />
                Saving...
              </span>
            ) : (
              `Confirm ${selectedIds.length} Vote${selectedIds.length !== 1 ? 's' : ''}`
            )}
          </motion.button>
        </motion.div>
      </main>

      {/* Success toast */}
      <SuccessToast 
        show={showSuccess} 
        message="Your votes have been recorded successfully!" 
      />
    </div>
  )
}
