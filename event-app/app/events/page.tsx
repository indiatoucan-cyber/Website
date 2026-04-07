'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StatsRow from '@/components/events/StatsRow'
import FilterTabs from '@/components/events/FilterTabs'
import EventCard from '@/components/events/EventCard'
import Button from '@/components/ui/Button'
import { useEvents } from '@/hooks/useEvents'
import type { EventStatus } from '@/types'

type Filter = 'all' | EventStatus

export default function DashboardPage() {
  const router = useRouter()
  const { events, loading } = useEvents()
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const filtered = events.filter((e) => {
    if (filter !== 'all' && e.status !== filter) return false
    if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-20">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pt-8 pb-6">
          <div>
            <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>
              — Dashboard
            </p>
            <h1 className="font-head font-black text-3xl md:text-4xl tracking-tighter">All Events</h1>
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            <input
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm w-44 outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
            <Button variant="primary" onClick={() => router.push('/events/new')}>+ New Event</Button>
          </div>
        </div>

        <StatsRow events={events} />

        <div className="my-5">
          <FilterTabs active={filter} onChange={setFilter} />
        </div>

        {loading ? (
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Loading events...</p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-head font-black text-xl mb-2" style={{ color: 'var(--text-dim)' }}>No events found</p>
            <p className="text-sm mb-6" style={{ color: 'var(--text-dim)' }}>Create your first event to get started.</p>
            <Button variant="primary" onClick={() => router.push('/events/new')}>+ New Event</Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filtered.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  )
}
