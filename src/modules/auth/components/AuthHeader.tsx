export function AuthHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6 flex flex-col items-center gap-2 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {description}
      </p>
    </div>
  )
}
