# Job Analyzer Starter

This repository provides a starter setup for the Job Analyzer project with a React + TypeScript frontend and a Node.js + Express backend.

## Project Structure

```
.
├── backend/   # Node.js Express API
├── frontend/  # React + Vite application
└── README.md
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend is served with Vite on [http://localhost:5173](http://localhost:5173) by default.

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend REST API is available at [http://localhost:4000](http://localhost:4000). A `/health` endpoint is provided for quick status checks.

## Next Steps

- Connect the frontend "Save Snapshot" button to the backend `/api/snapshot` endpoint.
- Implement resume and job description upload and parsing features.
- Design interfaces for displaying analysis results and recommendations.
- Add testing, linting, and CI workflows as the project evolves.
