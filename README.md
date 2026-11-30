# Lost and Found System

A full-stack Lost and Found web application built with a multi-page frontend (`HTML`, `CSS`, vanilla `JavaScript`), an `Express` backend server, and `Vitest` unit tests.

## Project Structure

- `backend/server.js` — Express server serving static frontend files and handling `GET` and `POST` requests for `/posts/lost` and `/posts/found` using in-memory arrays.
- `frontend/` — Frontend pages, styles, and scripts (`project.html`, `lostPage.html`, `foundPage.html`, `lostCreate.html`, `foundCreate.html`, `project.js`, `lostPage.js`, `foundPage.js`, `functions.js`, `project.css`).
- `tests/` — Vitest unit test suite (`functions.test.js` and `package.json`).
- `Notes.pdf` — Project notes.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ or v22+ recommended) and `npm`

## Getting Started

### 1. Install Dependencies

Install `express` if `node_modules` is not already set up for the backend:

```bash
cd backend
npm install express
Install test dependencies in the tests folder:

Bash
cd ../tests
npm install
2. Start the Backend Server
From the backend folder:

Bash
node server.js
The server listens at http://localhost:3000.

3. Open the Application
Open http://localhost:3000 (or http://localhost:3000/project.html) in your browser to choose Lost Object or Found Object, view existing entries, and submit new posts.

Note: Posts are currently stored in memory inside backend/server.js and will reset when the server stops or restarts.

Running Tests
From the tests folder:

Bash
npm test
