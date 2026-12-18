# HourlyHire Frontend

React.js frontend for the HourlyHire hourly workforce marketplace. Frontend only: React, JavaScript, JSX, HTML, CSS. Use mock data until backend APIs are provided.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Team and module ownership

| Member | Section | Module folder(s) | Branch prefix |
|---|---|---|---|
| Sneha | Admin | `modules/admin`, `layouts`, `components`, `styles` (foundation) | `feature/admin-dashboard` |
| Vishwajeeth | Admin | `modules/verification` (users, verification, categories) | `feature/admin-user-management` |
| Varun | Admin | `modules/complaints` | `feature/admin-complaints` |
| Kamal | Admin | `modules/analytics` | `feature/admin-analytics` |
| Sushmitha | Worker | `modules/worker` | `feature/worker-profile` |
| Sourabh Soni | Worker | `modules/attendance` | `feature/worker-attendance` |
| Nawaz | Worker | `modules/notifications`, `modules/reviews` | `feature/worker-bookings` |
| Praveen | Employer | `modules/auth`, `modules/employer` | `feature/employer-auth` |
| Suraj | Employer | `modules/discovery` | `feature/employer-search` |
| Vandhana | Employer | `modules/booking` | `feature/employer-booking` |
| Kumarswamy | Public | `modules/services` | `feature/public-website` |

## Routes

| Area | Prefix | Layout |
|---|---|---|
| Public + auth | `/` | `PublicLayout` |
| Admin | `/admin/*` | `AdminLayout` |
| Worker | `/worker/*` | `WorkerLayout` |
| Employer | `/employer/*` | `EmployerLayout` |

Each module exports its own routes in `modules/<name>/routes.jsx`. Replace the placeholder `element` with your page. The sidebar picks up any route that has a `label`. Do not edit `src/routes/index.jsx` or `App.jsx` without the team lead.

## Branches

- `main`: stable, demo-ready. Protected.
- `develop`: integration. Protected.
- `feature/<module>-<task>`: one per task, branched from `develop`.

## Daily workflow

```bash
git checkout develop && git pull origin develop
git checkout -b feature/worker-profile
# work, commit often
git pull origin develop --rebase
git push -u origin feature/worker-profile
# open a Pull Request into develop
```

Commit prefixes: `feat:` `fix:` `style:` `refactor:` `chore:` `docs:`

## Rules

1. Work only inside your own module folder. Coordinate before touching another member's files or shared folders (`components`, `layouts`, `styles`, `routes`).
2. Never commit directly to `main` or `develop`.
3. Use tokens from `src/styles/variables.css`. No hard-coded colors or fonts.
4. One component and one CSS file per component, named clearly.
5. Responsive on desktop, tablet and mobile.
6. Form validation plus success, error and empty states.
7. Mock data first. Keep API calls inside `src/services`.
8. Do not commit `node_modules`, `.env` or `dist`.
9. Every PR needs a screenshot (desktop and mobile) and one approval.
