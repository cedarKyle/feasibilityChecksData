# Architectural Design Feasibility Checks App

## Problem

Land planning and architectural feasibility reviews involve tracking dozens of interdependent checks — zoning, environmental, drainage, trees, easements, parking, fire access, and more. Today these live in static spreadsheets and PDFs that are hard to maintain, filter, and share across project stakeholders (owners, civil engineers, architects, arborists).

## Goal

Build a web app that presents all feasibility checks in a dynamic, editable table that any team member can add to, update, and filter — replacing the static "Land Planning Checklist" PDF.

---

## Data Model

Each feasibility check row contains:

| Field | Type | Description |
|---|---|---|
| `id` | UUID | Unique identifier |
| `task` | string | Check name (e.g. "Zoning Analysis", "Geotech") |
| `description` | text | What needs to be determined or reviewed |
| `influences` | text | What parts of the design this check impacts |
| `notes` | text | Responsible party, guidance, and context |
| `status` | enum | `not_started` · `in_progress` · `complete` · `blocked` |
| `responsible_party` | string | Who owns this check (Owner, Civil, Architect, etc.) |
| `region_tag` | string[] | Applicability tags (e.g. "Austin Only", "All") |
| `project_id` | FK | Links check to a specific project/site |
| `created_at` | timestamp | When the check was added |
| `updated_at` | timestamp | Last modification time |

### Seed Data (from Land Planning Checklist)

The app ships pre-loaded with these standard checks:

1. **Zoning Analysis** — setbacks, height, impervious, FAR, building coverage, rezoning asks
2. **Environmental Study** — contamination issues
3. **Geotech** — boring locations, soil samples, underground water/cave formations
4. **Drainage / Flood Plains** — flood plain locations, critical water quality zones, detention ponds, watershed
5. **Trees** — tree locations, half critical root zones, special species (Post Oak), Austin Tree Ordinance
6. **Tree Health** — arborist health assessment
7. **Trash** — municipal vs. private, dumpster locations/sizing
8. **Easements** — drainage, electrical, gas/petroleum, 3-D components
9. **Parking** — code-required + market rate + guest parking
10. **Loading** — code-required loading, truck maneuvering
11. **ROW Adjustments** — right-of-way requests, developable site area
12. **Seller Agreements / Deed Restrictions** — contract impediments
13. **Topography** — slope impacts on access, drainage, foundations, utilities
14. **Site Access** — curb cuts, min distance from intersections
15. **FD Access** — fire department access, hammerhead turns, hose pull distance
16. **Subchapter E – Commercial Design Standards** — applicability review
17. **Subchapter E – Internal Circulation & 90° Parking** — 5-acre / 3-acre triggers, sidewalks
18. **Subchapter F – McMansion** — SF-3 applicability, Gross Floor Area definition
19. **Neighborhood Plans** — local plan overlay rules

Users can add custom checks beyond these at any time.

---

## Tech Stack

| Layer | Choice | Rationale |
|---|---|---|
| Frontend | **React + TypeScript** | Component model fits a table-heavy UI; strong typing for the data model |
| Table UI | **TanStack Table (v8)** | Sorting, filtering, column resizing, inline editing out of the box |
| Styling | **Tailwind CSS** | Rapid styling without fighting a component library |
| Backend | **Node.js + Express** | Lightweight REST API |
| Database | **PostgreSQL** | Relational model fits the structured check data; supports JSON columns for flexible metadata |
| ORM | **Prisma** | Type-safe queries, easy migrations |
| Auth | **Clerk or Auth.js** | Drop-in auth so team members each have accounts |

---

## Core Features (MVP)

### 1. Project Dashboard
- List of projects (sites) the user has access to
- Create new project with basic info (name, address, acreage)

### 2. Feasibility Check Table
- Full-width, scrollable table displaying all checks for a project
- Columns: Status, Task, Description, Influences, Notes, Responsible Party, Region Tags
- **Inline editing** — click any cell to edit in place
- **Add row** — button at bottom to append a new custom check
- **Delete row** — remove checks that don't apply to this project
- **Sort** by any column
- **Filter** by status, responsible party, or region tag
- **Search** across all text fields

### 3. Status Tracking
- Color-coded status badges: gray (not started), blue (in progress), green (complete), red (blocked)
- Progress bar at top showing % of checks complete

### 4. Seed Template
- New projects auto-populate with the 19 standard checks from the Land Planning Checklist
- Users can skip seeding and start with an empty table

---

## Future Features (Post-MVP)

- **File attachments** — attach surveys, reports, FEMA maps to individual checks
- **Comments / activity log** — threaded discussion per check
- **Role-based permissions** — Owner, Civil Engineer, Architect roles with scoped edit access
- **Notifications** — email/Slack alerts when a check status changes or is assigned
- **PDF / CSV export** — generate a formatted checklist for client delivery
- **Duplicate project** — clone an existing project's checks as a starting template
- **Conditional checks** — auto-show/hide checks based on project attributes (e.g., acreage > 3 triggers Subchapter E review)
- **Map integration** — link to FEMA flood maps, GIS layers for visual context

---

## Proposed File Structure

```
feasibilityChecks/
├── prisma/
│   ├── schema.prisma          # Data model
│   └── seed.ts                # 19 standard checks seed data
├── src/
│   ├── server/
│   │   ├── index.ts           # Express app entry
│   │   ├── routes/
│   │   │   ├── projects.ts    # CRUD for projects
│   │   │   └── checks.ts     # CRUD for feasibility checks
│   │   └── middleware/
│   │       └── auth.ts        # Auth middleware
│   ├── client/
│   │   ├── App.tsx            # Root component + routing
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx  # Project list
│   │   │   └── Project.tsx    # Single project view with table
│   │   ├── components/
│   │   │   ├── CheckTable.tsx # TanStack Table with inline edit
│   │   │   ├── AddCheckRow.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   └── FilterBar.tsx
│   │   └── hooks/
│   │       └── useChecks.ts   # Data fetching + mutations
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create a project (optionally seed checks) |
| GET | `/api/projects/:id` | Get project details |
| DELETE | `/api/projects/:id` | Delete a project |
| GET | `/api/projects/:id/checks` | List all checks for a project |
| POST | `/api/projects/:id/checks` | Add a new check |
| PATCH | `/api/checks/:id` | Update a check (any field) |
| DELETE | `/api/checks/:id` | Delete a check |

---

## Implementation Plan

### Phase 1 — Scaffold & Data Layer
- Initialize project with Vite + React + TypeScript
- Set up Tailwind CSS
- Define Prisma schema (Project, Check models)
- Write seed script with the 19 standard checks
- Set up Express server with basic CRUD routes

### Phase 2 — Table UI
- Build `CheckTable` component with TanStack Table
- Implement inline cell editing with auto-save
- Add row creation and deletion
- Add sorting, filtering, and search

### Phase 3 — Status & Polish
- Status badges and progress bar
- Filter bar for status / responsible party / region
- Responsive layout for smaller screens
- Error handling and loading states

### Phase 4 — Auth & Multi-Project
- Integrate auth (Clerk or Auth.js)
- Project dashboard with create / select / delete
- Seed template option on project creation

---

## Open Questions

1. **Deployment target** — self-hosted, Vercel + managed DB, or Docker?
2. **Multi-user collaboration** — do multiple people edit the same project simultaneously (real-time sync needed)?
3. **Offline support** — do field teams need to use this without internet?
4. **Custom check templates** — should users be able to create reusable check templates beyond the default 19?
