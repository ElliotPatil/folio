# FOLIO

> **Everything worth pursuing.**

FOLIO is a personal space for collecting the interests, ambitions, goals, events, plans, and resources that matter to you.

It is designed to get ideas out of your head and into a place you can return to — without turning every interest into another task, streak, or productivity target.

FOLIO is being built as a private, personal repository for the things you want to explore and pursue over the coming years.

---

## Why FOLIO?

Ideas often live in too many places: saved links, notes, screenshots, browser tabs, and half-remembered plans.

FOLIO brings them together in one organised space.

A hobby can have events worth attending, goals worth working towards, a personal roadmap, and resources worth keeping. Some ambitions will have clear milestones. Others can remain open-ended until you are ready to act.

**Capture first. Organise when useful. Pursue at your own pace.**

## Core concepts

| Area | Purpose |
| --- | --- |
| **Hobbies** | User-created spaces for interests such as running, chess, coding, or business. |
| **Events** | Real-world events connected to an interest, with dates, locations, source links, and notes. |
| **Goals** | Outcomes you want to work towards, with optional milestones and target dates. |
| **My Plan** | Your own approach, roadmap, learning path, and next steps. |
| **Resources** | Videos, articles, courses, documents, tools, and useful links. |
| **Quick Dump** | A low-friction inbox for ideas you do not want to organise immediately. |
| **Archive** | A home for completed, paused, or outdated pursuits that you may want to revisit. |

Hobbies and goals are user-created. FOLIO should not force people into a predefined catalogue or require every item to have a deadline.

## Product principles

1. **Personal, not prescriptive.** FOLIO adapts to the way a person organises their interests.
2. **Capture without commitment.** Saving an idea does not create an obligation to act on it.
3. **Flexible structure.** Milestones and dates are optional, not mandatory fields for every goal.
4. **Useful context.** Keep source links and notes with the events and resources they describe.
5. **Calm by default.** No streaks, productivity scores, or pressure-driven notifications.
6. **Local-first.** Personal information should remain under the user's control. The first version is planned to work without an account or cloud backend.

## Experience

The main areas of the app are:

- **Overview** — a calm starting point showing your hobbies and active goals.
- **Quick Dump** — capture an idea quickly and sort it later.
- **Hobbies** — browse and manage your custom interest folders.
- **Goals** — see ambitions across different hobbies.
- **Archive** — keep older pursuits without cluttering the active workspace.

Inside a hobby, related events, goals, plans, and resources are brought together.

## Design direction

FOLIO uses a warm, editorial visual language:

- Warm cream: `#F4F0E7`
- Golden brown: `#B9823F`
- Deep charcoal: `#242720`
- Muted secondary: `#D9D0BF`
- Burnt orange accent: `#D97732`

The interface should feel clear and considered, with restrained borders, comfortable spacing, readable typography, and responsive layouts.

## Technology direction

The initial version is planned as a lightweight, static web application using:

- HTML, CSS, and modular JavaScript
- Browser storage for local-first persistence (IndexedDB for structured app data)
- Vercel for static hosting
- Progressive Web App support so it can be installed on supported devices

The first milestone does not require accounts, a server, a database service, or cloud synchronisation. Those decisions can be revisited only if a real need emerges.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the initial structure and technical boundaries.

## Project status

**Stage: Foundation and UI**

The project is at the beginning of development. The product model, design direction, and initial architecture are being established before the main app experience is implemented.

Planned milestones:

1. Establish the visual foundation and responsive app shell.
2. Build hobby creation and browsing.
3. Add the core sections within a hobby.
4. Add goals, Quick Dump, and Archive.
5. Add local persistence and data export/import.
6. Add PWA installation support and deploy through Vercel.
7. Test the experience on desktop and mobile.

These are development milestones, not a required workflow for FOLIO users.

## Development

The first implementation is intended to stay dependency-light. Local development instructions will be added alongside the application scaffold.

## Privacy

FOLIO is intended to hold personal plans and interests. The initial architecture keeps data in the user's browser and does not send it to a remote service. Clearing browser site data may remove locally stored information, so export and import are planned as important safeguards.

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
