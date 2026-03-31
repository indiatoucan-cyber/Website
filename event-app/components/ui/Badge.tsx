import { type CSSProperties } from 'react'

type Variant = 'active' | 'upcoming' | 'draft' | 'urgent' | 'completed'

const styles: Record<Variant, CSSProperties> = {
  active:    { background: 'var(--green-dim)', border: '1px solid rgba(74,222,128,0.25)', color: 'var(--green)' },
  upcoming:  { background: 'var(--gold-dim)',  border: '1px solid var(--gold-border)',    color: 'var(--gold)' },
  draft:     { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',   color: 'var(--text-dim)' },
  urgent:    { background: 'var(--red-dim)',   border: '1px solid rgba(248,113,113,0.25)',color: 'var(--red)' },
  completed: { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',   color: 'var(--text-muted)' },
}

export default function Badge({ variant, label }: { variant: Variant; label?: string }) {
  return (
    <span
      className="font-head font-black text-xs px-2.5 py-1 rounded-full"
      style={styles[variant]}
    >
      {label ?? variant.charAt(0).toUpperCase() + variant.slice(1)}
    </span>
  )
}
