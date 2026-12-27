# FOLIO — Initial Architecture

This document describes the intended starting architecture. It is a plan for the first implementation, not a claim that every layer already exists.

## 1. Goals and constraints

The first version should be:

- **Local-first:** core features work without an account, API, or network connection after the app has loaded.
- **Simple to develop:** use browser-native technologies and avoid unnecessary frameworks or services.
- **Installable:** structured so PWA support can be added without redesigning the app.
- **Responsive:** usable on desktop and mobile.
- **Portable:** user data can eventually be exported and restored.
- **Maintainable:** keep UI, domain logic, and persistence separate as the app grows.

### Initial non-goals

- User accounts or authentication
- Cloud database or cross-device sync
- Social feeds, sharing, or public profiles
- Streaks, productivity scores, or forced daily workflows
- Automatic event scraping as a dependency of the core experience

These can be reconsidered later, but should not complicate the first release.

## 2. Proposed technology

| Concern | Initial choice |
| --- | --- |
| Markup | HTML |
| Styling | CSS with design tokens |
| Application logic | Vanilla JavaScript using ES modules |
| Structured local data | IndexedDB |
| Small UI preferences | localStorage |
| Hosting | Vercel static deployment |
| Installability | Web App Manifest + Service Worker |

No framework or backend is required for the initial milestone. If the app becomes complex enough to justify a framework, that decision should be made deliberately rather than by default.

## 3. Application structure

Proposed directory layout:

```text
folio/
├── index.html
├── README.md
├── ARCHITECTURE.md
├── LICENSE
├── manifest.webmanifest
├── service-worker.js
├── assets/
│   ├── icons/
│   └── images/
└── src/
    ├── app.js
    ├── styles/
    │   ├── tokens.css
    │   ├── base.css
    │   ├── layout.css
    │   └── components.css
    ├── components/
    │   ├── sidebar.js
    │   ├── hobby-card.js
    │   └── modal.js
    ├── pages/
    │   ├── overview.js
    │   ├── hobbies.js
    │   ├── hobby-detail.js
    │   ├── goals.js
    │   ├── quick-dump.js
    │   └── archive.js
    ├── data/
    │   ├── models.js
    │   └── defaults.js
    ├── storage/
    │   ├── database.js
    │   └── repositories.js
    └── utils/
        ├── dates.js
        └── ids.js
```

Keep this structure lightweight. Files should be introduced when their responsibilities exist; do not create empty abstractions just to match the diagram.

## 4. Product areas and navigation

The app shell provides persistent navigation to:

- Overview
- Quick Dump
- Hobbies
- Goals
- Archive

Hobbies are created by the user. Selecting one opens its detail view, which groups:

- Events
- Goals
- My Plan
- Resources

A goal may be associated with a hobby or remain independent. A hobby may have many events, goals, plans, and resources.

## 5. Domain model

Use stable IDs and timestamps so records can be linked and migrated safely.

### Hobby

```js
{
  id: "uuid",
  name: "Running",
  description: "",
  createdAt: "ISO-8601",
  updatedAt: "ISO-8601",
  archivedAt: null
}
```

### Goal

```js
{
  id: "uuid",
  hobbyId: "uuid-or-null",
  title: "Complete a marathon",
  description: "",
  status: "active",
  targetDate: null,
  milestones: [],
  createdAt: "ISO-8601",
  updatedAt: "ISO-8601",
  archivedAt: null
}
```

Suggested goal statuses: `active`, `paused`, `completed`.

Milestones are optional. A goal should remain valid without a deadline or a milestone list.

### Event

```js
{
  id: "uuid",
  hobbyId: "uuid-or-null",
  title: "City Marathon",
  date: null,
  endDate: null,
  location: "",
  sourceUrl: "",
  notes: "",
  lastVerifiedAt: null,
  createdAt: "ISO-8601",
  updatedAt: "ISO-8601"
}
```

Event dates and details may change. Keep the source URL and make it clear that saved event information should be checked with the organiser before making real-world plans. FOLIO should not imply that an event is officially verified just because a link was saved.

### Resource

```js
{
  id: "uuid",
  hobbyId: "uuid-or-null",
  goalId: "uuid-or-null",
  title: "Beginner running guide",
  type: "article",
  url: "",
  notes: "",
  createdAt: "ISO-8601"
}
```

Resource types can start as simple labels (for example: article, video, course, document, tool, other) and remain extensible.

### Plan

```js
{
  id: "uuid",
  hobbyId: "uuid",
  content: "",
  updatedAt: "ISO-8601"
}
```

The first version can treat My Plan as one editable document per hobby. More detailed steps or milestones can be introduced later if needed.

### Quick Dump item

```js
{
  id: "uuid",
  content: "",
  createdAt: "ISO-8601",
  sortedAt: null,
  destinationType: null,
  destinationId: null
}
```

Quick Dump is an inbox, not a task queue. Items can be organised later or simply remain there.

## 6. Data relationships

- A hobby can have many goals, events, and resources.
- A goal can optionally belong to one hobby.
- A resource can optionally link to a hobby and/or a goal.
- A hobby has one initial My Plan document.
- Quick Dump items are independent until the user chooses to organise them.
- Archiving should preserve records and their relationships rather than permanently deleting them.

For the first version, use explicit IDs and repository functions to read and write records. Avoid storing duplicated copies of related objects inside multiple records.

## 7. Persistence boundary

All personal application data is stored locally in IndexedDB.

The UI should not call IndexedDB directly. It should use a small storage/repository layer with operations such as:

- `getAllHobbies()`
- `createHobby(data)`
- `updateHobby(id, changes)`
- `archiveHobby(id)`
- `getGoals(filters)`
- `saveGoal(data)`
- `saveEvent(data)`
- `saveResource(data)`
- `saveQuickDumpItem(data)`

This keeps the interface independent from the storage implementation and makes future migrations easier.

Use localStorage only for small, non-critical preferences (for example, sidebar state or the last-opened view), not as the primary database.

### Data safety

- Add export and import before treating FOLIO as the only copy of important personal information.
- Validate imported data before writing it.
- Handle missing or older fields with a versioned migration path.
- Do not silently discard user data when a record cannot be parsed.
- Explain that clearing browser site data can erase local records.

## 8. UI and design system

Initial design tokens:

```css
:root {
  --color-background: #F4F0E7;
  --color-primary: #B9823F;
  --color-text: #242720;
  --color-secondary: #D9D0BF;
  --color-accent: #D97732;
}
```

The visual direction is warm, minimal, and editorial. Use consistent spacing, typography, focus states, and component patterns. Keep the sidebar and navigation clear, and make mobile layouts feel intentional rather than compressed desktop layouts.

## 9. PWA and deployment

PWA support is a planned milestone, not a prerequisite for the first UI commit.

- Add a web app manifest with app name, short name, theme colors, display mode, and icons.
- Add a service worker for a carefully scoped app-shell cache.
- Keep the first cache strategy conservative; do not cache personal data as static assets.
- Test installation and offline app-shell behaviour on supported browsers.
- Deploy the static site through Vercel from the `main` branch.

A service worker must be updated when cached application assets change, and the app should provide a safe path for users to receive new versions.

## 10. Suggested implementation order

1. Design tokens, base styles, responsive app shell, and navigation.
2. Overview screen with empty states.
3. Create, list, rename, and archive hobby folders.
4. Hobby detail view with Events, Goals, My Plan, and Resources sections.
5. Goal and milestone management.
6. Quick Dump and organise flow.
7. IndexedDB persistence and error states.
8. Export/import and data versioning.
9. PWA manifest, service worker, and install testing.
10. Vercel deployment and cross-device browser testing.

## 11. Architectural rule of thumb

Build the smallest useful version of each layer. Keep the product flexible, keep personal data local, and add complexity only when a real use case requires it.
