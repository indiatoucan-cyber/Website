import {
  collection, doc, addDoc, getDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, serverTimestamp, Timestamp,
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

function docToEvent(id: string, d: Record<string, any>): Event {
  return {
    id,
    name: d.name,
    type: d.type,
    date: d.date.toDate(),
    venue: d.venue,
    clientName: d.clientName,
    status: d.status as EventStatus,
    createdBy: d.createdBy,
    createdAt: d.createdAt.toDate(),
    assignedTeam: d.assignedTeam ?? [],
    assignedVendors: d.assignedVendors ?? [],
    totalQuote: d.totalQuote ?? 0,
  }
}

export async function createEvent(input: CreateEventInput): Promise<string> {
  const ref = await addDoc(collection(db, 'events'), {
    ...input,
    date: Timestamp.fromDate(input.date),
    status: 'draft',
    assignedTeam: [],
    assignedVendors: [],
    totalQuote: 0,
    createdAt: serverTimestamp(),
  })
  return ref.id
}

export async function getEvent(id: string): Promise<Event | null> {
  const snap = await getDoc(doc(db, 'events', id))
  if (!snap.exists()) return null
  return docToEvent(snap.id, snap.data())
}

export async function updateEvent(id: string, data: Partial<Omit<Event, 'id' | 'createdAt' | 'createdBy'>>) {
  const payload: Record<string, any> = { ...data }
  if (data.date) payload.date = Timestamp.fromDate(data.date)
  await updateDoc(doc(db, 'events', id), payload)
}

export async function deleteEvent(id: string) {
  await deleteDoc(doc(db, 'events', id))
}

export function subscribeToEvents(callback: (events: Event[]) => void) {
  const q = query(collection(db, 'events'), orderBy('date', 'asc'))
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => docToEvent(d.id, d.data())))
  })
}

export function subscribeToEvent(id: string, callback: (event: Event | null) => void) {
  return onSnapshot(doc(db, 'events', id), (snap) => {
    callback(snap.exists() ? docToEvent(snap.id, snap.data()) : null)
  })
}
