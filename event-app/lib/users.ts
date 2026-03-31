import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import type { AppUser, UserRole } from '@/types'

export async function getUser(uid: string): Promise<AppUser | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  const d = snap.data()
  return { uid: snap.id, ...d, createdAt: d.createdAt.toDate() } as AppUser
}

export async function createUser(uid: string, data: Omit<AppUser, 'uid' | 'createdAt'>) {
  await setDoc(doc(db, 'users', uid), { ...data, createdAt: new Date() })
}

export async function getAllUsers(): Promise<AppUser[]> {
  const snap = await getDocs(collection(db, 'users'))
  return snap.docs.map((d) => {
    const data = d.data()
    return { uid: d.id, ...data, createdAt: data.createdAt.toDate() } as AppUser
  })
}
