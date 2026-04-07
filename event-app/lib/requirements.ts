import { collection, addDoc, deleteDoc, doc, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Requirement, RequirementStatus } from '@/types'

function docToReq(id: string, d: Record<string, any>): Requirement {
  return {
    id,
    text: d.text,
    subtext: d.subtext ?? '',
    status: d.status as RequirementStatus,
    addedBy: d.addedBy,
    addedAt: d.addedAt.toDate(),
  }
}

export async function addRequirement(
  eventId: string,
  data: { text: string; subtext: string; status: RequirementStatus; addedBy: string }
) {
  await addDoc(collection(db, 'events', eventId, 'requirements'), { ...data, addedAt: serverTimestamp() })
}

export async function deleteRequirement(eventId: string, reqId: string) {
  await deleteDoc(doc(db, 'events', eventId, 'requirements', reqId))
}

export function subscribeToRequirements(eventId: string, callback: (reqs: Requirement[]) => void) {
  return onSnapshot(collection(db, 'events', eventId, 'requirements'), (snap) => {
    callback(snap.docs.map((d) => docToReq(d.id, d.data())))
  })
}
