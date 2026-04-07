import type { Event, Sheet, Reminder } from '@/types'

type Step = { label: string; date?: string; state: 'done' | 'next' | 'pending' }

export default function ProgressTimeline({ event, sheets, reminders }: { event: Event; sheets: Sheet[]; reminders: Reminder[] }) {
  const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  const sortedReminders = [...reminders].sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime())

  const steps: Step[] = [
    { label: 'Event Created', date: fmt(event.createdAt), state: 'done' },
    { label: 'Sheet Uploaded', date: sheets[0] ? fmt(sheets[0].uploadedAt) : undefined, state: sheets.length > 0 ? 'done' : 'pending' },
    ...sortedReminders.map((r, i) => ({
      label: `${r.daysBeforeEvent}-Day Reminder`,
      date: fmt(r.scheduledDate),
      state: (r.sent ? 'done' : i === 0 && !r.sent ? 'next' : 'pending') as Step['state'],
    })),
    { label: 'Event Day', date: fmt(event.date), state: new Date() >= event.date ? 'done' : 'pending' },
  ]

  const dotColor: Record<Step['state'], string> = { done: 'var(--green)', next: 'var(--gold)', pending: 'transparent' }
  const dotBorder: Record<Step['state'], string> = { done: 'var(--green)', next: 'var(--gold)', pending: 'var(--border-hover)' }
  const dotShadow: Record<Step['state'], string> = { done: '0 0 6px rgba(74,222,128,0.4)', next: '0 0 6px rgba(232,184,109,0.4)', pending: 'none' }

  return (
    <div className="flex flex-col">
      {steps.map((step, i) => (
        <div key={`${step.label}-${i}`} className="flex gap-3.5" style={{ paddingBottom: i < steps.length - 1 ? 16 : 0 }}>
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full border-2 flex-shrink-0" style={{ background: dotColor[step.state], borderColor: dotBorder[step.state], boxShadow: dotShadow[step.state] }} />
            {i < steps.length - 1 && <div className="w-px flex-1 mt-1" style={{ background: 'var(--border)', minHeight: 16 }} />}
          </div>
          <div>
            <div className="text-xs font-body font-medium" style={{ color: 'var(--text)' }}>{step.label}</div>
            {step.date && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{step.date}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
