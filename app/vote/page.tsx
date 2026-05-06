import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { VotingClient } from './voting-client'

export const dynamic = 'force-dynamic'

interface Candidate {
  id: string
  name: string
  title: string
  description: string
  image_url: string
}

export default async function VotePage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Fetch candidates
  const { data: candidates } = await supabase
    .from('candidates')
    .select('*')
    .order('created_at', { ascending: true })

  // Fetch user's existing votes
  const { data: existingVotes } = await supabase
    .from('votes')
    .select('candidate_id')
    .eq('user_id', user.id)

  const selectedCandidateIds = existingVotes?.map(v => v.candidate_id) || []

  return (
    <VotingClient 
      candidates={candidates || []} 
      initialSelectedIds={selectedCandidateIds}
      userId={user.id}
      userEmail={user.email || ''}
    />
  )
}
