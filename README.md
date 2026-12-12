# Smart Student Management

A **Smart B.Tech Student Portal** — a multi-page, frontend-only academic management demo built with plain HTML, CSS, and JavaScript. It bundles student login, a dashboard, student/marks management, results, charts, PDF export, QR codes, and search into a set of static pages.

## Tech Stack

- **HTML5 / CSS3 / vanilla JavaScript** (no framework, no build step)
- **AOS** 2.3.4 — scroll animations
- **Font Awesome** 6.5.2 — icons
- **Google Fonts — Inter** — typography
- Shared stylesheet: `assets/css/design-system.css`
- Per-page scripts under `assets/js/`

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Redirects to the login page |
| `login.html` | Student / Admin login (role switcher) |
| `dashboard.html` | Main dashboard |
| `student-management.html` | Manage students |
| `marks-management.html` | Manage marks |
| `charts.html` | Charts / analytics |
| `result-card.html` | Student result card |
| `print-result.html` | Print result |
| `pdf-export.html` | Export result as PDF |
| `qr-code.html` | Result QR code |
| `search-system.html` | Search students/results |
| `firebase.html` | Firebase-related page |

## Demo Credentials

Shown on the login page and hardcoded in `assets/js/login.js`:

- **Student:** `STU1001` / `student123`
- **Admin:** `admin@college.edu` / `admin123`

## Setup & Run

This is a static site — there is nothing to install or build. Open the pages directly in a browser, or serve the folder with any static server, e.g.:

```bash
# from the project root
python -m http.server 8000
# then open http://localhost:8000/login.html
```

## Project Structure

```
smart-student-management/
├── index.html
├── login.html
├── dashboard.html
├── student-management.html
├── marks-management.html
├── charts.html
├── result-card.html
├── print-result.html
├── pdf-export.html
├── qr-code.html
├── search-system.html
├── firebase.html
└── assets/
    ├── css/   (design-system.css, login.css, ...)
    └── js/    (login.js, dashboard.js, student-management.js, ...)
```

## Limitations

- **Frontend-only demo** — the repository contains only HTML/CSS/JS pages and assets; there is no server-side code or database.
- **Hardcoded credentials** — login is validated client-side against a fixed `demoUsers` object and is not secure.
- **Firebase not wired up** — a `firebase.html` page and a "connect to Firebase later" note exist, but Firebase is not used for authentication or data storage.
- **College/portfolio project** — not intended for production use.
