import { createEvent, getEvent, updateEvent, deleteEvent } from '@/lib/events'
import type { Event } from '@/types'

jest.mock('@/lib/firebase', () => ({
  db: {},
}))
jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(() => ({ id: 'mock-id' })),
  addDoc: jest.fn(async () => ({ id: 'event-123' })),
  getDoc: jest.fn(async () => ({
    exists: () => true,
    id: 'event-123',
    data: () => ({
      name: 'Test Event',
      type: 'wedding',
      date: { toDate: () => new Date('2026-04-12') },
      venue: 'Grand Ballroom',
      clientName: 'Test Client',
      status: 'active',
      createdBy: 'uid-1',
      createdAt: { toDate: () => new Date() },
      assignedTeam: [],
      assignedVendors: [],
      totalQuote: 0,
    }),
  })),
  updateDoc: jest.fn(async () => {}),
  deleteDoc: jest.fn(async () => {}),
  query: jest.fn(),
  where: jest.fn(),
  orderBy: jest.fn(),
  onSnapshot: jest.fn(),
  serverTimestamp: jest.fn(() => new Date()),
  Timestamp: { fromDate: jest.fn((d) => d) },
}))

describe('events lib', () => {
  it('createEvent returns the new event id', async () => {
    const id = await createEvent({
      name: 'Test Event',
      type: 'wedding',
      date: new Date('2026-04-12'),
      venue: 'Grand Ballroom',
      clientName: 'Test Client',
      createdBy: 'uid-1',
    })
    expect(id).toBe('event-123')
  })

  it('getEvent returns a typed Event object', async () => {
    const event = await getEvent('event-123')
    expect(event?.name).toBe('Test Event')
    expect(event?.date).toBeInstanceOf(Date)
  })
})
