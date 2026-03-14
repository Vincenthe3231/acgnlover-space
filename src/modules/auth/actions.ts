'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AUTH_CALLBACK_URL } from './constant'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
  }

  const { error } = await supabase.auth.signInWithOtp({
    email: data.email,
    options: {
      // You should change localhost to your actual domain in production or use request headers
      emailRedirectTo: AUTH_CALLBACK_URL,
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
      redirectTo: AUTH_CALLBACK_URL,
    },
  })

  if (error) {
    redirect('/auth?error=Could not authenticate with Google')
  }

  if (data.url) {
    redirect(data.url)
  }
}
