import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

/*export default async function Home() {
  redirect('/vote')
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    redirect('/vote')
  } else {
     /*redirect('/auth/login')
    redirect('/vote')
  }
}*/


/**
 * This is your root page. 
 * We are telling it to immediately send everyone to the /vote page.
 */
export default async function Home() {
  redirect('/vote')
}

