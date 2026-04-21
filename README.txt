# TaxIQ — Smart Tax Computation System

## SETUP IN 3 STEPS

### Step 1 — Install Node.js
Download from: https://nodejs.org  (click "LTS" version → install)

### Step 2 — Install dependencies
Open terminal in VS Code (Ctrl + ` backtick)
Type these commands one by one:

    cd Downloads/tax-system
    npm install

### Step 3 — Start the server
    node server.js

You will see:  ✅ TaxIQ Server running at http://localhost:3000

### Step 4 — Open the app
Open browser → go to:  http://localhost:3000

---

## API ENDPOINTS
- POST /api/compute-tax    → Tax computation
- GET  /api/dashboard      → Dashboard stats  
- GET  /api/records        → Dataset records
- GET  /api/stats/summary  → Summary numbers

## FILES
- server.js        → Backend (Node.js + Express)
- public/index.html → Frontend (HTML + CSS + JS)
- package.json     → Dependencies
