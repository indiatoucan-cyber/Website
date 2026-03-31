import { type ReactNode } from 'react'

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden ${className ?? ''}`}
      style={{
        background: 'var(--surface)',
        borderColor: 'var(--border)',
        transition: 'border-color 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, icon, action }: { title: string; icon: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center gap-2 font-head font-black text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
          style={{ background: 'var(--gold-dim)', border: '1px solid var(--gold-border)' }}
        >
          {icon}
        </span>
        {title}
      </div>
      {action}
    </div>
  )
}

export function CardBody({ children }: { children: ReactNode }) {
  return <div className="p-5">{children}</div>
}
