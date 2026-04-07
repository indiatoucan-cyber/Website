import type { Event, Sheet, Requirement, Reminder } from '@/types'

export default function VendorEventView({ event, sheets, requirements, reminders }: {
  event: Event
  sheets: Sheet[]
  requirements: Requirement[]
  reminders: Reminder[]
}) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 16px' }}>
      <div className="max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>— Vendor View</p>
        <h1 className="font-head font-black text-3xl tracking-tighter mb-1">{event.name}</h1>
        <div className="flex flex-wrap gap-4 mb-10" style={{ color: 'var(--text-muted)' }}>
          <span className="text-sm">📅 {event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="text-sm">📍 {event.venue}</span>
        </div>

        {/* Sheets */}
        <div className="mb-8">
          <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Your Sheet & Quote</h2>
          {sheets.length === 0
            ? <p className="text-sm" style={{ color: 'var(--text-dim)' }}>No sheet uploaded yet.</p>
            : sheets.map((s) => (
              <a key={s.id} href={s.fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-4 py-3 rounded-xl border mb-2 hover:opacity-80 transition-opacity" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <span className="text-sm" style={{ color: 'var(--text)' }}>📎 {s.fileName}</span>
                {s.quote > 0 && <span className="font-head font-black text-sm" style={{ color: 'var(--gold)' }}>₹{s.quote.toLocaleString('en-IN')}</span>}
              </a>
            ))}
        </div>

        {/* Requirements */}
        {requirements.length > 0 && (
          <div className="mb-8">
            <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Requirements</h2>
            {requirements.map((r) => (
              <div key={r.id} className="flex items-start gap-3 px-4 py-3 rounded-xl border mb-2" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: r.status === 'confirmed' ? 'var(--purple)' : 'var(--gold)' }} />
                <div>
                  <div className="text-sm" style={{ color: 'var(--text)' }}>{r.text}</div>
                  {r.subtext && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{r.subtext}</div>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reminders */}
        {reminders.length > 0 && (
          <div>
            <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Upcoming Reminders</h2>
            {reminders.filter((r) => !r.sent).map((r) => (
              <div key={r.id} className="flex items-center justify-between px-4 py-3 rounded-xl border mb-2" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <span className="text-sm" style={{ color: 'var(--text)' }}>📧 {r.daysBeforeEvent} day{r.daysBeforeEvent !== 1 ? 's' : ''} before event</span>
                <span className="text-xs font-head font-black" style={{ color: 'var(--text-muted)' }}>{r.scheduledDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
