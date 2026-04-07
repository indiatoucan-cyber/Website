import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from './firebase'
import { getEvent, updateEvent } from './events'
import type { Sheet } from '@/types'

function docToSheet(id: string, d: Record<string, any>): Sheet {
  return {
    id,
    fileName: d.fileName,
    fileUrl: d.fileUrl,
    fileSizeKb: d.fileSizeKb,
    quote: d.quote ?? 0,
    uploadedBy: d.uploadedBy,
    uploadedAt: d.uploadedAt.toDate(),
  }
}

export async function uploadSheet(eventId: string, file: File, quote: number, uploadedBy: string): Promise<Sheet> {
  const storageRef = ref(storage, `events/${eventId}/sheets/${Date.now()}-${file.name}`)
  await uploadBytes(storageRef, file)
  const fileUrl = await getDownloadURL(storageRef)
  const docRef = await addDoc(collection(db, 'events', eventId, 'sheets'), {
    fileName: file.name,
    fileUrl,
    fileSizeKb: Math.round(file.size / 1024),
    quote,
    uploadedBy,
    uploadedAt: serverTimestamp(),
  })
  // Update totalQuote on parent event
  const event = await getEvent(eventId)
  if (event && quote > 0) {
    await updateEvent(eventId, { totalQuote: event.totalQuote + quote })
  }
  return {
    id: docRef.id,
    fileName: file.name,
    fileUrl,
    fileSizeKb: Math.round(file.size / 1024),
    quote,
    uploadedBy,
    uploadedAt: new Date(),
  }
}

export function subscribeToSheets(eventId: string, callback: (sheets: Sheet[]) => void) {
  return onSnapshot(collection(db, 'events', eventId, 'sheets'), (snap) => {
    callback(snap.docs.map((d) => docToSheet(d.id, d.data())))
  })
}
