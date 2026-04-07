'use client'
import { useState, useEffect } from 'react'
import { subscribeToEvent } from '@/lib/events'
import type { Event } from '@/types'

export function useEvent(id: string) {
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeToEvent(id, (evt) => {
      setEvent(evt)
      setLoading(false)
    })
    return unsub
  }, [id])

  return { event, loading }
}
