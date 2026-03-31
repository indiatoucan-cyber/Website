import { type ReactNode, type CSSProperties } from 'react'

type Variant = 'primary' | 'ghost' | 'add'

export default function Button({
  children,
  variant = 'ghost',
  onClick,
  disabled,
  type = 'button',
}: {
  children: ReactNode
  variant?: Variant
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit'
}) {
  const base = 'font-head font-black text-sm tracking-tight rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'

  const variantStyles: Record<Variant, CSSProperties> = {
    primary: { background: 'var(--gold)', color: '#0a0a0f', padding: '12px 22px' },
    ghost:   { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '12px 18px' },
    add:     { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '10px 14px', fontSize: '12px', minHeight: '44px' },
  }

  return (
    <button type={type} className={base} style={variantStyles[variant]} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
