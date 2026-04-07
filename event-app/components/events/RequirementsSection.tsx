'use client'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { addRequirement } from '@/lib/requirements'
import { useAuth } from '@/hooks/useAuth'
import type { Requirement } from '@/types'

export default function RequirementsSection({ eventId, requirements }: { eventId: string; requirements: Requirement[] }) {
  const { firebaseUser } = useAuth()

  async function handleAdd() {
    const text = prompt('Requirement (e.g. DJ Arjun — 2× CDJs + mixer):')
    if (!text || !firebaseUser) return
    const subtext = prompt('Details / subtext (optional):') ?? ''
    const statusInput = prompt('Status: confirmed / pending') ?? 'pending'
    const status = statusInput === 'confirmed' ? 'confirmed' : 'pending'
    await addRequirement(eventId, { text, subtext, status, addedBy: firebaseUser.uid })
  }

  const dotColor = { confirmed: 'var(--purple)', pending: 'var(--gold)' }
  const dotShadow = { confirmed: '0 0 8px rgba(167,139,250,0.5)', pending: '0 0 8px rgba(232,184,109,0.4)' }

  return (
    <Card>
      <CardHeader title="Artists & Special Requirements" icon="🎤" action={<Button variant="add" onClick={handleAdd}>+ Add</Button>} />
      <CardBody>
        {requirements.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No requirements added yet.</p>}
        {requirements.map((req) => (
          <div key={req.id} className="flex items-start gap-3 px-3.5 py-3 rounded-xl border mb-2 last:mb-0" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
            <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: dotColor[req.status], boxShadow: dotShadow[req.status] }} />
            <div>
              <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{req.text}</div>
              {req.subtext && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{req.subtext}</div>}
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
