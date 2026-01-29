# Agri-Doctor AI

An intelligent mobile application for crop disease detection and treatment guidance.

## Prerequisites
- Node.js (v18 or higher)
- npm (Node Package Manager)

## Quick Start

### 1. Backend Setup
The backend handles the AI logic and database connections.

```bash
cd server
npm install
```

**Configuration**:
1. Create a `.env` file in the `server` directory (copy from `.env.example`).
2. Add your API Keys:
   ```env
   AI_API_KEY=sk-...
   DATABASE_URL=postgresql://...
   ```

**Run Server**:
```bash
npm run dev
```

### 2. Frontend Setup
The frontend is a React PWA.

```bash
cd client
npm install
npm run dev
```

Open the URL shown (usually `http://localhost:5173`) in your browser. Use Mobile View (F12 -> Device Toolbar) for the best experience.

## Features
- AI-Powered Disease Detection
- Step-by-step Diagnosis Wizard
- Treatment Recommendations (Chemical & Organic)
- Offline-ready UI (PWA)
