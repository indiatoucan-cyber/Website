'use client'
import { useRouter } from 'next/navigation'
import Badge from '@/components/ui/Badge'
import type { Event } from '@/types'

function formatDate(d: Date) {
  return { day: d.getDate(), mon: d.toLocaleString('en', { month: 'short' }) }
}

function formatCurrency(n: number) {
  if (n === 0) return '—'
  return `₹${n.toLocaleString('en-IN')}`
}

export default function EventCard({ event }: { event: Event }) {
  const router = useRouter()
  const { day, mon } = formatDate(event.date)
  const isUrgent = event.status === 'active' && event.totalQuote === 0

  return (
    <div
      onClick={() => router.push(`/events/${event.id}`)}
      className="grid items-center gap-4 rounded-2xl border px-5 py-4 cursor-pointer transition-all hover:-translate-y-0.5"
      style={{
        gridTemplateColumns: 'auto 1fr auto auto',
        background: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      {/* Date block */}
      <div
        className="text-center min-w-[52px] rounded-xl px-3 py-2 border"
        style={{
          background: isUrgent ? 'rgba(248,113,113,0.08)' : 'var(--surface-2)',
          borderColor: isUrgent ? 'rgba(248,113,113,0.2)' : 'var(--border)',
        }}
      >
        <div className="font-head font-black text-2xl leading-none" style={{ color: isUrgent ? 'var(--red)' : 'var(--text)' }}>{day}</div>
        <div className="text-xs font-body font-semibold tracking-widest uppercase mt-1" style={{ color: 'var(--text-dim)' }}>{mon}</div>
      </div>

      {/* Info */}
      <div className="min-w-0">
        <div className="text-xs font-body font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-dim)' }}>{event.type}</div>
        <div className="font-head font-black text-base tracking-tight mb-1.5 truncate">{event.name}</div>
        <div className="flex gap-4 flex-wrap">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>📍 {event.venue}</span>
          {event.clientName && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>👤 {event.clientName}</span>}
        </div>
      </div>

      {/* Avatars */}
      <div className="hidden sm:flex">
        {event.assignedTeam.slice(0, 3).map((uid, i) => (
          <div
            key={uid}
            className="w-7 h-7 rounded-full border-2 flex items-center justify-center font-head font-black text-xs"
            style={{ marginLeft: i === 0 ? 0 : -8, borderColor: 'var(--surface)', background: 'rgba(167,139,250,0.2)', color: 'var(--purple)' }}
          >
            {uid[0].toUpperCase()}
          </div>
        ))}
      </div>

      {/* Right */}
      <div className="flex flex-col items-end gap-2">
        <Badge variant={isUrgent ? 'urgent' : event.status as any} />
        <span className="font-head font-black text-sm" style={{ color: 'var(--text-muted)' }}>{formatCurrency(event.totalQuote)}</span>
      </div>
    </div>
  )
}
