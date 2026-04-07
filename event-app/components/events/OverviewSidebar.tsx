import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import ProgressTimeline from './ProgressTimeline'
import type { Event, Sheet, Reminder } from '@/types'

function daysBetween(a: Date, b: Date) {
  return Math.ceil((b.getTime() - a.getTime()) / 86400000)
}

export default function OverviewSidebar({ event, sheets, reminders, notes, onAddReminder }: {
  event: Event
  sheets: Sheet[]
  reminders: Reminder[]
  notes: { id: string }[]
  onAddReminder: () => void
}) {
  const daysAway = daysBetween(new Date(), event.date)

  const statRows = [
    { label: 'Event Date', value: event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), gold: false },
    { label: 'Days Away', value: daysAway > 0 ? `${daysAway} days` : 'Today / Past', gold: true },
    { label: 'Total Quote', value: event.totalQuote > 0 ? `₹${event.totalQuote.toLocaleString('en-IN')}` : '—', gold: true },
    { label: 'Vendors', value: `${event.assignedVendors.length} assigned`, gold: false },
    { label: 'Open Notes', value: String(notes.length), gold: false },
  ]

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader title="Overview" icon="📊" />
        <CardBody>
          {statRows.map(({ label, value, gold }) => (
            <div key={label} className="flex items-center justify-between py-2.5 border-b last:border-b-0 last:pb-0" style={{ borderColor: 'var(--border)' }}>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
              <span className="font-head font-black text-sm tracking-tight" style={{ color: gold ? 'var(--gold)' : 'var(--text)' }}>{value}</span>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Reminders" icon="🔔" action={<Button variant="add" onClick={onAddReminder}>+ Set</Button>} />
        <CardBody>
          {reminders.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No reminders set.</p>}
          {reminders.map((r) => (
            <div key={r.id} className="flex items-center justify-between py-2.5 rounded-xl px-3 mb-2 border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
              <div>
                <div className="text-xs font-medium" style={{ color: 'var(--text)' }}>{r.daysBeforeEvent} day{r.daysBeforeEvent !== 1 ? 's' : ''} before</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>
                  {r.recipients === 'all' ? 'Everyone' : r.recipients === 'team' ? 'Team only' : 'Vendors only'}
                </div>
              </div>
              <span className="font-head font-black text-xs px-2 py-0.5 rounded" style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)' }}>
                {r.scheduledDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </span>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Progress" icon="🗓" />
        <CardBody>
          <ProgressTimeline event={event} sheets={sheets} reminders={reminders} />
        </CardBody>
      </Card>
    </div>
  )
}
