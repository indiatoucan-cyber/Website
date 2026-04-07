import * as admin from 'firebase-admin'
import * as nodemailer from 'nodemailer'

export async function sendDueReminders(secrets: { gmailUser: string; gmailPass: string }) {
  const db = admin.firestore()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: secrets.gmailUser, pass: secrets.gmailPass },
  })

  const eventsSnap = await db.collection('events').get()

  for (const eventDoc of eventsSnap.docs) {
    const event = eventDoc.data()
    const remindersSnap = await db
      .collection('events').doc(eventDoc.id)
      .collection('reminders')
      .where('sent', '==', false)
      .get()

    for (const reminderDoc of remindersSnap.docs) {
      const reminder = reminderDoc.data()
      const scheduledDate: Date = reminder.scheduledDate.toDate()
      scheduledDate.setHours(0, 0, 0, 0)

      if (scheduledDate >= today && scheduledDate < tomorrow) {
        const recipientUids: string[] =
          reminder.recipients === 'all'
            ? [...(event.assignedTeam ?? []), ...(event.assignedVendors ?? [])]
            : reminder.recipients === 'team'
            ? event.assignedTeam ?? []
            : event.assignedVendors ?? []

        const emails: string[] = []
        for (const uid of recipientUids) {
          const userDoc = await db.collection('users').doc(uid).get()
          if (userDoc.exists && userDoc.data()?.email) {
            emails.push(userDoc.data()!.email as string)
          }
        }

        if (emails.length === 0) continue

        const eventDateStr = event.date.toDate().toLocaleDateString('en-IN', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        })
        const subject = `Reminder: ${event.name} is on ${eventDateStr}`
        const html = `
          <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
            <h2 style="margin-bottom: 8px;">${event.name}</h2>
            <p><strong>Date:</strong> ${eventDateStr}</p>
            <p><strong>Venue:</strong> ${event.venue}</p>
            ${event.clientName ? `<p><strong>Client:</strong> ${event.clientName}</p>` : ''}
            <p>This is a <strong>${reminder.daysBeforeEvent}-day reminder</strong> for the above event.</p>
            <p>Please review your responsibilities and confirm you are ready.</p>
            <hr style="margin: 24px 0; border: none; border-top: 1px solid #eee;" />
            <p style="color: #888; font-size: 12px;">Sent by ToucanEvents — Toucan India</p>
          </div>
        `

        await transporter.sendMail({
          from: `ToucanEvents <${secrets.gmailUser}>`,
          to: emails.join(','),
          subject,
          html,
        })
        await reminderDoc.ref.update({
          sent: true,
          sentAt: admin.firestore.FieldValue.serverTimestamp(),
        })
      }
    }
  }
}
