# Toucan Events — Web App Design Spec

**Date:** 2026-03-31
**Project:** toucanindia.in/event
**Status:** Approved

---

## Overview

A web-based event tracking and management app for Toucan India's internal team. Admins and team members manage events end-to-end — from creation to vendor coordination and reminders. Vendors get limited read-only access to their assigned events.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router) |
| Auth | Firebase Authentication |
| Database | Firestore (Firebase) |
| File Storage | Firebase Storage |
| Email | Gmail SMTP via Firebase Cloud Functions |
| Hosting | Vercel (free tier) |
| Domain | toucanindia.in/event via Vercel proxy |
| Fonts | Cabinet Grotesk (Fontshare) + Instrument Sans (Google Fonts) |

---

## Roles & Permissions

### Admin (owner)
- Full access to all events
- Create, edit, delete events
- Upload and manage documents
- Assign team members and vendors to events
- Set and send email reminders
- Manage user accounts and roles

### Team
- View all events
- Add and edit notes, artists, and requirements
- Upload documents to events
- Cannot delete events or manage users

### Vendor
- Access only to events they are explicitly assigned to by Admin
- Read-only view of their assigned event
- Receive email reminders for their events
- Cannot edit any data

---

## Pages & Routes

### `/event` — Dashboard
- List of all events (cards) with: event name, type, date, venue, status badge, quoted value, assigned avatars
- Stats row: total events, active this month, total quoted value, reminders pending
- Filter tabs: All / Active / Upcoming / Draft / Completed
- Search bar
- `+ New Event` button
- Urgent indicator on events with overdue reminders or missing vendor sheets

### `/event/new` — Create Event
- Form fields: event name, event type (wedding, corporate, birthday, concert, other), date, venue, client name
- On submit: creates Firestore document, redirects to `/event/[id]`

### `/event/[id]` — Event Detail
Four main sections (left column) + sidebar (right column):

**Left:**
1. **Production & Vendor Sheets** — upload PDF/Excel files with optional quote amount; list of uploaded files with name, size, date, quote
2. **Artists & Special Requirements** — add text entries with a subtitle/note; each entry has a status dot (confirmed = purple, pending = gold)
3. **Client Notes & Additions** — freetext notes added by any team member; shows author name and date; gold left-border accent
4. **Team & Vendors Assigned** — pill list of assigned users with role label; admin can add/remove

**Sidebar:**
1. **Overview** — event date, days away, total quoted value (sum of sheet quotes), vendor count, open notes count
2. **Reminders** — list of scheduled reminders with recipient group and date; `+ Set` to add new
3. **Progress Timeline** — visual timeline: Event Created → Sheet Uploaded → 7-Day Reminder → Final Reminder → Event Day

### `/event/[id]/vendor` — Vendor View
- Stripped-down read-only version of the event detail
- Shows only: event name, date, venue, their assigned sheet/quote, requirements relevant to them, upcoming reminders
- No edit controls visible
- Access controlled by Firestore security rules — vendor uid must be in the event's `assignedVendors` array

### `/event/login` — Sign In
- Email/password login via Firebase Auth
- Admin creates accounts for team and vendors via a simple `/event/admin/users` page (no self-signup flow)

---

## Data Model (Firestore)

### `users/{uid}`
```
role: "admin" | "team" | "vendor"
name: string
email: string
createdAt: timestamp
```

### `events/{eventId}`
```
name: string
type: string
date: timestamp
venue: string
clientName: string
status: "draft" | "active" | "upcoming" | "completed"
createdBy: uid
createdAt: timestamp
assignedTeam: uid[]
assignedVendors: uid[]
totalQuote: number  // stored and updated whenever a sheet is added/removed
```

### `events/{eventId}/sheets/{sheetId}`
```
fileName: string
fileUrl: string (Firebase Storage URL)
fileSizeKb: number
quote: number
uploadedBy: uid
uploadedAt: timestamp
```

### `events/{eventId}/requirements/{reqId}`
```
text: string
subtext: string
status: "confirmed" | "pending"
addedBy: uid
addedAt: timestamp
```

### `events/{eventId}/notes/{noteId}`
```
body: string
addedBy: uid
addedByName: string
addedAt: timestamp
```

### `events/{eventId}/reminders/{reminderId}`
```
daysBeforeEvent: number
recipients: "all" | "team" | "vendors"
scheduledDate: timestamp
sent: boolean
sentAt: timestamp | null
```

---

## Email Reminders

- Implemented as Firebase Cloud Functions (scheduled trigger)
- A Cloud Function runs daily, checks for reminders where `scheduledDate <= today` and `sent == false`
- Sends email via Gmail SMTP (nodemailer) to all recipients in the reminder's recipient group
- Email contains: event name, date, venue, a summary of requirements, and a link to the vendor view
- After sending, marks `sent: true` and records `sentAt`
- Admin can also manually trigger a reminder from the event detail page ("Send Reminder" button)

---

## Design System

- **Theme:** Dark, premium — `#0a0a0f` background, `#111118` surface cards
- **Accent:** Gold `#e8b86d` for primary actions, quotes, highlights
- **Status colors:** Green `#4ade80` (active/confirmed), Amber `#e8b86d` (upcoming/pending), Red `#f87171` (urgent), Muted (draft)
- **Typography:** Cabinet Grotesk (headings, numbers, labels, buttons — weights 700–900) + Instrument Sans (body, metadata, notes — weights 400–600)
- **Border radius:** 8–14px on cards, 6–9px on rows, 20–30px on pills/badges
- **Motion:** Staggered `fadeUp` animation on card load; hover `translateY(-1px)` with shadow on interactive elements

---

## Deployment

1. Build Next.js app, deploy to Vercel
2. In Vercel: add `toucanindia.in` as a custom domain
3. In domain DNS: add a CNAME or A record pointing `toucanindia.in/event` to Vercel
4. Firebase project: enable Authentication (email/password), Firestore, Storage, Cloud Functions
5. Set Gmail SMTP credentials as Firebase environment secrets

---

## Out of Scope

- Client login portal (clients do not get accounts)
- Payment processing or invoice generation
- Mobile app (responsive web only)
- Multi-language support
