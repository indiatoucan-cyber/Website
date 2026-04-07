'use client'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import OverviewSidebar from '@/components/events/OverviewSidebar'
import SheetsSection from '@/components/events/SheetsSection'
import RequirementsSection from '@/components/events/RequirementsSection'
import NotesSection from '@/components/events/NotesSection'
import TeamSection from '@/components/events/TeamSection'
import { useEvent } from '@/hooks/useEvent'
import { subscribeToSheets } from '@/lib/sheets'
import { subscribeToRequirements } from '@/lib/requirements'
import { subscribeToNotes } from '@/lib/notes'
import { subscribeToReminders, addReminder } from '@/lib/reminders'
import type { Sheet, Requirement, Note, Reminder } from '@/types'

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { event, loading } = useEvent(id)
  const [sheets, setSheets] = useState<Sheet[]>([])
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    if (!id) return
    const unsubs = [
      subscribeToSheets(id, setSheets),
      subscribeToRequirements(id, setRequirements),
      subscribeToNotes(id, setNotes),
      subscribeToReminders(id, setReminders),
    ]
    return () => unsubs.forEach((u) => u())
  }, [id])

  async function handleAddReminder() {
    if (!event) return
    const days = prompt('Send reminder how many days before the event?')
    if (!days || isNaN(Number(days))) return
    const recipients = prompt('Send to: all / team / vendors') as 'all' | 'team' | 'vendors'
    if (!['all', 'team', 'vendors'].includes(recipients)) return
    await addReminder(id, event.date, { daysBeforeEvent: Number(days), recipients })
  }

  if (loading) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />
  if (!event) return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-muted)', minHeight: '100vh', padding: 32 }}>
      Event not found.
    </div>
  )

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Hero */}
      <div className="flex items-end justify-between gap-6 flex-wrap px-4 md:px-8 pt-8 pb-7 border-b" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2.5" style={{ color: 'var(--gold)' }}>
            — {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
          </p>
          <h1 className="font-head font-black text-3xl md:text-4xl tracking-tighter leading-tight mb-4">{event.name}</h1>
          <div className="flex gap-4 flex-wrap">
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>📅 {event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>📍 {event.venue}</span>
            {event.clientName && <span className="text-sm" style={{ color: 'var(--text-muted)' }}>👤 {event.clientName}</span>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={event.status as any} />
          <Button variant="ghost" onClick={() => router.push('/events')}>← Back</Button>
        </div>
      </div>

      {/* Layout — stack on mobile, side-by-side on lg */}
      <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <div className="flex flex-col gap-4 min-w-0">
            <SheetsSection eventId={id} sheets={sheets} />
            <RequirementsSection eventId={id} requirements={requirements} />
            <NotesSection eventId={id} notes={notes} />
            <TeamSection event={event} />
          </div>
          <div className="lg:sticky lg:top-4 lg:self-start">
            <OverviewSidebar event={event} sheets={sheets} reminders={reminders} notes={notes} onAddReminder={handleAddReminder} />
          </div>
        </div>
      </div>
    </div>
  )
}
