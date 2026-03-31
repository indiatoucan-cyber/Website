'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signOut } from '@/lib/auth'
import { useAuth } from '@/hooks/useAuth'

const navLinks = [
  { label: 'Events', href: '/events' },
  { label: 'Team', href: '/events/admin/users' },
]

export default function Topbar({ active }: { active: string }) {
  const router = useRouter()
  const { appUser } = useAuth()

  async function handleSignOut() {
    await signOut()
    router.push('/login')
  }

  return (
    <nav
      className="flex items-center justify-between px-4 md:px-8 py-4 border-b sticky top-0 z-50"
      style={{ background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(14px)', borderColor: 'var(--border)' }}
    >
      <span className="font-head font-black text-lg tracking-tight">
        Toucan<span style={{ color: 'var(--gold)' }}>Events</span>
      </span>

      <div className="hidden md:flex gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active === link.label ? 'page' : undefined}
            className="font-head font-bold text-sm px-4 py-1.5 rounded-lg transition-all no-underline"
            style={{
              color: active === link.label ? 'var(--text)' : 'var(--text-muted)',
              background: active === link.label ? 'rgba(255,255,255,0.07)' : 'transparent',
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <button
        onClick={handleSignOut}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm transition-all"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)', background: 'var(--surface)' }}
      >
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center font-head font-black text-xs"
          style={{ background: 'var(--gold-dim)', color: 'var(--gold)', border: '1px solid var(--gold-border)' }}
        >
          {appUser?.name?.[0]?.toUpperCase() ?? 'A'}
        </span>
        <span className="hidden sm:inline">{appUser?.name ?? 'Admin'}</span>
      </button>
    </nav>
  )
}
