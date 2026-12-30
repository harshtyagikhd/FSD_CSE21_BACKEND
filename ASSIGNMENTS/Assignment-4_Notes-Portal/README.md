# Assignment 4 – FSD Notes Portal: Search and Download Notes (React + Express)

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **GitHub Repository:** https://github.com/harshtyagikhd/FSD_CSE21_BACKEND

## Objective
Build a notes portal using React and Express where students can search available notes and download PDF files.

## Folder Structure
```text
Assignment-4_Notes-Portal/
├── client/                  # React (Vite) frontend
├── files/
│   ├── FSD-Node.pdf
│   ├── React-Notes.pdf
│   └── JavaScript-Notes.pdf
├── server.js                # Express download API (GET /files/:file)
├── package.json
└── README.md
```

## Technologies & Packages Used
- Backend: Node.js, Express (`express`), CORS (`cors`)
- Frontend: React, Vite

## How to Run
1. **Start Backend (port 5000):**
   ```bash
   npm install
   npm start
   ```
2. **Start Frontend (in a second terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```
3. Open the Vite URL shown in the terminal, search notes, and click **Download**.

> Note: `files/` currently contains placeholder PDFs so downloads work out of the box. You can replace them with your actual notes PDFs using the same filenames.

## Screenshots
_Attach screenshots of the running Notes Portal and downloaded PDF here._
