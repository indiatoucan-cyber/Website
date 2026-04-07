import { collection, addDoc, deleteDoc, doc, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Note } from '@/types'

function docToNote(id: string, d: Record<string, any>): Note {
  return {
    id,
    body: d.body,
    addedBy: d.addedBy,
    addedByName: d.addedByName,
    addedAt: d.addedAt.toDate(),
  }
}

export async function addNote(
  eventId: string,
  data: { body: string; addedBy: string; addedByName: string }
) {
  await addDoc(collection(db, 'events', eventId, 'notes'), { ...data, addedAt: serverTimestamp() })
}

export async function deleteNote(eventId: string, noteId: string) {
  await deleteDoc(doc(db, 'events', eventId, 'notes', noteId))
}

export function subscribeToNotes(eventId: string, callback: (notes: Note[]) => void) {
  return onSnapshot(collection(db, 'events', eventId, 'notes'), (snap) => {
    callback(snap.docs.map((d) => docToNote(d.id, d.data())))
  })
}
