# Summit Movie Theater — React Starter

This is the starter repo for the Summit full-stack software engineering program's React track.

**All students clone this same repo and build the same movie theater app.** Every lesson in the React, APIs, Axios, and Postman courses adds to the files already here. By the end of the track you will have a fully working full-stack ticketing app ready for the real-server exam.

---

## Quick Start

```bash
git clone <this-repo-url>
cd summit-react-starter
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — you should see the starter nav and placeholder pages.

---

## What's Already Set Up

| File / Folder | Purpose |
|---|---|
| `package-lock.json` | npm lockfile used to keep installs consistent across lessons and exams |
| `src/main.jsx` | App entry point — renders `<App />` inside `<BrowserRouter>` |
| `src/App.jsx` | Route table — `/`, `/cart`, `/checkout`, `/account`, `/api-lab` |
| `src/components/NavigationBar.jsx` | Header with brand, nav links, cart badge |
| `src/pages/` | One stub file per route — you build each one out |
| `src/data/movies.js` | The canonical 4-movie catalog (Skyline Rescue, Midnight Comet, Laugh Track, Signal in the Snow) |
| `src/api/index.js` | Axios instance + named helpers (`pingServer`, `getProjects`, `getBusinesses`, …) |
| `src/styles/index.css` | Base styles — navbar, movie grid, controls, cart, forms |
| `.env.example` | Template for `VITE_API_BASE_URL` — copy to `.env.local` |

---

## Branch + PR Workflow

Work on a feature branch for every exam, not on `main`:

```bash
git checkout -b feature/YOUR-NAME-react-exam
# ... build ...
git add .
git commit -m "Completed React capstone milestone 3"
git push origin feature/YOUR-NAME-react-exam
# → open a Pull Request on GitHub
```

Keep the **same clone** across all exams (React → API Lab → Server → Database → Full-Stack). Each exam adds to what's already there.

---

## Run Exam Checks

```bash
npm run test:react   # React contract tests (Exam 5)
npm run test:e2e     # Browser flow checks (Exam 5)
npm run test:api     # API client tests (Exam 6)
```

Tests must pass green before you submit your PR.

---

## Environment Variables

| Variable | Default | When to change |
|---|---|---|
| `VITE_API_BASE_URL` | `https://remote-api.summitcode.studio` | After the Server exam, switch to `http://localhost:5070` to point at your own ASP.NET Core API |

---

## Course Sections → Files

| Sections | What you build | Where |
|---|---|---|
| 14-18 | Components, props, state, events | `src/components/`, `src/pages/HomePage.jsx` |
| 27-36 | Routing, lists, rendering, filtering | `src/App.jsx`, `src/pages/HomePage.jsx` |
| 37-46 | Context API, state management, auth | `src/context/`, all pages |
| 47-55 | Dashboard, CRUD, HOC patterns | `src/pages/AccountPage.jsx` |
| 56-68 | Advanced routing, auth flow, CI/CD | all files |
| APIs 1-6 | API concepts (with Postman) | `src/pages/ApiLabPage.jsx` |
| Axios 1-7 | Axios client and request patterns | `src/api/index.js`, `ApiLabPage.jsx` |
| Server 1-7 | ASP.NET Core backend | `server/` (created under this repo during the Server course) |
