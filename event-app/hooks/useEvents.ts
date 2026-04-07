'use client'
import { useState, useEffect } from 'react'
import { subscribeToEvents } from '@/lib/events'
import type { Event } from '@/types'

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeToEvents((evts) => {
      setEvents(evts)
      setLoading(false)
    })
    return unsub
  }, [])

  return { events, loading }
}
