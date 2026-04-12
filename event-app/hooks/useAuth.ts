'use client'
import { useState, useEffect } from 'react'
import { User } from 'firebase/auth'
import { onAuthChange } from '@/lib/auth'
import { getUser } from '@/lib/users'
import type { AppUser } from '@/types'

export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<User | null | undefined>(undefined)
  const [appUser, setAppUser] = useState<AppUser | null | undefined>(undefined)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuthChange(async (user) => {
      setFirebaseUser(user)
      if (user) {
        try {
          const profile = await getUser(user.uid)
          setAppUser(profile)
        } catch (e) {
          console.error('getUser failed:', e)
          setAppUser(null)
        }
      } else {
        setAppUser(null)
      }
      setLoading(false)
    })
  }, [])

  return { firebaseUser, appUser, loading, isAdmin: appUser?.role === 'admin' }
}
