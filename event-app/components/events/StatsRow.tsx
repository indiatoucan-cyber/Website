import type { Event } from '@/types'

export default function StatsRow({ events }: { events: Event[] }) {
  const activeCount = events.filter((e) => e.status === 'active').length
  const totalQuote = events.reduce((sum, e) => sum + e.totalQuote, 0)
  const formattedQuote = totalQuote >= 100000
    ? `₹${(totalQuote / 100000).toFixed(1)}L`
    : `₹${totalQuote.toLocaleString('en-IN')}`

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {[
        { num: events.length, label: 'Total Events', color: 'var(--text)' },
        { num: activeCount, label: 'Active', color: 'var(--green)' },
        { num: formattedQuote, label: 'Total Quoted', color: 'var(--gold)' },
        { num: 0, label: 'Reminders Pending', color: 'var(--text)' },
      ].map(({ num, label, color }) => (
        <div key={label} className="rounded-xl border p-4" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="font-head font-black text-3xl tracking-tighter" style={{ color }}>{num}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
        </div>
      ))}
    </div>
  )
}
