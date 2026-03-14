import Auth from '@/modules/auth/components/Auth'

export default function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  return <Auth searchParams={searchParams} />
}
