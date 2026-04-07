import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import type { Event } from '@/types'

export default function TeamSection({ event }: { event: Event }) {
  const allIds = [
    ...event.assignedTeam.map((uid) => ({ uid, role: 'Team' as const })),
    ...event.assignedVendors.map((uid) => ({ uid, role: 'Vendor' as const })),
  ]

  return (
    <Card>
      <CardHeader title="Team & Vendors Assigned" icon="👥" action={<Button variant="add">+ Assign</Button>} />
      <CardBody>
        {allIds.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No one assigned yet.</p>}
        <div className="flex flex-wrap gap-2">
          {allIds.map(({ uid, role }) => (
            <div key={uid} className="flex items-center gap-2 px-3 py-1.5 rounded-full border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center font-head font-black text-xs"
                style={{ background: role === 'Team' ? 'rgba(167,139,250,0.2)' : 'var(--gold-dim)', color: role === 'Team' ? 'var(--purple)' : 'var(--gold)' }}
              >
                {uid[0].toUpperCase()}
              </div>
              <span className="text-xs" style={{ color: 'var(--text)' }}>{uid}</span>
              <span className="text-xs" style={{ color: 'var(--text-dim)' }}>{role}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
