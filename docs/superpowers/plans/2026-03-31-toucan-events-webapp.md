# Toucan Events Webapp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full-stack event management web app at `toucanindia.in/event` for Toucan India's internal team, with role-based access for Admin, Team, and Vendor users.

**Architecture:** Next.js App Router with Firebase (Auth + Firestore + Storage) for backend services. Email reminders are sent via Gmail SMTP through a Firebase Cloud Function that runs daily. Vendor access is enforced by Firestore security rules.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Firebase 10, Tailwind CSS, nodemailer (Gmail SMTP), Jest + React Testing Library, Firebase Emulator Suite.

**Spec:** `docs/superpowers/specs/2026-03-31-toucan-events-webapp-design.md`

---

## File Map

```
event-app/                          ← Next.js project root (inside Website repo)
├── app/
│   ├── layout.tsx                  ← Root layout (fonts, global CSS)
│   ├── globals.css                 ← Design tokens + global styles
│   ├── login/
│   │   └── page.tsx                ← Sign-in page
│   ├── page.tsx                    ← Redirect → /events
│   └── events/
│       ├── layout.tsx              ← Auth guard + topbar
│       ├── page.tsx                ← Dashboard (event list)
│       ├── new/
│       │   └── page.tsx            ← Create event form
│       ├── [id]/
│       │   ├── page.tsx            ← Event detail (admin/team)
│       │   └── vendor/
│       │       └── page.tsx        ← Vendor read-only view
│       └── admin/
│           └── users/
│               └── page.tsx        ← Admin user management
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│   ├── layout/
│   │   └── Topbar.tsx
│   ├── events/
│   │   ├── EventCard.tsx           ← Single event row on dashboard
│   │   ├── StatsRow.tsx            ← 4-stat summary cards
│   │   ├── FilterTabs.tsx          ← All/Active/Upcoming/Draft/Completed
│   │   ├── SheetsSection.tsx       ← Upload + list vendor sheets
│   │   ├── RequirementsSection.tsx ← Artists & requirements list
│   │   ├── NotesSection.tsx        ← Client notes list
│   │   ├── TeamSection.tsx         ← Assigned team/vendor pills
│   │   ├── OverviewSidebar.tsx     ← Stats + reminders + timeline (reminders inline)
│   │   └── ProgressTimeline.tsx    ← Event progress steps
│   └── vendor/
│       └── VendorEventView.tsx     ← Read-only event view
├── lib/
│   ├── firebase.ts                 ← Firebase app init (singleton)
│   ├── auth.ts                     ← Auth helpers (signIn, signOut, getUser)
│   ├── events.ts                   ← Firestore CRUD for events
│   ├── sheets.ts                   ← Firestore + Storage for sheets
│   ├── requirements.ts             ← Firestore CRUD for requirements
│   ├── notes.ts                    ← Firestore CRUD for notes
│   ├── reminders.ts                ← Firestore CRUD for reminders
│   └── users.ts                    ← Firestore CRUD for users
├── hooks/
│   ├── useAuth.ts                  ← Auth state + role
│   ├── useEvents.ts                ← Realtime events list
│   └── useEvent.ts                 ← Realtime single event + subcollections
├── types/
│   └── index.ts                    ← All shared TypeScript types
├── functions/                      ← Firebase Cloud Functions
│   ├── src/
│   │   ├── index.ts                ← Function exports
│   │   └── sendReminders.ts        ← Daily reminder scheduler
│   ├── package.json
│   └── tsconfig.json
├── firestore.rules                 ← Firestore security rules
├── .env.local                      ← Firebase config keys (gitignored)
├── next.config.js
├── tailwind.config.js
├── jest.config.js
├── jest.setup.ts
└── package.json
```

---

## Phase 1 — Foundation: Setup, Auth, Dashboard, Event CRUD

---

### Task 1: Scaffold Next.js project with design system

**Files:**
- Create: `event-app/` (entire project scaffold)
- Create: `event-app/app/globals.css`
- Create: `event-app/tailwind.config.js`

- [ ] **Step 1: Create the Next.js app**

```bash
cd /Users/ashishanilhandoo/Website
npx create-next-app@14 event-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"
cd event-app
```

- [ ] **Step 2: Install dependencies**

```bash
npm install firebase
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event ts-jest
```

- [ ] **Step 3: Configure Jest**

Create `event-app/jest.config.js`:
```js
const nextJest = require('next/jest')
const createJestConfig = nextJest({ dir: './' })
module.exports = createJestConfig({
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
})
```

Create `event-app/jest.setup.ts`:
```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Add design tokens to globals.css**

Replace `event-app/app/globals.css` contents:
```css
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap');
@import url('https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800,900&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0a0a0f;
  --surface: #111118;
  --surface-2: #16161f;
  --border: rgba(255,255,255,0.07);
  --border-hover: rgba(255,255,255,0.14);
  --gold: #e8b86d;
  --gold-dim: rgba(232,184,109,0.12);
  --gold-border: rgba(232,184,109,0.3);
  --green: #4ade80;
  --green-dim: rgba(74,222,128,0.1);
  --red: #f87171;
  --red-dim: rgba(248,113,113,0.1);
  --purple: #a78bfa;
  --purple-dim: rgba(167,139,250,0.1);
  --text: #f0eff8;
  --text-muted: rgba(240,239,248,0.45);
  --text-dim: rgba(240,239,248,0.22);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Instrument Sans', sans-serif;
}
```

- [ ] **Step 5: Configure Tailwind to include CSS variables**

Replace `event-app/tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        head: ['"Cabinet Grotesk"', 'sans-serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        gold: 'var(--gold)',
        'gold-dim': 'var(--gold-dim)',
        green: 'var(--green)',
        red: 'var(--red)',
        purple: 'var(--purple)',
      },
      borderColor: {
        DEFAULT: 'var(--border)',
        hover: 'var(--border-hover)',
        gold: 'var(--gold-border)',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: Server running at `http://localhost:3000` with no errors.

- [ ] **Step 7: Commit**

```bash
git add event-app/
git commit -m "feat(events): scaffold Next.js project with design system"
```

---

### Task 2: TypeScript types + Firebase init

**Files:**
- Create: `event-app/types/index.ts`
- Create: `event-app/lib/firebase.ts`
- Create: `event-app/.env.local` (gitignored)

- [ ] **Step 1: Write types**

Create `event-app/types/index.ts`:
```ts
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
```

- [ ] **Step 2: Set up Firebase config**

Create `event-app/.env.local` (you will fill in your own keys from the Firebase console):
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

- [ ] **Step 3: Create Firebase singleton**

Create `event-app/lib/firebase.ts`:
```ts
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```
Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add event-app/types/ event-app/lib/firebase.ts
git commit -m "feat(events): add TypeScript types and Firebase init"
```

---

### Task 3: Auth lib + useAuth hook + login page

**Files:**
- Create: `event-app/lib/auth.ts`
- Create: `event-app/lib/users.ts`
- Create: `event-app/hooks/useAuth.ts`
- Create: `event-app/app/login/page.tsx`
- Create: `event-app/app/events/layout.tsx`

- [ ] **Step 1: Write auth lib**

Create `event-app/lib/auth.ts`:
```ts
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth'
import { auth } from './firebase'

export function signIn(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function signOut() {
  return firebaseSignOut(auth)
}

export function onAuthChange(cb: (user: User | null) => void) {
  return onAuthStateChanged(auth, cb)
}
```

- [ ] **Step 2: Write users lib**

Create `event-app/lib/users.ts`:
```ts
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import type { AppUser, UserRole } from '@/types'

export async function getUser(uid: string): Promise<AppUser | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  const d = snap.data()
  return { uid: snap.id, ...d, createdAt: d.createdAt.toDate() } as AppUser
}

export async function createUser(uid: string, data: Omit<AppUser, 'uid' | 'createdAt'>) {
  await setDoc(doc(db, 'users', uid), { ...data, createdAt: new Date() })
}

export async function getAllUsers(): Promise<AppUser[]> {
  const snap = await getDocs(collection(db, 'users'))
  return snap.docs.map((d) => {
    const data = d.data()
    return { uid: d.id, ...data, createdAt: data.createdAt.toDate() } as AppUser
  })
}
```

- [ ] **Step 3: Write useAuth hook**

Create `event-app/hooks/useAuth.ts`:
```ts
'use client'
import { useState, useEffect } from 'react'
import { User } from 'firebase/auth'
import { onAuthChange } from '@/lib/auth'
import { getUser } from '@/lib/users'
import type { AppUser } from '@/types'

export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<User | null | undefined>(undefined)
  const [appUser, setAppUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuthChange(async (user) => {
      setFirebaseUser(user)
      if (user) {
        const profile = await getUser(user.uid)
        setAppUser(profile)
      } else {
        setAppUser(null)
      }
      setLoading(false)
    })
  }, [])

  return { firebaseUser, appUser, loading, isAdmin: appUser?.role === 'admin' }
}
```

- [ ] **Step 4: Create login page**

Create `event-app/app/login/page.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from '@/lib/auth'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      router.push('/events')
    } catch {
      setError('Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-full max-w-sm p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <h1 className="font-head text-2xl font-black mb-2 tracking-tight">ToucanEvents</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Sign in to your account</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
          {error && <p className="text-xs" style={{ color: 'var(--red)' }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg font-head font-black text-sm tracking-tight transition-all hover:opacity-90 disabled:opacity-50"
            style={{ background: 'var(--gold)', color: '#0a0a0f' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create auth guard layout for /events**

Create `event-app/app/events/layout.tsx`:
```tsx
'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  const { firebaseUser, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && firebaseUser === null) {
      router.push('/login')
    }
  }, [firebaseUser, loading, router])

  if (loading || firebaseUser === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    )
  }

  return <>{children}</>
}
```

- [ ] **Step 6: Verify build passes**

```bash
npm run build
```
Expected: Build completes without TypeScript errors.

- [ ] **Step 7: Commit**

```bash
git add event-app/lib/auth.ts event-app/lib/users.ts event-app/hooks/useAuth.ts event-app/app/login/ event-app/app/events/layout.tsx
git commit -m "feat(events): add auth lib, useAuth hook, login page, route guard"
```

---

### Task 4: Topbar + UI primitives

**Files:**
- Create: `event-app/components/layout/Topbar.tsx`
- Create: `event-app/components/ui/Badge.tsx`
- Create: `event-app/components/ui/Button.tsx`
- Create: `event-app/components/ui/Card.tsx`

- [ ] **Step 1: Create Topbar**

Create `event-app/components/layout/Topbar.tsx`:
```tsx
'use client'
import { useRouter } from 'next/navigation'
import { signOut } from '@/lib/auth'
import { useAuth } from '@/hooks/useAuth'

const navLinks = [
  { label: 'Events', href: '/events' },
  { label: 'Team', href: '/events/admin/users' },
]

export default function Topbar({ active }: { active: string }) {
  const router = useRouter()
  const { appUser } = useAuth()

  async function handleSignOut() {
    await signOut()
    router.push('/login')
  }

  return (
    <nav
      className="flex items-center justify-between px-8 py-4 border-b sticky top-0 z-50"
      style={{ background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(14px)', borderColor: 'var(--border)' }}
    >
      <span className="font-head font-black text-lg tracking-tight">
        Toucan<span style={{ color: 'var(--gold)' }}>Events</span>
      </span>
      <div className="flex gap-1">
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => router.push(link.href)}
            className="font-head font-bold text-sm px-4 py-1.5 rounded-lg transition-all"
            style={{
              color: active === link.label ? 'var(--text)' : 'var(--text-muted)',
              background: active === link.label ? 'rgba(255,255,255,0.07)' : 'transparent',
            }}
          >
            {link.label}
          </button>
        ))}
      </div>
      <button
        onClick={handleSignOut}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm transition-all"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)', background: 'var(--surface)' }}
      >
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center font-head font-black text-xs"
          style={{ background: 'var(--gold-dim)', color: 'var(--gold)', border: '1px solid var(--gold-border)' }}
        >
          {appUser?.name?.[0]?.toUpperCase() ?? 'A'}
        </span>
        {appUser?.name ?? 'Admin'}
      </button>
    </nav>
  )
}
```

- [ ] **Step 2: Create Badge**

Create `event-app/components/ui/Badge.tsx`:
```tsx
type Variant = 'active' | 'upcoming' | 'draft' | 'urgent' | 'completed'

const styles: Record<Variant, React.CSSProperties> = {
  active:    { background: 'var(--green-dim)', border: '1px solid rgba(74,222,128,0.25)', color: 'var(--green)' },
  upcoming:  { background: 'var(--gold-dim)',  border: '1px solid var(--gold-border)',    color: 'var(--gold)' },
  draft:     { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',   color: 'var(--text-dim)' },
  urgent:    { background: 'var(--red-dim)',   border: '1px solid rgba(248,113,113,0.25)',color: 'var(--red)' },
  completed: { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',   color: 'var(--text-muted)' },
}

export default function Badge({ variant, label }: { variant: Variant; label?: string }) {
  return (
    <span
      className="font-head font-black text-xs px-2.5 py-1 rounded-full"
      style={styles[variant]}
    >
      {label ?? variant.charAt(0).toUpperCase() + variant.slice(1)}
    </span>
  )
}
```

- [ ] **Step 3: Create Button**

Create `event-app/components/ui/Button.tsx`:
```tsx
type Variant = 'primary' | 'ghost' | 'add'

export default function Button({
  children,
  variant = 'ghost',
  onClick,
  disabled,
  type = 'button',
}: {
  children: React.ReactNode
  variant?: Variant
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit'
}) {
  const base = 'font-head font-black text-sm tracking-tight rounded-lg transition-all disabled:opacity-50 cursor-pointer'

  const variantStyles: Record<Variant, React.CSSProperties> = {
    primary: { background: 'var(--gold)', color: '#0a0a0f', padding: '10px 22px' },
    ghost:   { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '8px 18px' },
    add:     { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '5px 12px', fontSize: '11px' },
  }

  return (
    <button type={type} className={base} style={variantStyles[variant]} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
```

- [ ] **Step 4: Create Card**

Create `event-app/components/ui/Card.tsx`:
```tsx
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-colors hover:border-hover ${className ?? ''}`}
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, icon, action }: { title: string; icon: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center gap-2 font-head font-black text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
          style={{ background: 'var(--gold-dim)', border: '1px solid var(--gold-border)' }}
        >
          {icon}
        </span>
        {title}
      </div>
      {action}
    </div>
  )
}

export function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="p-5">{children}</div>
}
```

- [ ] **Step 5: Commit**

```bash
git add event-app/components/
git commit -m "feat(events): add Topbar, Badge, Button, Card UI components"
```

---

### Task 5: Events Firestore lib + useEvents hook

**Files:**
- Create: `event-app/lib/events.ts`
- Create: `event-app/hooks/useEvents.ts`
- Create: `event-app/hooks/useEvent.ts`
- Create: `event-app/__tests__/lib/events.test.ts`

- [ ] **Step 1: Write failing tests**

Create `event-app/__tests__/lib/events.test.ts`:
```ts
import { createEvent, getEvent, updateEvent, deleteEvent } from '@/lib/events'
import type { Event } from '@/types'

// Mock Firebase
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
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test -- --testPathPattern=events.test
```
Expected: FAIL — `@/lib/events` not found.

- [ ] **Step 3: Write events lib**

Create `event-app/lib/events.ts`:
```ts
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
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test -- --testPathPattern=events.test
```
Expected: PASS — 2 tests pass.

- [ ] **Step 5: Write useEvents hook**

Create `event-app/hooks/useEvents.ts`:
```ts
'use client'
import { useState, useEffect } from 'react'
import { subscribeToEvents } from '@/lib/events'
import type { Event } from '@/types'

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeToEvents((evts) => {
      setEvents(evts)
      setLoading(false)
    })
    return unsub
  }, [])

  return { events, loading }
}
```

- [ ] **Step 6: Write useEvent hook**

Create `event-app/hooks/useEvent.ts`:
```ts
'use client'
import { useState, useEffect } from 'react'
import { subscribeToEvent } from '@/lib/events'
import type { Event } from '@/types'

export function useEvent(id: string) {
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeToEvent(id, (evt) => {
      setEvent(evt)
      setLoading(false)
    })
    return unsub
  }, [id])

  return { event, loading }
}
```

- [ ] **Step 7: Commit**

```bash
git add event-app/lib/events.ts event-app/hooks/useEvents.ts event-app/hooks/useEvent.ts event-app/__tests__/
git commit -m "feat(events): add events Firestore lib, hooks, and tests"
```

---

### Task 6: Dashboard page

**Files:**
- Create: `event-app/app/events/page.tsx`
- Create: `event-app/components/events/EventCard.tsx`
- Create: `event-app/components/events/StatsRow.tsx`
- Create: `event-app/components/events/FilterTabs.tsx`

- [ ] **Step 1: Create EventCard component**

Create `event-app/components/events/EventCard.tsx`:
```tsx
import { useRouter } from 'next/navigation'
import Badge from '@/components/ui/Badge'
import type { Event, EventStatus } from '@/types'

function formatDate(d: Date) {
  return { day: d.getDate(), mon: d.toLocaleString('en', { month: 'short' }) }
}

function formatCurrency(n: number) {
  if (n === 0) return '—'
  return `₹${n.toLocaleString('en-IN')}`
}

export default function EventCard({ event }: { event: Event }) {
  const router = useRouter()
  const { day, mon } = formatDate(event.date)
  const isUrgent = event.status === 'active' && event.totalQuote === 0

  return (
    <div
      onClick={() => router.push(`/events/${event.id}`)}
      className="grid items-center gap-5 rounded-2xl border px-6 py-4 cursor-pointer transition-all hover:-translate-y-0.5"
      style={{
        gridTemplateColumns: 'auto 1fr auto auto',
        background: 'var(--surface)',
        borderColor: 'var(--border)',
        boxShadow: '0 0 0 transparent',
      }}
    >
      {/* Date block */}
      <div
        className="text-center min-w-[52px] rounded-xl px-3 py-2 border"
        style={{
          background: isUrgent ? 'rgba(248,113,113,0.08)' : 'var(--surface-2)',
          borderColor: isUrgent ? 'rgba(248,113,113,0.2)' : 'var(--border)',
        }}
      >
        <div className="font-head font-black text-2xl leading-none" style={{ color: isUrgent ? 'var(--red)' : 'var(--text)' }}>{day}</div>
        <div className="text-xs font-body font-semibold tracking-widest uppercase mt-1" style={{ color: 'var(--text-dim)' }}>{mon}</div>
      </div>

      {/* Info */}
      <div>
        <div className="text-xs font-body font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-dim)' }}>{event.type}</div>
        <div className="font-head font-black text-base tracking-tight mb-1.5">{event.name}</div>
        <div className="flex gap-4 flex-wrap">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>📍 {event.venue}</span>
          {event.clientName && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>👤 {event.clientName}</span>}
        </div>
      </div>

      {/* Avatars */}
      <div className="flex">
        {event.assignedTeam.slice(0, 3).map((uid, i) => (
          <div
            key={uid}
            className="w-7 h-7 rounded-full border-2 flex items-center justify-center font-head font-black text-xs"
            style={{ marginLeft: i === 0 ? 0 : -8, borderColor: 'var(--surface)', background: 'rgba(167,139,250,0.2)', color: 'var(--purple)' }}
          >
            {uid[0].toUpperCase()}
          </div>
        ))}
      </div>

      {/* Right */}
      <div className="flex flex-col items-end gap-2">
        <Badge variant={isUrgent ? 'urgent' : event.status as any} />
        <span className="font-head font-black text-sm" style={{ color: 'var(--text-muted)' }}>{formatCurrency(event.totalQuote)}</span>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create StatsRow**

Create `event-app/components/events/StatsRow.tsx`:
```tsx
import type { Event } from '@/types'

export default function StatsRow({ events }: { events: Event[] }) {
  const activeCount = events.filter((e) => e.status === 'active').length
  const totalQuote = events.reduce((sum, e) => sum + e.totalQuote, 0)
  const formattedQuote = totalQuote >= 100000
    ? `₹${(totalQuote / 100000).toFixed(1)}L`
    : `₹${totalQuote.toLocaleString('en-IN')}`

  return (
    <div className="grid grid-cols-4 gap-3.5">
      {[
        { num: events.length, label: 'Total Events', color: 'var(--text)' },
        { num: activeCount, label: 'Active This Month', color: 'var(--green)' },
        { num: formattedQuote, label: 'Total Quoted Value', color: 'var(--gold)' },
        { num: 0, label: 'Reminders Pending', color: 'var(--text)' },
      ].map(({ num, label, color }) => (
        <div key={label} className="rounded-xl border p-5" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="font-head font-black text-3xl tracking-tighter" style={{ color }}>{num}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create FilterTabs**

Create `event-app/components/events/FilterTabs.tsx`:
```tsx
import type { EventStatus } from '@/types'

type Filter = 'all' | EventStatus

export default function FilterTabs({ active, onChange }: { active: Filter; onChange: (f: Filter) => void }) {
  const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'draft', label: 'Draft' },
    { value: 'completed', label: 'Completed' },
  ]

  return (
    <div className="flex gap-1.5">
      {tabs.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className="font-head font-bold text-xs px-4 py-1.5 rounded-lg border transition-all"
          style={{
            background: active === value ? 'var(--gold-dim)' : 'transparent',
            borderColor: active === value ? 'var(--gold-border)' : 'var(--border)',
            color: active === value ? 'var(--gold)' : 'var(--text-muted)',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Create Dashboard page**

Create `event-app/app/events/page.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Topbar from '@/components/layout/Topbar'
import StatsRow from '@/components/events/StatsRow'
import FilterTabs from '@/components/events/FilterTabs'
import EventCard from '@/components/events/EventCard'
import Button from '@/components/ui/Button'
import { useEvents } from '@/hooks/useEvents'
import type { EventStatus } from '@/types'

type Filter = 'all' | EventStatus

export default function DashboardPage() {
  const router = useRouter()
  const { events, loading } = useEvents()
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const filtered = events.filter((e) => {
    if (filter !== 'all' && e.status !== filter) return false
    if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Topbar active="Events" />
      <div className="max-w-6xl mx-auto px-8 pb-20">
        {/* Header */}
        <div className="flex items-end justify-between gap-5 pt-9 pb-7">
          <div>
            <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>
              — Dashboard
            </p>
            <h1 className="font-head font-black text-4xl tracking-tighter">All Events</h1>
          </div>
          <div className="flex gap-3 items-center">
            <input
              placeholder="🔍  Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm w-52 outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
            <Button variant="primary" onClick={() => router.push('/events/new')}>+ New Event</Button>
          </div>
        </div>

        <StatsRow events={events} />

        <div className="my-6">
          <FilterTabs active={filter} onChange={setFilter} />
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading events...</p>
        ) : filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No events found.</p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filtered.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Verify page renders**

```bash
npm run dev
```
Navigate to `http://localhost:3000/events`. Expected: Dashboard renders (empty state "No events found." since Firebase isn't connected yet).

- [ ] **Step 6: Commit**

```bash
git add event-app/app/events/page.tsx event-app/components/events/EventCard.tsx event-app/components/events/StatsRow.tsx event-app/components/events/FilterTabs.tsx
git commit -m "feat(events): add dashboard page with event list, stats, and filters"
```

---

### Task 7: Create Event form

**Files:**
- Create: `event-app/app/events/new/page.tsx`

- [ ] **Step 1: Create the page**

Create `event-app/app/events/new/page.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import { createEvent } from '@/lib/events'
import { useAuth } from '@/hooks/useAuth'

const EVENT_TYPES = ['Wedding', 'Corporate', 'Birthday', 'Concert', 'Other']

export default function NewEventPage() {
  const router = useRouter()
  const { firebaseUser } = useAuth()
  const [form, setForm] = useState({ name: '', type: 'Wedding', date: '', venue: '', clientName: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!firebaseUser) return
    setError('')
    setLoading(true)
    try {
      const id = await createEvent({
        name: form.name,
        type: form.type.toLowerCase(),
        date: new Date(form.date),
        venue: form.venue,
        clientName: form.clientName,
        createdBy: firebaseUser.uid,
      })
      router.push(`/events/${id}`)
    } catch {
      setError('Failed to create event. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    background: 'var(--surface-2)', border: '1px solid var(--border)',
    color: 'var(--text)', borderRadius: 10, padding: '10px 14px',
    fontSize: 14, fontFamily: 'Instrument Sans, sans-serif', width: '100%', outline: 'none',
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Topbar active="Events" />
      <div className="max-w-2xl mx-auto px-8 py-12">
        <button onClick={() => router.push('/events')} className="text-sm mb-8 transition-colors" style={{ color: 'var(--text-muted)' }}>
          ← All Events
        </button>
        <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>— New Event</p>
        <h1 className="font-head font-black text-3xl tracking-tighter mb-8">Create Event</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Name *</label>
            <input required style={inputStyle} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Sharma Wedding Reception" />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Type *</label>
            <select required style={inputStyle} value={form.type} onChange={(e) => set('type', e.target.value)}>
              {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Event Date *</label>
            <input required type="date" style={inputStyle} value={form.date} onChange={(e) => set('date', e.target.value)} />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Venue *</label>
            <input required style={inputStyle} value={form.venue} onChange={(e) => set('venue', e.target.value)} placeholder="e.g. The Grand Ballroom, Mumbai" />
          </div>
          <div>
            <label className="block text-xs mb-1.5 font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Client Name</label>
            <input style={inputStyle} value={form.clientName} onChange={(e) => set('clientName', e.target.value)} placeholder="e.g. Mr. & Mrs. Sharma" />
          </div>
          {error && <p className="text-sm" style={{ color: 'var(--red)' }}>{error}</p>}
          <div className="flex gap-3 pt-2">
            <Button variant="primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Event'}</Button>
            <Button variant="ghost" onClick={() => router.push('/events')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify form renders and routes correctly**

```bash
npm run dev
```
Navigate to `http://localhost:3000/events/new`. Expected: Form renders with all fields. Submit with a future date — it redirects to `/events/[id]` (404 for now, which is fine).

- [ ] **Step 3: Commit**

```bash
git add event-app/app/events/new/
git commit -m "feat(events): add create event form"
```

---

## Phase 2 — Event Detail: Sheets, Requirements, Notes, Team, Reminders

---

### Task 8: Subcollection libs (sheets, requirements, notes, reminders)

**Files:**
- Create: `event-app/lib/sheets.ts`
- Create: `event-app/lib/requirements.ts`
- Create: `event-app/lib/notes.ts`
- Create: `event-app/lib/reminders.ts`

- [ ] **Step 1: Write sheets lib**

Create `event-app/lib/sheets.ts`:
```ts
import { collection, addDoc, deleteDoc, doc, onSnapshot, updateDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { db, storage } from './firebase'
import type { Sheet } from '@/types'

function docToSheet(id: string, d: Record<string, any>): Sheet {
  return { id, fileName: d.fileName, fileUrl: d.fileUrl, fileSizeKb: d.fileSizeKb, quote: d.quote ?? 0, uploadedBy: d.uploadedBy, uploadedAt: d.uploadedAt.toDate() }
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
  const event = await import('./events').then((m) => m.getEvent(eventId))
  if (event) {
    await import('firebase/firestore').then(({ updateDoc: upd, doc: d2 }) =>
      upd(d2(db, 'events', eventId), { totalQuote: event.totalQuote + quote })
    )
  }
  return { id: docRef.id, fileName: file.name, fileUrl, fileSizeKb: Math.round(file.size / 1024), quote, uploadedBy, uploadedAt: new Date() }
}

export function subscribeToSheets(eventId: string, callback: (sheets: Sheet[]) => void) {
  return onSnapshot(collection(db, 'events', eventId, 'sheets'), (snap) => {
    callback(snap.docs.map((d) => docToSheet(d.id, d.data())))
  })
}
```

- [ ] **Step 2: Write requirements lib**

Create `event-app/lib/requirements.ts`:
```ts
import { collection, addDoc, deleteDoc, doc, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Requirement, RequirementStatus } from '@/types'

function docToReq(id: string, d: Record<string, any>): Requirement {
  return { id, text: d.text, subtext: d.subtext ?? '', status: d.status as RequirementStatus, addedBy: d.addedBy, addedAt: d.addedAt.toDate() }
}

export async function addRequirement(eventId: string, data: { text: string; subtext: string; status: RequirementStatus; addedBy: string }) {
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
```

- [ ] **Step 3: Write notes lib**

Create `event-app/lib/notes.ts`:
```ts
import { collection, addDoc, deleteDoc, doc, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Note } from '@/types'

function docToNote(id: string, d: Record<string, any>): Note {
  return { id, body: d.body, addedBy: d.addedBy, addedByName: d.addedByName, addedAt: d.addedAt.toDate() }
}

export async function addNote(eventId: string, data: { body: string; addedBy: string; addedByName: string }) {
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
```

- [ ] **Step 4: Write reminders lib**

Create `event-app/lib/reminders.ts`:
```ts
import { collection, addDoc, onSnapshot, serverTimestamp, Timestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Reminder, ReminderRecipients } from '@/types'

function docToReminder(id: string, d: Record<string, any>): Reminder {
  return { id, daysBeforeEvent: d.daysBeforeEvent, recipients: d.recipients as ReminderRecipients, scheduledDate: d.scheduledDate.toDate(), sent: d.sent, sentAt: d.sentAt?.toDate() ?? null }
}

export async function addReminder(eventId: string, eventDate: Date, data: { daysBeforeEvent: number; recipients: ReminderRecipients }) {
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
```

- [ ] **Step 5: Commit**

```bash
git add event-app/lib/sheets.ts event-app/lib/requirements.ts event-app/lib/notes.ts event-app/lib/reminders.ts
git commit -m "feat(events): add subcollection libs for sheets, requirements, notes, reminders"
```

---

### Task 9: Event Detail page + OverviewSidebar

**Files:**
- Create: `event-app/app/events/[id]/page.tsx`
- Create: `event-app/components/events/OverviewSidebar.tsx`
- Create: `event-app/components/events/ProgressTimeline.tsx`

- [ ] **Step 1: Create ProgressTimeline**

Create `event-app/components/events/ProgressTimeline.tsx`:
```tsx
import type { Event, Sheet, Reminder } from '@/types'

type Step = { label: string; date?: string; state: 'done' | 'next' | 'pending' }

export default function ProgressTimeline({ event, sheets, reminders }: { event: Event; sheets: Sheet[]; reminders: Reminder[] }) {
  const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  const sortedReminders = [...reminders].sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime())

  const steps: Step[] = [
    { label: 'Event Created', date: fmt(event.createdAt), state: 'done' },
    { label: 'Sheet Uploaded', date: sheets[0] ? fmt(sheets[0].uploadedAt) : undefined, state: sheets.length > 0 ? 'done' : 'pending' },
    ...sortedReminders.map((r, i) => ({
      label: `${r.daysBeforeEvent}-Day Reminder`,
      date: fmt(r.scheduledDate),
      state: (r.sent ? 'done' : i === 0 && !r.sent ? 'next' : 'pending') as Step['state'],
    })),
    { label: 'Event Day', date: fmt(event.date), state: new Date() >= event.date ? 'done' : 'pending' },
  ]

  const dotColor: Record<Step['state'], string> = { done: 'var(--green)', next: 'var(--gold)', pending: 'transparent' }
  const dotBorder: Record<Step['state'], string> = { done: 'var(--green)', next: 'var(--gold)', pending: 'var(--border-hover)' }
  const dotShadow: Record<Step['state'], string> = { done: '0 0 6px rgba(74,222,128,0.4)', next: '0 0 6px rgba(232,184,109,0.4)', pending: 'none' }

  return (
    <div className="flex flex-col">
      {steps.map((step, i) => (
        <div key={step.label} className="flex gap-3.5" style={{ paddingBottom: i < steps.length - 1 ? 16 : 0 }}>
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full border-2 flex-shrink-0" style={{ background: dotColor[step.state], borderColor: dotBorder[step.state], boxShadow: dotShadow[step.state] }} />
            {i < steps.length - 1 && <div className="w-px flex-1 mt-1" style={{ background: 'var(--border)', minHeight: 16 }} />}
          </div>
          <div style={{ paddingTop: 0 }}>
            <div className="text-xs font-body font-medium" style={{ color: 'var(--text)' }}>{step.label}</div>
            {step.date && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{step.date}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 2: Create OverviewSidebar**

Create `event-app/components/events/OverviewSidebar.tsx`:
```tsx
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import ProgressTimeline from './ProgressTimeline'
import type { Event, Sheet, Reminder } from '@/types'

function daysBetween(a: Date, b: Date) {
  return Math.ceil((b.getTime() - a.getTime()) / 86400000)
}

export default function OverviewSidebar({ event, sheets, reminders, notes, onAddReminder }: {
  event: Event
  sheets: Sheet[]
  reminders: Reminder[]
  notes: { id: string }[]
  onAddReminder: () => void
}) {
  const daysAway = daysBetween(new Date(), event.date)

  const statRows = [
    { label: 'Event Date', value: event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), gold: false },
    { label: 'Days Away', value: daysAway > 0 ? `${daysAway} days` : 'Today / Past', gold: true },
    { label: 'Total Quote', value: event.totalQuote > 0 ? `₹${event.totalQuote.toLocaleString('en-IN')}` : '—', gold: true },
    { label: 'Vendors', value: `${event.assignedVendors.length} assigned`, gold: false },
    { label: 'Open Notes', value: String(notes.length), gold: false },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Overview */}
      <Card>
        <CardHeader title="Overview" icon="📊" />
        <CardBody>
          {statRows.map(({ label, value, gold }) => (
            <div key={label} className="flex items-center justify-between py-2.5 border-b last:border-b-0 last:pb-0" style={{ borderColor: 'var(--border)' }}>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
              <span className="font-head font-black text-sm tracking-tight" style={{ color: gold ? 'var(--gold)' : 'var(--text)' }}>{value}</span>
            </div>
          ))}
        </CardBody>
      </Card>

      {/* Reminders */}
      <Card>
        <CardHeader title="Reminders" icon="🔔" action={<Button variant="add" onClick={onAddReminder}>+ Set</Button>} />
        <CardBody>
          {reminders.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No reminders set.</p>}
          {reminders.map((r) => (
            <div key={r.id} className="flex items-center justify-between py-2.5 rounded-xl px-3 mb-2 border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
              <div>
                <div className="text-xs font-medium" style={{ color: 'var(--text)' }}>{r.daysBeforeEvent} day{r.daysBeforeEvent !== 1 ? 's' : ''} before</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{r.recipients === 'all' ? 'Everyone' : r.recipients === 'team' ? 'Team only' : 'Vendors only'}</div>
              </div>
              <span className="font-head font-black text-xs px-2 py-0.5 rounded" style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)' }}>
                {r.scheduledDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </span>
            </div>
          ))}
        </CardBody>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader title="Progress" icon="🗓" />
        <CardBody>
          <ProgressTimeline event={event} sheets={sheets} reminders={reminders} />
        </CardBody>
      </Card>
    </div>
  )
}
```

- [ ] **Step 3: Create Event Detail page (shell)**

Create `event-app/app/events/[id]/page.tsx`:
```tsx
'use client'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import OverviewSidebar from '@/components/events/OverviewSidebar'
import SheetsSection from '@/components/events/SheetsSection'
import RequirementsSection from '@/components/events/RequirementsSection'
import NotesSection from '@/components/events/NotesSection'
import TeamSection from '@/components/events/TeamSection'
import { useEvent } from '@/hooks/useEvent'
import { subscribeToSheets } from '@/lib/sheets'
import { subscribeToRequirements } from '@/lib/requirements'
import { subscribeToNotes } from '@/lib/notes'
import { subscribeToReminders } from '@/lib/reminders'
import { addReminder } from '@/lib/reminders'
import type { Sheet, Requirement, Note, Reminder } from '@/types'

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { event, loading } = useEvent(id)
  const [sheets, setSheets] = useState<Sheet[]>([])
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    if (!id) return
    const unsubs = [
      subscribeToSheets(id, setSheets),
      subscribeToRequirements(id, setRequirements),
      subscribeToNotes(id, setNotes),
      subscribeToReminders(id, setReminders),
    ]
    return () => unsubs.forEach((u) => u())
  }, [id])

  async function handleAddReminder() {
    if (!event) return
    const days = prompt('Send reminder how many days before the event?')
    if (!days || isNaN(Number(days))) return
    const recipients = prompt('Send to: all / team / vendors') as 'all' | 'team' | 'vendors'
    if (!['all', 'team', 'vendors'].includes(recipients)) return
    await addReminder(id, event.date, { daysBeforeEvent: Number(days), recipients })
  }

  if (loading) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />
  if (!event) return <div style={{ background: 'var(--bg)', color: 'var(--text-muted)', minHeight: '100vh', padding: 32 }}>Event not found.</div>

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Topbar active="Events" />

      {/* Hero */}
      <div className="flex items-end justify-between gap-6 flex-wrap px-8 pt-10 pb-8 border-b" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="text-xs font-body font-semibold uppercase tracking-widest mb-2.5" style={{ color: 'var(--gold)' }}>
            — {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
          </p>
          <h1 className="font-head font-black text-4xl tracking-tighter leading-tight mb-4">{event.name}</h1>
          <div className="flex gap-5 flex-wrap">
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>📅 {event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>📍 {event.venue}</span>
            {event.clientName && <span className="text-sm" style={{ color: 'var(--text-muted)' }}>👤 {event.clientName}</span>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={event.status as any} />
          <Button variant="ghost" onClick={() => router.push('/events')}>← Back</Button>
        </div>
      </div>

      {/* Layout */}
      <div className="grid gap-6 px-8 py-7 max-w-7xl mx-auto" style={{ gridTemplateColumns: '1fr 320px' }}>
        <div className="flex flex-col gap-4">
          <SheetsSection eventId={id} sheets={sheets} />
          <RequirementsSection eventId={id} requirements={requirements} />
          <NotesSection eventId={id} notes={notes} />
          <TeamSection event={event} />
        </div>
        <OverviewSidebar event={event} sheets={sheets} reminders={reminders} notes={notes} onAddReminder={handleAddReminder} />
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Commit shell**

```bash
git add event-app/app/events/\[id\]/ event-app/components/events/OverviewSidebar.tsx event-app/components/events/ProgressTimeline.tsx
git commit -m "feat(events): add event detail page shell and sidebar"
```

---

### Task 10: SheetsSection, RequirementsSection, NotesSection, TeamSection

**Files:**
- Create: `event-app/components/events/SheetsSection.tsx`
- Create: `event-app/components/events/RequirementsSection.tsx`
- Create: `event-app/components/events/NotesSection.tsx`
- Create: `event-app/components/events/TeamSection.tsx`

- [ ] **Step 1: Create SheetsSection**

Create `event-app/components/events/SheetsSection.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { uploadSheet } from '@/lib/sheets'
import { useAuth } from '@/hooks/useAuth'
import type { Sheet } from '@/types'

export default function SheetsSection({ eventId, sheets }: { eventId: string; sheets: Sheet[] }) {
  const { firebaseUser } = useAuth()
  const [uploading, setUploading] = useState(false)

  async function handleUpload() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.pdf,.xlsx,.xls,.csv,.docx'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file || !firebaseUser) return
      const quoteStr = prompt('Enter the quote amount for this sheet (₹), or 0 if none:')
      const quote = quoteStr ? Number(quoteStr) : 0
      setUploading(true)
      try {
        await uploadSheet(eventId, file, isNaN(quote) ? 0 : quote, firebaseUser.uid)
      } finally {
        setUploading(false)
      }
    }
    input.click()
  }

  return (
    <Card>
      <CardHeader title="Production & Vendor Sheets" icon="📄" action={<Button variant="add" onClick={handleUpload} disabled={uploading}>{uploading ? 'Uploading...' : '+ Upload'}</Button>} />
      <CardBody>
        {sheets.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No sheets uploaded yet.</p>}
        {sheets.map((sheet) => (
          <div key={sheet.id} className="flex items-center justify-between px-3.5 py-3 rounded-xl border mb-2 last:mb-0 transition-colors" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'var(--gold-dim)', border: '1px solid var(--gold-border)' }}>📎</div>
              <div>
                <a href={sheet.fileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:underline" style={{ color: 'var(--text)' }}>{sheet.fileName}</a>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{sheet.fileSizeKb} KB · {sheet.uploadedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
              </div>
            </div>
            {sheet.quote > 0 && (
              <span className="font-head font-black text-sm tracking-tight" style={{ color: 'var(--gold)' }}>₹{sheet.quote.toLocaleString('en-IN')}</span>
            )}
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
```

- [ ] **Step 2: Create RequirementsSection**

Create `event-app/components/events/RequirementsSection.tsx`:
```tsx
'use client'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { addRequirement } from '@/lib/requirements'
import { useAuth } from '@/hooks/useAuth'
import type { Requirement } from '@/types'

export default function RequirementsSection({ eventId, requirements }: { eventId: string; requirements: Requirement[] }) {
  const { firebaseUser } = useAuth()

  async function handleAdd() {
    const text = prompt('Requirement (e.g. DJ Arjun — 2× CDJs + mixer):')
    if (!text || !firebaseUser) return
    const subtext = prompt('Details / subtext (optional):') ?? ''
    const statusInput = prompt('Status: confirmed / pending') ?? 'pending'
    const status = statusInput === 'confirmed' ? 'confirmed' : 'pending'
    await addRequirement(eventId, { text, subtext, status, addedBy: firebaseUser.uid })
  }

  const dotColor = { confirmed: 'var(--purple)', pending: 'var(--gold)' }
  const dotShadow = { confirmed: '0 0 8px rgba(167,139,250,0.5)', pending: '0 0 8px rgba(232,184,109,0.4)' }

  return (
    <Card>
      <CardHeader title="Artists & Special Requirements" icon="🎤" action={<Button variant="add" onClick={handleAdd}>+ Add</Button>} />
      <CardBody>
        {requirements.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No requirements added yet.</p>}
        {requirements.map((req) => (
          <div key={req.id} className="flex items-start gap-3 px-3.5 py-3 rounded-xl border mb-2 last:mb-0" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
            <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: dotColor[req.status], boxShadow: dotShadow[req.status] }} />
            <div>
              <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{req.text}</div>
              {req.subtext && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{req.subtext}</div>}
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
```

- [ ] **Step 3: Create NotesSection**

Create `event-app/components/events/NotesSection.tsx`:
```tsx
'use client'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { addNote } from '@/lib/notes'
import { useAuth } from '@/hooks/useAuth'
import type { Note } from '@/types'

export default function NotesSection({ eventId, notes }: { eventId: string; notes: Note[] }) {
  const { firebaseUser, appUser } = useAuth()

  async function handleAdd() {
    const body = prompt('Add a client note:')
    if (!body || !firebaseUser || !appUser) return
    await addNote(eventId, { body, addedBy: firebaseUser.uid, addedByName: appUser.name })
  }

  return (
    <Card>
      <CardHeader title="Client Notes & Additions" icon="📝" action={<Button variant="add" onClick={handleAdd}>+ Add Note</Button>} />
      <CardBody>
        {notes.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No notes yet.</p>}
        {notes.map((note) => (
          <div key={note.id} className="relative px-4 py-3 rounded-xl border mb-2 last:mb-0" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', paddingLeft: 17 }}>
            <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl" style={{ background: 'linear-gradient(180deg, var(--gold), rgba(232,184,109,0.1))' }} />
            <div className="text-sm" style={{ color: 'var(--text)' }}>{note.body}</div>
            <div className="text-xs mt-1.5" style={{ color: 'var(--text-dim)' }}>Added by {note.addedByName} · {note.addedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
```

- [ ] **Step 4: Create TeamSection**

Create `event-app/components/events/TeamSection.tsx`:
```tsx
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import type { Event } from '@/types'

export default function TeamSection({ event }: { event: Event }) {
  const allIds = [
    ...event.assignedTeam.map((uid) => ({ uid, role: 'Team' as const })),
    ...event.assignedVendors.map((uid) => ({ uid, role: 'Vendor' as const })),
  ]

  return (
    <Card>
      <CardHeader title="Team & Vendors Assigned" icon="👥" action={<Button variant="add">+ Assign</Button>} />
      <CardBody>
        {allIds.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No one assigned yet.</p>}
        <div className="flex flex-wrap gap-2">
          {allIds.map(({ uid, role }) => (
            <div key={uid} className="flex items-center gap-2 px-3 py-1.5 rounded-full border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center font-head font-black text-xs"
                style={{ background: role === 'Team' ? 'rgba(167,139,250,0.2)' : 'var(--gold-dim)', color: role === 'Team' ? 'var(--purple)' : 'var(--gold)' }}
              >
                {uid[0].toUpperCase()}
              </div>
              <span className="text-xs" style={{ color: 'var(--text)' }}>{uid}</span>
              <span className="text-xs" style={{ color: 'var(--text-dim)' }}>{role}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
```

- [ ] **Step 5: Verify event detail page renders all sections**

```bash
npm run dev
```
Navigate to any event (create one first via `/events/new`). Expected: All 4 sections render with empty states, sidebar shows overview stats.

- [ ] **Step 6: Commit**

```bash
git add event-app/components/events/SheetsSection.tsx event-app/components/events/RequirementsSection.tsx event-app/components/events/NotesSection.tsx event-app/components/events/TeamSection.tsx
git commit -m "feat(events): add event detail sections — sheets, requirements, notes, team"
```

---

## Phase 3 — Email Reminders (Firebase Cloud Functions + Gmail SMTP)

---

### Task 11: Firebase Cloud Functions — daily reminder sender

**Files:**
- Create: `event-app/functions/package.json`
- Create: `event-app/functions/tsconfig.json`
- Create: `event-app/functions/src/sendReminders.ts`
- Create: `event-app/functions/src/index.ts`

- [ ] **Step 1: Init functions directory**

```bash
cd event-app
npm install -g firebase-tools
firebase login
firebase init functions --project your-project-id
# Choose: TypeScript, ESLint no, install deps yes
```

- [ ] **Step 2: Install nodemailer in functions**

```bash
cd functions
npm install nodemailer
npm install -D @types/nodemailer
```

- [ ] **Step 3: Set Gmail credentials as Firebase secrets**

```bash
firebase functions:secrets:set GMAIL_USER
# Enter: your Gmail address (e.g. events@toucanindia.in)
firebase functions:secrets:set GMAIL_PASS
# Enter: your Gmail App Password (generate at myaccount.google.com/apppasswords)
```

- [ ] **Step 4: Write sendReminders function**

Create `event-app/functions/src/sendReminders.ts`:
```ts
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

  // Get all events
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
        // Get recipient emails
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
            emails.push(userDoc.data()!.email)
          }
        }

        if (emails.length === 0) continue

        const eventDateStr = event.date.toDate().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        const subject = `Reminder: ${event.name} is on ${eventDateStr}`
        const html = `
          <h2>${event.name}</h2>
          <p><strong>Date:</strong> ${eventDateStr}</p>
          <p><strong>Venue:</strong> ${event.venue}</p>
          <p><strong>Client:</strong> ${event.clientName}</p>
          <p>This is a ${reminder.daysBeforeEvent}-day reminder for the above event.</p>
          <p>Please review your responsibilities and confirm you are ready.</p>
        `

        await transporter.sendMail({ from: secrets.gmailUser, to: emails.join(','), subject, html })
        await reminderDoc.ref.update({ sent: true, sentAt: admin.firestore.FieldValue.serverTimestamp() })
      }
    }
  }
}
```

- [ ] **Step 5: Write index.ts**

Create `event-app/functions/src/index.ts`:
```ts
import * as functions from 'firebase-functions/v2'
import * as admin from 'firebase-admin'
import { sendDueReminders } from './sendReminders'

admin.initializeApp()

// Runs daily at 8am IST (2:30am UTC)
export const dailyReminders = functions.scheduler.onSchedule(
  { schedule: 'every day 02:30', timeZone: 'UTC', secrets: ['GMAIL_USER', 'GMAIL_PASS'] },
  async () => {
    const gmailUser = process.env.GMAIL_USER!
    const gmailPass = process.env.GMAIL_PASS!
    await sendDueReminders({ gmailUser, gmailPass })
  }
)

// Manual trigger from the app (HTTP callable)
export const triggerReminder = functions.https.onCall(
  { secrets: ['GMAIL_USER', 'GMAIL_PASS'] },
  async (request) => {
    if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Must be signed in.')
    const { eventId } = request.data as { eventId: string }
    if (!eventId) throw new functions.https.HttpsError('invalid-argument', 'eventId required.')
    const gmailUser = process.env.GMAIL_USER!
    const gmailPass = process.env.GMAIL_PASS!
    await sendDueReminders({ gmailUser, gmailPass })
    return { success: true }
  }
)
```

- [ ] **Step 6: Deploy functions**

```bash
cd functions
npm run build
cd ..
firebase deploy --only functions
```
Expected: Both `dailyReminders` and `triggerReminder` deploy successfully.

- [ ] **Step 7: Commit**

```bash
git add event-app/functions/
git commit -m "feat(events): add Firebase Cloud Functions for daily email reminders"
```

---

## Phase 4 — Vendor Portal + Security Rules + Deployment

---

### Task 12: Vendor event view

**Files:**
- Create: `event-app/app/events/[id]/vendor/page.tsx`
- Create: `event-app/components/vendor/VendorEventView.tsx`

- [ ] **Step 1: Create VendorEventView component**

Create `event-app/components/vendor/VendorEventView.tsx`:
```tsx
import type { Event, Sheet, Requirement, Reminder } from '@/types'

export default function VendorEventView({ event, sheets, requirements, reminders }: {
  event: Event
  sheets: Sheet[]
  requirements: Requirement[]
  reminders: Reminder[]
}) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 32px' }}>
      <div className="max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>— Vendor View</p>
        <h1 className="font-head font-black text-3xl tracking-tighter mb-1">{event.name}</h1>
        <div className="flex gap-5 mb-10" style={{ color: 'var(--text-muted)' }}>
          <span className="text-sm">📅 {event.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="text-sm">📍 {event.venue}</span>
        </div>

        {/* Sheets */}
        <div className="mb-8">
          <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Your Sheet & Quote</h2>
          {sheets.length === 0
            ? <p className="text-sm" style={{ color: 'var(--text-dim)' }}>No sheet uploaded yet.</p>
            : sheets.map((s) => (
              <a key={s.id} href={s.fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-4 py-3 rounded-xl border mb-2 hover:opacity-80 transition-opacity" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <span className="text-sm" style={{ color: 'var(--text)' }}>📎 {s.fileName}</span>
                {s.quote > 0 && <span className="font-head font-black text-sm" style={{ color: 'var(--gold)' }}>₹{s.quote.toLocaleString('en-IN')}</span>}
              </a>
            ))}
        </div>

        {/* Requirements */}
        {requirements.length > 0 && (
          <div className="mb-8">
            <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Requirements</h2>
            {requirements.map((r) => (
              <div key={r.id} className="flex items-start gap-3 px-4 py-3 rounded-xl border mb-2" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: r.status === 'confirmed' ? 'var(--purple)' : 'var(--gold)' }} />
                <div>
                  <div className="text-sm" style={{ color: 'var(--text)' }}>{r.text}</div>
                  {r.subtext && <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{r.subtext}</div>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reminders */}
        {reminders.length > 0 && (
          <div>
            <h2 className="font-head font-black text-sm uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>Upcoming Reminders</h2>
            {reminders.filter((r) => !r.sent).map((r) => (
              <div key={r.id} className="flex items-center justify-between px-4 py-3 rounded-xl border mb-2" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <span className="text-sm" style={{ color: 'var(--text)' }}>📧 {r.daysBeforeEvent} day{r.daysBeforeEvent !== 1 ? 's' : ''} before event</span>
                <span className="text-xs font-head font-black" style={{ color: 'var(--text-muted)' }}>{r.scheduledDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create vendor page**

Create `event-app/app/events/[id]/vendor/page.tsx`:
```tsx
'use client'
import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import VendorEventView from '@/components/vendor/VendorEventView'
import { useEvent } from '@/hooks/useEvent'
import { subscribeToSheets } from '@/lib/sheets'
import { subscribeToRequirements } from '@/lib/requirements'
import { subscribeToReminders } from '@/lib/reminders'
import type { Sheet, Requirement, Reminder } from '@/types'

export default function VendorPage() {
  const { id } = useParams<{ id: string }>()
  const { event, loading } = useEvent(id)
  const [sheets, setSheets] = useState<Sheet[]>([])
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    if (!id) return
    const unsubs = [
      subscribeToSheets(id, setSheets),
      subscribeToRequirements(id, setRequirements),
      subscribeToReminders(id, setReminders),
    ]
    return () => unsubs.forEach((u) => u())
  }, [id])

  if (loading) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />
  if (!event) return <div style={{ padding: 32, color: 'var(--text-muted)' }}>Event not found or access denied.</div>

  return <VendorEventView event={event} sheets={sheets} requirements={requirements} reminders={reminders} />
}
```

- [ ] **Step 3: Commit**

```bash
git add event-app/app/events/\[id\]/vendor/ event-app/components/vendor/
git commit -m "feat(events): add vendor read-only event view"
```

---

### Task 13: Admin user management page

**Files:**
- Create: `event-app/app/events/admin/users/page.tsx`

- [ ] **Step 1: Create user management page**

Create `event-app/app/events/admin/users/page.tsx`:
```tsx
'use client'
import { useState, useEffect } from 'react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { getAllUsers, createUser } from '@/lib/users'
import { auth } from '@/lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import type { AppUser, UserRole } from '@/types'

export default function UsersPage() {
  const { isAdmin } = useAuth()
  const [users, setUsers] = useState<AppUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllUsers().then((u) => { setUsers(u); setLoading(false) })
  }, [])

  async function handleAddUser() {
    const name = prompt('Full name:')
    if (!name) return
    const email = prompt('Email address:')
    if (!email) return
    const password = prompt('Temporary password:')
    if (!password) return
    const roleInput = prompt('Role: admin / team / vendor') ?? 'team'
    const role: UserRole = ['admin', 'team', 'vendor'].includes(roleInput) ? (roleInput as UserRole) : 'team'

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await createUser(cred.user.uid, { name, email, role })
      setUsers((prev) => [...prev, { uid: cred.user.uid, name, email, role, createdAt: new Date() }])
      alert(`User ${name} created successfully.`)
    } catch (e: any) {
      alert(`Error: ${e.message}`)
    }
  }

  if (!isAdmin) return <div style={{ padding: 32, color: 'var(--text-muted)' }}>Access denied.</div>

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Topbar active="Team" />
      <div className="max-w-4xl mx-auto px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>— Admin</p>
            <h1 className="font-head font-black text-3xl tracking-tighter">Team & Users</h1>
          </div>
          <Button variant="primary" onClick={handleAddUser}>+ Add User</Button>
        </div>

        {loading ? <p style={{ color: 'var(--text-muted)' }}>Loading...</p> : (
          <div className="flex flex-col gap-2">
            {users.map((user) => (
              <div key={user.uid} className="flex items-center justify-between px-5 py-4 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-head font-black text-sm" style={{ background: 'var(--gold-dim)', color: 'var(--gold)', border: '1px solid var(--gold-border)' }}>
                    {user.name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-head font-black text-sm tracking-tight">{user.name}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{user.email}</div>
                  </div>
                </div>
                <Badge variant={user.role === 'admin' ? 'active' : user.role === 'team' ? 'upcoming' : 'draft'} label={user.role.charAt(0).toUpperCase() + user.role.slice(1)} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add event-app/app/events/admin/
git commit -m "feat(events): add admin user management page"
```

---

### Task 14: Firestore security rules

**Files:**
- Create: `event-app/firestore.rules`

- [ ] **Step 1: Write security rules**

Create `event-app/firestore.rules`:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper: get caller's role
    function role() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role;
    }

    function isAdmin() { return role() == 'admin'; }
    function isTeam()  { return role() == 'team'; }
    function isVendor(){ return role() == 'vendor'; }

    // Users: admins read all, users read own
    match /users/{uid} {
      allow read: if request.auth != null && (request.auth.uid == uid || isAdmin());
      allow write: if isAdmin();
    }

    // Events
    match /events/{eventId} {
      // Admin and team: full read/write
      allow read, write: if request.auth != null && (isAdmin() || isTeam());

      // Vendor: read only if assigned
      allow read: if request.auth != null && isVendor()
        && request.auth.uid in resource.data.assignedVendors;

      // Subcollections
      match /sheets/{sheetId} {
        allow read, write: if request.auth != null && (isAdmin() || isTeam());
        allow read: if request.auth != null && isVendor()
          && request.auth.uid in get(/databases/$(database)/documents/events/$(eventId)).data.assignedVendors;
      }

      match /requirements/{reqId} {
        allow read, write: if request.auth != null && (isAdmin() || isTeam());
        allow read: if request.auth != null && isVendor()
          && request.auth.uid in get(/databases/$(database)/documents/events/$(eventId)).data.assignedVendors;
      }

      match /notes/{noteId} {
        allow read, write: if request.auth != null && (isAdmin() || isTeam());
      }

      match /reminders/{reminderId} {
        allow read, write: if request.auth != null && (isAdmin() || isTeam());
        allow read: if request.auth != null && isVendor()
          && request.auth.uid in get(/databases/$(database)/documents/events/$(eventId)).data.assignedVendors;
      }
    }
  }
}
```

- [ ] **Step 2: Deploy rules**

```bash
cd event-app
firebase deploy --only firestore:rules
```
Expected: Rules deploy with no errors.

- [ ] **Step 3: Commit**

```bash
git add event-app/firestore.rules
git commit -m "feat(events): add Firestore security rules for role-based access"
```

---

### Task 15: Build, deploy to Vercel, connect domain

- [ ] **Step 1: Verify production build passes**

```bash
cd event-app
npm run build
```
Expected: Build completes with no TypeScript errors.

- [ ] **Step 2: Push to GitHub**

```bash
git push origin main
```

- [ ] **Step 3: Deploy to Vercel**

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Select the `Website` repository
4. Set **Root Directory** to `event-app`
5. Add all environment variables from `.env.local` in the Vercel dashboard
6. Click **Deploy**

Expected: Deployment succeeds, Vercel gives you a URL like `toucan-events.vercel.app`.

- [ ] **Step 4: Add custom domain**

1. In Vercel project settings → Domains → Add `event.toucanindia.in`
2. In your domain registrar DNS settings, add:
   ```
   Type: CNAME
   Name: event
   Value: cname.vercel-dns.com
   ```
3. Wait for DNS propagation (5–30 minutes)

Expected: `https://event.toucanindia.in` serves the app.

- [ ] **Step 5: Create first admin user**

1. Go to Firebase Console → Authentication → Add user manually (email + password)
2. Copy the UID of the new user
3. In Firestore Console → Create document at `users/{uid}`:
   ```json
   { "name": "Admin", "email": "your@email.com", "role": "admin", "createdAt": <timestamp> }
   ```
4. Sign in at `https://event.toucanindia.in/login`

Expected: Login works, dashboard loads.

- [ ] **Step 6: Final commit**

```bash
git add .
git commit -m "feat(events): complete Toucan Events webapp — all phases done"
```

---

## Summary

| Phase | What it delivers |
|---|---|
| Phase 1 | Working auth, dashboard, create event |
| Phase 2 | Full event detail — sheets, requirements, notes, team |
| Phase 3 | Email reminders via Gmail SMTP |
| Phase 4 | Vendor portal, security rules, live on Vercel |
