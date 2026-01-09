# Roadmap: Team Finder

## Overview

Build a mobile-first web app for managing player profiles and generating balanced sports teams. Starting with Firebase infrastructure and Vue 3 scaffold, we'll layer in Firestore data persistence, admin authentication, player CRUD with image uploads, a public roster view, and finally the team generation algorithm that delivers the core value: fair, fast team creation at the field.

## Domain Expertise

None

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Firebase project setup, Vue 3 scaffold, Tailwind config
- [x] **Phase 2: Data Model & Firestore** - Player schema, Firestore rules, CRUD operations
- [x] **Phase 3: Admin Authentication** - Firebase Auth setup, admin login, protected routes
- [ ] **Phase 4: Player Management UI** - Admin CRUD interface for players with image upload
- [ ] **Phase 5: Public Roster View** - Mobile-first player listing with ratings display
- [ ] **Phase 6: Team Generation** - Player selection, balancing algorithm, team display

## Phase Details

### Phase 1: Foundation
**Goal**: Firebase project initialized, Vue 3 app scaffolded with Tailwind CSS, deployment pipeline working
**Depends on**: Nothing (first phase)
**Research**: Unlikely (established patterns)
**Plans**: TBD

Plans:
- [x] 01-01: Firebase project and Vue 3 scaffold
- [x] 01-02: Tailwind CSS and Firebase Hosting deployment

### Phase 2: Data Model & Firestore
**Goal**: Player data model implemented in Firestore with security rules and Vue composables for CRUD
**Depends on**: Phase 1
**Research**: Likely (Firebase Firestore setup)
**Research topics**: Firestore security rules syntax, Vue 3 + Firestore integration patterns, VueFire or manual SDK usage
**Plans**: TBD

Plans:
- [x] 02-01: Firestore setup and player schema
- [x] 02-02: Vue composables for player CRUD

### Phase 3: Admin Authentication
**Goal**: Single admin can log in, protected routes guard admin-only pages
**Depends on**: Phase 2
**Research**: Likely (Firebase Auth integration)
**Research topics**: Firebase Auth with Vue 3, Vue Router navigation guards, admin role verification
**Plans**: TBD

Plans:
- [x] 03-01: Firebase Auth setup and login page
- [x] 03-02: Route guards and auth state management

### Phase 4: Player Management UI
**Goal**: Admin can create, edit, delete players with profile pictures and skill ratings
**Depends on**: Phase 3
**Research**: Likely (Firebase Storage for images)
**Research topics**: Firebase Storage upload patterns, client-side image compression, linking Storage URLs to Firestore documents
**Plans**: TBD

Plans:
- [ ] 04-01: Player form with skill inputs
- [ ] 04-02: Image upload to Firebase Storage
- [ ] 04-03: Player list with edit/delete actions

### Phase 5: Public Roster View
**Goal**: Anyone can view player roster with names, photos, ratings, and skills on mobile
**Depends on**: Phase 4
**Research**: Unlikely (internal UI patterns from earlier phases)
**Plans**: TBD

Plans:
- [ ] 05-01: Public roster page with player cards
- [ ] 05-02: Player detail view with skill breakdown

### Phase 6: Team Generation
**Goal**: Select players, generate balanced teams using tier-based algorithm, re-shuffle for variety
**Depends on**: Phase 5
**Research**: Unlikely (algorithm defined in REBUILD-PROMPT.md, internal patterns)
**Plans**: TBD

Plans:
- [ ] 06-01: Player selection interface
- [ ] 06-02: Team balancing algorithm implementation
- [ ] 06-03: Team display with re-shuffle option

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete | 2026-01-09 |
| 2. Data Model & Firestore | 2/2 | Complete | 2026-01-09 |
| 3. Admin Authentication | 2/2 | Complete | 2026-01-09 |
| 4. Player Management UI | 0/3 | Not started | - |
| 5. Public Roster View | 0/2 | Not started | - |
| 6. Team Generation | 0/3 | Not started | - |
