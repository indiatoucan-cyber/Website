import * as functions from 'firebase-functions/v2'
import * as admin from 'firebase-admin'
import { sendDueReminders } from './sendReminders'

admin.initializeApp()

// Runs daily at 8am IST (2:30am UTC)
export const dailyReminders = functions.scheduler.onSchedule(
  {
    schedule: 'every day 02:30',
    timeZone: 'UTC',
    secrets: ['GMAIL_USER', 'GMAIL_PASS'],
  },
  async () => {
    const gmailUser = process.env.GMAIL_USER!
    const gmailPass = process.env.GMAIL_PASS!
    await sendDueReminders({ gmailUser, gmailPass })
  }
)

// Manual HTTP callable trigger
export const triggerReminder = functions.https.onCall(
  { secrets: ['GMAIL_USER', 'GMAIL_PASS'] },
  async (request) => {
    if (!request.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'Must be signed in.')
    }
    const gmailUser = process.env.GMAIL_USER!
    const gmailPass = process.env.GMAIL_PASS!
    await sendDueReminders({ gmailUser, gmailPass })
    return { success: true }
  }
)
