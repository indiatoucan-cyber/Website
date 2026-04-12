'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { onAuthChange } from '@/lib/auth'

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false)
  const router = useRouter()
  const unsubRef = useRef<(() => void) | null>(null)
  const resolvedRef = useRef(false)

  useEffect(() => {
    if (resolvedRef.current) return

    const timeout = setTimeout(() => {
      if (!resolvedRef.current) {
        router.push('/login')
      }
    }, 5000)

    const unsub = onAuthChange((user) => {
      if (resolvedRef.current) return
      resolvedRef.current = true
      clearTimeout(timeout)
      if (user) {
        setAuthed(true)
      } else {
        router.push('/login')
      }
    })

    unsubRef.current = unsub

    return () => {
      clearTimeout(timeout)
    }
  }, [router])

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    )
  }

  return <>{children}</>
}
