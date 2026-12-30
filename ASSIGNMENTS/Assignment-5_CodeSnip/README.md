# Assignment 5 — Final MERN Stack Project: CodeSnip

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **Project GitHub Repository:** https://github.com/harshtyagikhd/FSD_PROJECT
- **Live Deployment URL:** https://codesnip-fsd.vercel.app
- **Course Assignments Repository:** https://github.com/harshtyagikhd/FSD_CSE21_BACKEND

![CodeSnip Live Dashboard](screenshots/codesnip-dashboard.png)

## Overview
**CodeSnip** is a full-stack **MERN** web application built as the **Assignment 5 Final Project**. It lets developers and students save, search, customize, practice, and share the most commonly used code snippets (Express, MongoDB/Mongoose, React, C++ DSA, Python Flask, SQL, CSS, and Git commands).

## Key & Unique Features
- **Full CRUD (MongoDB Atlas):** Create, edit, and delete snippets with Mongoose validation and timestamps.
- **Smart Fill Variables (`{{PLACEHOLDER}}`) *(Unique!)*:** Detects tokens like `{{PORT}}`, `{{MODEL}}`, `{{DB_NAME}}`, or `{{ROUTE}}` inside any snippet and renders live input boxes that update the code *before* copying or downloading.
- **Exam Prep Practice Mode *(Unique!)*:** Blur/hide code lines on any snippet to test yourself, click **Reveal Code**, and mark it **Memorized** (persisted in MongoDB and tracked in the Stats Bar).
- **Syntax Highlighting & Dark/Light Mode:** Clean VS Code-style colored code blocks with saved theme preference.
- **1-Click Copy + Copy as Markdown + Download File:** Updates MongoDB copy count atomically, copies wrapped in Markdown fences, or downloads directly as `.js` / `.cpp` / `.py` / `.sql` / `.css` / `.sh`.
- **Shareable Read-Only Link (`/s/:id`):** Standalone snippet page anyone can open, customize with Smart Fill, copy, or download from.
- **Search, Language Pills, Subject Folders & Sort:** Filter by `FSD Lab`, `DSA`, `DBMS`, `Web UI`, `Git & CLI`, `Exam Prep`, Favorites (`★`), or sort by `Most Copied` / `Newest`.
- **Keyboard Shortcuts:** `/` or `Ctrl+K` focuses search, `Esc` closes modal.
- **Export / Import JSON Backup:** One-click JSON backup export and bulk import restore.
- **12 Pre-Seeded Everyday Snippets:** Express Server Starter, Mongoose Connect & Model, Express REST CRUD Routes, React Fetch Hook, React Live Search Filter, JWT Auth Middleware, C++ Binary Search, C++ BFS Graph Traversal, Python Flask API, SQL Essential Queries, CSS Flexbox Center, and Git Daily Commands.

## Tech Stack
- **Frontend:** React (Vite), CSS (dark/light tokens), `react-syntax-highlighter`, `lucide-react`
- **Backend:** Node.js, Express.js (`api/index.js` for Vercel Serverless + local `server/server.js`), `cors`, `dotenv`
- **Database:** MongoDB Atlas (`codesnipDB`) + Mongoose

## REST API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/snippets` | List/filter snippets (`?search=`, `?lang=`, `?subject=`, `?favorite=true`, `?sort=`) |
| `GET` | `/api/snippets/stats` | Return total, favorites, memorized, copy count, and languages count |
| `GET` | `/api/snippets/:id` | Get one snippet (for Edit & `/s/:id` share page) |
| `POST` | `/api/snippets` | Create a new snippet |
| `POST` | `/api/snippets/import` | Bulk import JSON backup |
| `PUT` | `/api/snippets/:id` | Update a snippet |
| `PATCH` | `/api/snippets/:id/favorite` | Toggle favorite/pin status |
| `PATCH` | `/api/snippets/:id/memorized` | Toggle Exam Prep memorized status |
| `PATCH` | `/api/snippets/:id/copy` | Increment copy counter atomically (`$inc`) |
| `DELETE` | `/api/snippets/:id` | Delete a snippet |

## How to Run Locally
```bash
# 1. Backend
cd server
npm install
# Copy .env.example to .env and set MONGODB_URI
npm run seed   # Loads 12 commonly used starter snippets
npm start      # Runs at http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev    # Runs at http://localhost:5173
```

## Evaluation Checklist
| Criteria | Evidence |
|---|---|
| MERN implementation | React (Vite) frontend, Express/Node backend, MongoDB Atlas (`codesnipDB`) |
| Functionality | Full CRUD, Smart Fill variables, Exam Prep blur mode, search/filter/sort, `/s/:id` sharing, JSON export/import |
| Deployment | Live URL: https://codesnip-fsd.vercel.app (12 seeded snippets verified live) |
| GitHub | Dedicated Project Repo: https://github.com/harshtyagikhd/FSD_PROJECT (60+ meaningful commits) |
| README | Complete setup, API documentation, live screenshot, repo URL, and live URL |
