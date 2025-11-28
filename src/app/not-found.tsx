import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BackgroundBeams } from '@/components/background-beams'

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <BackgroundBeams />
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <h1 className="animate-float bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-8xl font-black tracking-tighter text-transparent md:text-9xl">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-4xl">
          Page Not Found
        </h2>
        <p className="mt-4 max-w-sm text-muted-foreground">
          Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <Button asChild className="mt-8 button-glow">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </div>
  )
}
