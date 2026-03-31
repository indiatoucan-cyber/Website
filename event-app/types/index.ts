export type UserRole = 'admin' | 'team' | 'vendor'

export interface AppUser {
  uid: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}

export type EventStatus = 'draft' | 'active' | 'upcoming' | 'completed'

export interface Event {
  id: string
  name: string
  type: string
  date: Date
  venue: string
  clientName: string
  status: EventStatus
  createdBy: string
  createdAt: Date
  assignedTeam: string[]
  assignedVendors: string[]
  totalQuote: number
}

export interface Sheet {
  id: string
  fileName: string
  fileUrl: string
  fileSizeKb: number
  quote: number
  uploadedBy: string
  uploadedAt: Date
}

export type RequirementStatus = 'confirmed' | 'pending'

export interface Requirement {
  id: string
  text: string
  subtext: string
  status: RequirementStatus
  addedBy: string
  addedAt: Date
}

export interface Note {
  id: string
  body: string
  addedBy: string
  addedByName: string
  addedAt: Date
}

export type ReminderRecipients = 'all' | 'team' | 'vendors'

export interface Reminder {
  id: string
  daysBeforeEvent: number
  recipients: ReminderRecipients
  scheduledDate: Date
  sent: boolean
  sentAt: Date | null
}
