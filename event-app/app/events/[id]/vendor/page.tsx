'use client'
import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import VendorEventView from '@/components/vendor/VendorEventView'
import { useEvent } from '@/hooks/useEvent'
import { subscribeToSheets } from '@/lib/sheets'
import { subscribeToRequirements } from '@/lib/requirements'
import { subscribeToReminders } from '@/lib/reminders'
import type { Sheet, Requirement, Reminder } from '@/types'

export default function VendorPage() {
  const { id } = useParams<{ id: string }>()
  const { event, loading } = useEvent(id)
  const [sheets, setSheets] = useState<Sheet[]>([])
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    if (!id) return
    const unsubs = [
      subscribeToSheets(id, setSheets),
      subscribeToRequirements(id, setRequirements),
      subscribeToReminders(id, setReminders),
    ]
    return () => unsubs.forEach((u) => u())
  }, [id])

  if (loading) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />
  if (!event) return <div style={{ padding: 32, color: 'var(--text-muted)' }}>Event not found or access denied.</div>

  return <VendorEventView event={event} sheets={sheets} requirements={requirements} reminders={reminders} />
}
