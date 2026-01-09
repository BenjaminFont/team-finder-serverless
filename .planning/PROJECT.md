# Team Finder

## What This Is

A mobile-first web app for managing player profiles with skill ratings and generating balanced sports teams. When friends gather to play soccer, basketball, or other sports, Team Finder eliminates biased picks and arguments by algorithmically distributing players into fair teams based on their skills.

## Core Value

Fair, fast team generation that works on your phone at the field.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Player profiles with name, overall rating (1-99), optional profile picture, optional phone number (admin-only visibility)
- [ ] Six skill categories per player: Speed, Dribbling, Endurance, Shooting, Physicality, Passing (each 1-100)
- [ ] Overall rating calculated as average of six skill ratings
- [ ] Team balancing algorithm: tier-based sorting + random shuffle within tiers + greedy distribution to lowest-total team
- [ ] Support for 2-9 teams with player count >= team count
- [ ] Admin authentication (single admin, username/password)
- [ ] Admin CRUD for players: add, edit, delete, upload profile pictures
- [ ] Public player roster view (names, photos, ratings, skills visible to all)
- [ ] Public team creation: select players, generate balanced teams, re-shuffle for variety
- [ ] Mobile-first responsive design optimized for field-side use
- [ ] Team generation under 2 seconds

### Out of Scope

- Multiple user accounts — single admin is sufficient for friend group use case
- Groups or organizations — one shared player pool keeps it simple
- User registration — no need for public accounts
- Match history or results tracking — focus is on team creation, not record keeping
- Voting or achievements — adds complexity without core value
- Analytics — not needed for casual friend group usage

## Context

This is for casual sports games among friends. The problem: manual team picking leads to biased selections, strong players clustering together, and arguments about fairness. The solution: maintain skill ratings for regular players and let an algorithm handle fair distribution.

Primary use case: Standing at the field with 10-20 people, quickly selecting who's playing today and generating 2-4 balanced teams on a phone.

Reference specification: `REBUILD-PROMPT.md` contains the detailed algorithm, user flows, UI pages, data model, and business rules.

## Constraints

- **Budget**: Firebase free tier (Spark plan) only — design for minimal reads/writes/storage
- **Platform**: Firebase ecosystem — Firestore, Storage, Hosting, Authentication
- **Frontend**: Vue 3 with Tailwind CSS
- **Mobile**: Mobile-first design — must work well on phone screens at the field
- **Performance**: Team generation under 2 seconds

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Firebase full stack | All-in-one serverless platform, generous free tier, simple auth | — Pending |
| Vue 3 + Tailwind CSS | Fast to build, mobile-first utilities, good DX | — Pending |
| Single admin model | Friend group use case doesn't need multi-user, reduces complexity | — Pending |
| Tier-based balancing algorithm | Ensures skill spread while adding variety through shuffling | — Pending |
| Firebase Storage for images | Integrated with auth rules, simpler than external hosting | — Pending |

---
*Last updated: 2026-01-09 after initialization*
