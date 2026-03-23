'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getAuthCallbackUrl } from '@/lib/env/site-url'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
  }

  const { error } = await supabase.auth.signInWithOtp({
    email: data.email,
    options: {
      // You should change localhost to your actual domain in production or use request headers
      emailRedirectTo: getAuthCallbackUrl(),
    },
  })

  if (error) {
    redirect('/auth?error=Could not authenticate user')
  }

  revalidatePath('/', 'layout')
  redirect('/auth?success=Check your email for the magic link')
}

export async function signInWithGoogle() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: getAuthCallbackUrl(),
    },
  })

  if (error) {
    redirect('/auth?error=Could not authenticate with Google')
  }

  if (data.url) {
    redirect(data.url)
  }
}
