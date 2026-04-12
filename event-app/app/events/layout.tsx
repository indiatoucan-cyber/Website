'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { onAuthChange } from '@/lib/auth'

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [authed, setAuthed] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!ready) {
        router.push('/login')
      }
    }, 5000)

    const unsub = onAuthChange((user) => {
      clearTimeout(timeout)
      if (user) {
        setAuthed(true)
        setReady(true)
      } else {
        router.push('/login')
      }
    })

    return () => {
      unsub()
      clearTimeout(timeout)
    }
  }, [router, ready])

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    )
  }

  return <>{children}</>
}
