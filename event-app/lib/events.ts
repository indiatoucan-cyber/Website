import {
  collection, doc, addDoc, getDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Event, EventStatus } from '@/types'

type CreateEventInput = {
  name: string
  type: string
  date: Date
  venue: string
  clientName: string
  createdBy: string
}

function toDate(val: any): Date {
  if (!val) return new Date()
  if (typeof val.toDate === 'function') return val.toDate()
  return new Date(val)
}

function docToEvent(id: string, d: Record<string, any>): Event {
  return {
    id,
    name: d.name,
    type: d.type,
    date: toDate(d.date),
    venue: d.venue,
    clientName: d.clientName,
    status: d.status as EventStatus,
    createdBy: d.createdBy,
    createdAt: toDate(d.createdAt),
    assignedTeam: d.assignedTeam ?? [],
    assignedVendors: d.assignedVendors ?? [],
    totalQuote: d.totalQuote ?? 0,
  }
}

export async function createEvent(input: CreateEventInput): Promise<string> {
  // Use client timestamp instead of serverTimestamp() to avoid pending-forever issue
  const now = Timestamp.now()
  
  // Add a timeout so we fail fast instead of hanging forever
  const writePromise = addDoc(collection(db, 'events'), {
    ...input,
    date: Timestamp.fromDate(input.date),
    status: 'draft',
    createdAt: now,
    assignedTeam: [],
    assignedVendors: [],
    totalQuote: 0,
  })
  
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Firestore write timed out after 10s. Check your internet connection.')), 10000)
  )
  
  const ref = await Promise.race([writePromise, timeoutPromise])
  return ref.id
}

export async function getEvent(id: string): Promise<Event | null> {
  const snap = await getDoc(doc(db, 'events', id))
  if (!snap.exists()) return null
  return docToEvent(snap.id, snap.data())
}

export async function updateEvent(id: string, data: Partial<Event>) {
  await updateDoc(doc(db, 'events', id), data)
}

export async function deleteEvent(id: string) {
  await deleteDoc(doc(db, 'events', id))
}

export function subscribeToEvents(callback: (events: Event[]) => void) {
  const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => {
    try {
      callback(snap.docs.map((d) => docToEvent(d.id, d.data())))
    } catch (e) {
      console.error('subscribeToEvents error:', e)
      callback([])
    }
  }, (error) => {
    console.error('Firestore snapshot error:', error)
    callback([])
  })
}

export function subscribeToEvent(id: string, callback: (event: Event | null) => void) {
  return onSnapshot(doc(db, 'events', id), (snap) => {
    try {
      callback(snap.exists() ? docToEvent(snap.id, snap.data()) : null)
    } catch (e) {
      console.error('subscribeToEvent error:', e)
      callback(null)
    }
  }, (error) => {
    console.error('Firestore event snapshot error:', error)
    callback(null)
  })
}
