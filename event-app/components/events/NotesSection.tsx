'use client'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { addNote } from '@/lib/notes'
import { useAuth } from '@/hooks/useAuth'
import type { Note } from '@/types'

export default function NotesSection({ eventId, notes }: { eventId: string; notes: Note[] }) {
  const { firebaseUser, appUser } = useAuth()

  async function handleAdd() {
    const body = prompt('Add a client note:')
    if (!body || !firebaseUser || !appUser) return
    await addNote(eventId, { body, addedBy: firebaseUser.uid, addedByName: appUser.name })
  }

  return (
    <Card>
      <CardHeader title="Client Notes & Additions" icon="📝" action={<Button variant="add" onClick={handleAdd}>+ Add Note</Button>} />
      <CardBody>
        {notes.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No notes yet.</p>}
        {notes.map((note) => (
          <div key={note.id} className="relative px-4 py-3 rounded-xl border mb-2 last:mb-0" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', paddingLeft: 17 }}>
            <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl" style={{ background: 'linear-gradient(180deg, var(--gold), rgba(232,184,109,0.1))' }} />
            <div className="text-sm" style={{ color: 'var(--text)' }}>{note.body}</div>
            <div className="text-xs mt-1.5" style={{ color: 'var(--text-dim)' }}>
              Added by {note.addedByName} · {note.addedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
