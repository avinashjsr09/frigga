cat << 'EOF' > README.md
# Cloud Incident & Service Health Tracker

A full-stack incident management dashboard built for the **Frigga Cloud Labs** assignment. It allows engineering and SRE teams to log service outages, classify severity, assign owners, filter by status, and persist incident records through a REST API.

---

## Features

- **Log Incidents:** Create records with service name, incident summary, severity (`SEV-1` to `SEV-4`), status (`OPEN`, `MITIGATING`, `RESOLVED`), and owner.
- **Status Filtering:** Filter incidents dynamically by `ALL`, `OPEN`, `MITIGATING`, or `RESOLVED`.
- **Update & Resolve:** Transition incidents across lifecycle statuses in real time.
- **Delete Records:** Remove resolved or test incidents cleanly.
- **Persistent Storage:** All records persist across page reloads via a local JSON data store (`backend/data/incidents.json`), with optional MongoDB/Mongoose support configured via environment variables.
- **Health Check Endpoint:** Built-in `/api/health` route reporting API status and active storage engine.

---

## Tech Stack

- **Frontend:** React, Vite (`v6.x`), Fetch API
- **Backend:** Node.js, Express, CORS, dotenv
- **Storage:** Local JSON file store (`backend/data/incidents.json`) — drop-in replacement for MongoDB Atlas during local development without billing/cluster hurdles

---

## Project Structure

```text
frigga-incident-tracker/
├── backend/
│   ├── data/
│   │   └── incidents.json          # Auto-created persistent data store
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # Optional MongoDB connection helper
│   │   ├── controllers/
│   │   │   └── incidentController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   └── incidentRoutes.js
│   │   └── server.js               # Express entry point (port 5001)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api.js                  # API client using VITE_API_URL
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
