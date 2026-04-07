import { collection, addDoc, onSnapshot, serverTimestamp, Timestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Reminder, ReminderRecipients } from '@/types'

function docToReminder(id: string, d: Record<string, any>): Reminder {
  return {
    id,
    daysBeforeEvent: d.daysBeforeEvent,
    recipients: d.recipients as ReminderRecipients,
    scheduledDate: d.scheduledDate.toDate(),
    sent: d.sent,
    sentAt: d.sentAt?.toDate() ?? null,
  }
}

export async function addReminder(
  eventId: string,
  eventDate: Date,
  data: { daysBeforeEvent: number; recipients: ReminderRecipients }
) {
  const scheduledDate = new Date(eventDate)
  scheduledDate.setDate(scheduledDate.getDate() - data.daysBeforeEvent)
  await addDoc(collection(db, 'events', eventId, 'reminders'), {
    ...data,
    scheduledDate: Timestamp.fromDate(scheduledDate),
    sent: false,
    sentAt: null,
    addedAt: serverTimestamp(),
  })
}

export function subscribeToReminders(eventId: string, callback: (reminders: Reminder[]) => void) {
  return onSnapshot(collection(db, 'events', eventId, 'reminders'), (snap) => {
    callback(snap.docs.map((d) => docToReminder(d.id, d.data())))
  })
}
