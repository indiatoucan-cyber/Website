'use client'
import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { getAllUsers, createUser } from '@/lib/users'
import { auth } from '@/lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import type { AppUser, UserRole } from '@/types'

export default function UsersPage() {
  const { isAdmin } = useAuth()
  const [users, setUsers] = useState<AppUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllUsers().then((u) => { setUsers(u); setLoading(false) })
  }, [])

  async function handleAddUser() {
    const name = prompt('Full name:')
    if (!name) return
    const email = prompt('Email address:')
    if (!email) return
    const password = prompt('Temporary password (min 6 chars):')
    if (!password) return
    const roleInput = prompt('Role: admin / team / vendor') ?? 'team'
    const role: UserRole = ['admin', 'team', 'vendor'].includes(roleInput) ? (roleInput as UserRole) : 'team'

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await createUser(cred.user.uid, { name, email, role })
      setUsers((prev) => [...prev, { uid: cred.user.uid, name, email, role, createdAt: new Date() }])
      alert(`User ${name} created successfully.`)
    } catch (e: any) {
      alert(`Error: ${e.message}`)
    }
  }

  if (!isAdmin) {
    return (
      <div style={{ background: 'var(--bg)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Access denied. Admin only.</p>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>— Admin</p>
            <h1 className="font-head font-black text-3xl tracking-tighter">Team & Users</h1>
          </div>
          <Button variant="primary" onClick={handleAddUser}>+ Add User</Button>
        </div>

        {loading ? (
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Loading...</p>
        ) : users.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--text-dim)' }}>No users yet.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {users.map((user) => (
              <div key={user.uid} className="flex items-center justify-between px-5 py-4 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-head font-black text-sm flex-shrink-0" style={{ background: 'var(--gold-dim)', color: 'var(--gold)', border: '1px solid var(--gold-border)' }}>
                    {user.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="font-head font-black text-sm tracking-tight truncate">{user.name}</div>
                    <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user.email}</div>
                  </div>
                </div>
                <Badge
                  variant={user.role === 'admin' ? 'active' : user.role === 'team' ? 'upcoming' : 'draft'}
                  label={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
