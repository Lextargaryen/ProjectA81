import { createClient } from '@/lib/supabase/server'
import { VotingClient } from './voting-client'

export const dynamic = 'force-dynamic'

interface Candidate {
  id: string
  name: string
  title: string
  description: string
  image_url: string
}

// Sample candidates for preview when not authenticated
const sampleCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Alexandra Chen',
    title: 'Chief Innovation Officer',
    description: 'Pioneering sustainable technology solutions with 15 years of industry leadership.',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Marcus Thompson',
    title: 'Director of Operations',
    description: 'Transforming organizational efficiency through data-driven strategies.',
    image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    title: 'Head of Design',
    description: 'Award-winning designer shaping the future of user experience.',
    image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '4',
    name: 'James Mitchell',
    title: 'VP of Engineering',
    description: 'Building scalable systems that power millions of users worldwide.',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '5',
    name: 'Sarah Kim',
    title: 'Chief Strategy Officer',
    description: 'Driving growth through innovative market expansion initiatives.',
    image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '6',
    name: 'David Okonkwo',
    title: 'Director of Research',
    description: 'Leading breakthrough discoveries in artificial intelligence and machine learning.',
    image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face'
  }
]

export default async function VotePage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  // If no user, show preview mode with sample data
  if (!user) {
    return (
      <VotingClient 
        candidates={sampleCandidates} 
        initialSelectedIds={[]}
        userId=""
        userEmail=""
        isPreviewMode={true}
      />
    )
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
