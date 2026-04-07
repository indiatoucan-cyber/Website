import type { EventStatus } from '@/types'

type Filter = 'all' | EventStatus

export default function FilterTabs({ active, onChange }: { active: Filter; onChange: (f: Filter) => void }) {
  const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'draft', label: 'Draft' },
    { value: 'completed', label: 'Completed' },
  ]

  return (
    <div className="flex gap-1.5 flex-wrap">
      {tabs.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className="font-head font-bold text-xs px-4 py-1.5 rounded-lg border transition-all"
          style={{
            background: active === value ? 'var(--gold-dim)' : 'transparent',
            borderColor: active === value ? 'var(--gold-border)' : 'var(--border)',
            color: active === value ? 'var(--gold)' : 'var(--text-muted)',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
