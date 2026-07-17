# Arch Technologies Web Development Project

**Intern:** Iman Fatima  
**Stack:** Vanilla HTML5 · CSS3 · JavaScript (ES2020+) · No frameworks · No build tools

This project contains two deliverables built as part of the Arch Technologies Web Development Internship:

1. **Portfolio Site** — A personal portfolio website for Iman Fatima
2. **To-Do App** — A browser-based task manager with localStorage persistence

---

## 📁 Project Structure

```
Project_1/
├── Portfolio_Site/        # Personal portfolio website
│   ├── index.html
│   ├── css/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── sections/      # Per-section styles
│   └── js/
│       ├── data.js        # Portfolio content
│       ├── render.js      # Pure render functions
│       ├── nav.js         # Navigation & smooth scroll
│       ├── contact.js     # Contact form validation
│       └── main.js        # Bootstrap entry point
│
├── ToDo_App/              # Task manager application
│   ├── index.html
│   ├── css/
│   └── js/
│       ├── model.js       # Task state & validation
│       ├── storage.js     # localStorage adapter
│       ├── render.js      # Pure render functions
│       ├── events.js      # Event delegation
│       └── main.js        # Bootstrap entry point
│
├── tests/
│   ├── portfolio/         # Portfolio smoke tests
│   └── todo/              # ToDo app smoke tests
│
├── package.json
├── vitest.config.js
└── README.md
```

---

## 🚀 Running the Projects

Both apps are plain HTML/CSS/JS — they must be served over HTTP (not opened as `file://`) because they use ES modules.

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- `serve` package (install once globally):

```bash
npm install -g serve
```

---

### Run Portfolio Site

```bash
serve Portfolio_Site --listen 3001
```

Then open: **http://localhost:3001**

---

### Run To-Do App

```bash
serve ToDo_App --listen 3000
```

Then open: **http://localhost:3000**

---

### Run Both Simultaneously

Open two terminals:

```bash
# Terminal 1
serve Portfolio_Site --listen 3001

# Terminal 2
serve ToDo_App --listen 3000
```

---

## 🧪 Running Tests

Install dependencies first:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Tests cover:
- Task validation (empty, whitespace, over-200-char titles)
- CRUD operations (create, update, delete, toggle)
- All portfolio render functions
- ARIA accessibility attributes

---

## ✨ Features

### Portfolio Site
- Animated hero with floating gradient orbs
- Smooth scroll navigation with active link tracking
- Sections: Home · Education · Projects · Skills · Experience · Achievements & Certifications · Contact
- Contact form with client-side validation
- Fully responsive (320px → desktop)
- Dark theme with violet/cyan gradient accent

### To-Do App
- 3-column Kanban board: **Pending** · **In Progress** · **Completed**
- Add, edit, delete tasks
- One-click status switching between columns
- Data persisted to `localStorage` — survives page refresh
- Progress bar + task count stats
- ARIA-accessible controls
- Responsive layout

---

## 🛠 Tech Stack

| Concern | Choice |
|---|---|
| Markup | HTML5 (semantic elements) |
| Styling | CSS3 (Custom Properties, Flexbox, Grid) |
| Scripting | Vanilla JavaScript ES2020+ |
| Persistence | `localStorage` JSON |
| Testing | Vitest + jsdom |
| Dev Server | `serve` (static file server) |

---

## 📧 Contact

**Iman Fatima**  
imanf4425@gmail.com  
+92 325 6403995  
Wazirabad, Pakistan
