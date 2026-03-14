import { login } from '@/modules/auth/actions'
import { LoginForm } from '@/modules/auth/components/login-form'
import { AuthCard } from '@/modules/auth/components/AuthCard'
import { AuthHeader } from '@/modules/auth/components/AuthHeader'
import { AuthMessages } from '@/modules/auth/components/AuthMessages'
import { SocialAuth } from '@/modules/auth/components/SocialAuth'

export default function Auth({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  return (
    <AuthCard>
      <AuthHeader 
        title="Welcome Back" 
        description="Enter your email to receive a magic link" 
      />
      <LoginForm loginAction={login} />
      <SocialAuth />
      <AuthMessages searchParams={searchParams} />
    </AuthCard>
  )
}
