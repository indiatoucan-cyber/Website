'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { User } from 'firebase/auth'
import Button from '@/components/ui/Button'
import { createEvent } from '@/lib/events'
import { auth } from '@/lib/firebase'
import { onAuthChange } from '@/lib/auth'

const EVENT_TYPES = ['Wedding', 'Corporate', 'Birthday', 'Concert', 'Conference', 'Other']

export default function NewEventPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'Wedding', date: '', venue: '', clientName: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [debugMsg, setDebugMsg] = useState('')

  useEffect(() => {
    // Resolve auth on mount
    const unsub = onAuthChange((user) => {
      setCurrentUser(user)
      setAuthReady(true)
      setDebugMsg(user ? 'Auth ready: ' + user.uid.slice(0, 8) : 'Auth ready: not logged in')
      unsub()
    })
    return () => unsub()
  }, [])

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const user = auth.currentUser || currentUser
    setDebugMsg('Submitting... user=' + (user ? user.uid.slice(0,8) : 'null') + ' authReady=' + authReady)

    if (!user) {
      setError('Not authenticated (user is null). Please log out and log in again.')
      setLoading(false)
      return
    }

    setError('')
    setLoading(true)

    try {
      setDebugMsg('Calling createEvent...')
      const id = await createEvent({
        name: form.name,
        type: form.type.toLowerCase(),
        date: new Date(form.date),
        venue: form.venue,
        clientName: form.clientName,
        createdBy: user.uid,
      })
      setDebugMsg('Created! id=' + id + ' — redirecting...')
      router.push('/events')
    } catch (err: any) {
      console.error('createEvent error:', err)
      setError('Error: ' + (err?.message || err?.code || JSON.stringify(err)))
      setDebugMsg('createEvent threw: ' + (err?.message || err?.code || 'unknown'))
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    borderRadius: 10,
    padding: '10px 14px',
    fontSize: 14,
    fontFamily: 'Instrument Sans, sans-serif',
    width: '100%',
    outline: 'none',
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="max-w-xl mx-auto px-4 md:px-8 py-10">
        <button
          onClick={() => router.push('/events')}
          className="text-sm mb-8 transition-colors"
          style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ← All Events
        </button>
        <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>— New Event</p>
        <h1 className="font-head font-black text-3xl tracking-tighter mb-8">Create Event</h1>

        {/* Debug panel */}
        {debugMsg && (
          <div style={{ background: '#1a1a2e', border: '1px solid #444', borderRadius: 8, padding: '8px 12px', marginBottom: 16, fontSize: 12, fontFamily: 'monospace', color: '#7dd3fc' }}>
            DEBUG: {debugMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Name *</label>
            <input required style={inputStyle} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Sharma Wedding Reception" />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Type *</label>
            <select required style={{ ...inputStyle, cursor: 'pointer' }} value={form.type} onChange={(e) => set('type', e.target.value)}>
              {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Date *</label>
            <input required type="date" style={inputStyle} value={form.date} onChange={(e) => set('date', e.target.value)} />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Venue *</label>
            <input required style={inputStyle} value={form.venue} onChange={(e) => set('venue', e.target.value)} placeholder="e.g. The Grand Ballroom, Mumbai" />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Client Name</label>
            <input style={inputStyle} value={form.clientName} onChange={(e) => set('clientName', e.target.value)} placeholder="e.g. Mr. & Mrs. Sharma" />
          </div>
          {error && <p className="text-sm font-semibold" style={{ color: 'red', background: '#2d0000', padding: '8px 12px', borderRadius: 8 }}>{error}</p>}
          <div className="flex gap-3 pt-2">
            <Button variant="primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Event'}</Button>
            <Button variant="ghost" onClick={() => router.push('/events')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
