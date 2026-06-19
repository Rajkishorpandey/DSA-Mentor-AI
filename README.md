# DSA Mentor Platform & Administrative Workspace

A state-of-the-art, responsive full-stack platform designed to facilitate dynamic data structure and algorithm training. Built on a modernized, dual-container architecture, this platform integrates an developer-focused interactive user trainer with a deep monitoring and administrative system.

---

## 🎨 Core Application Highlights

### 1. Administrative Cockpit (Admin Panel)
- **Comprehensive User Directory:** Track active user stats, streaks, average accuracies, and manage virtual user status profiles.
- **Dynamic Challenge Provisioning:** Easily inject or edit new computer science challenge metadata, complexities bound constraints ($O(N \log N)$), test-case structures, and starter templates.
- **Operational Charts & System Logs:** Monitor mock API throughput metrics, user sign-ups, and compiler error diagnostics.
- **Topological Roadmap parameters:** Dynamically adjust required practice hour metrics across categories like Arrays, Sliding Window, Trees, DFS, and Dynamic Programming.

### 2. Analytical Diagnostic Core
- Chronological analysis charts tracking code evaluations, submission curves, and compilation pass margins utilizing `recharts`.
- Multi-dimensional radar layouts displaying cognitive logical density footprints over core computing topics.
- Segmented priority heaps separating strong concept mastery buckets from critical review items.

---

## 🛠️ Architecture & Multi-Container Setup

The platform is designed to be easily packaged and deployed using container virtualization:

*   **Frontend (Public Port 3000):** Compiled via Vite, powered by React 19, Tailwind CSS, and Framer Motion (`motion`). Served in production via a custom Nginx configuration which handles automatic path proxying, responsive gzip compressing, and SPA browser routing fallbacks.
*   **Backend (Public Port 5000):** Powered by Node.js, Express, and strict TypeScript. Handles REST CRUD operations for questions, users, roadmap configurations, and system health status payloads with high-speed, persistent file integration.

---

## 🗺️ Key Workspace Directory Index

```
.
├── backend/                   # Node/Express API Microservice
│   ├── db/                    # Persistent datastore backups directory
│   ├── Dockerfile             # Multi-stage optimized server Docker build config
│   ├── package.json           # Dependencies mapping
│   ├── server.ts              # REST controllers and routing logic
│   └── tsconfig.json          # TypeScript targets compiler properties
├── src/                       # Frontend SPA React Application
│   ├── components/            # Shared structural components (Sidebar, etc.)
│   ├── pages/                 # Full feature views (AdminPanel, Analytics, etc.)
│   ├── utils/                 # Client utilities (auth base64 codecs, etc.)
│   ├── App.tsx                # Context routes config
│   └── main.tsx               # Client bootstrap entrypoint
├── Dockerfile                 # Root Frontend Dockerfile (Vite asset builder)
├── frontend.Dockerfile        # Duplicate Frontend Dockerfile (Alternative helper)
├── docker-compose.yml         # Shared virtual bridge network orchestration file
├── nginx.conf                 # SPA webserver compression and reverse proxy routing
├── DEPLOYMENT_GUIDE.md        # Deep production hardening and SSL setup guide
└── README.md                  # System overview and local start instructions
```

---

## 🚀 Rapid Run Guide (Docker Compose)

Get the complete system running in under 2 minutes:

### 1. Verify Docker Engine
Ensure you have Docker and Docker Compose installed on your host machine:
```bash
docker --version
docker compose version
```

### 2. Launch the Application Stack
Execute the standard compose build command at the root directory:
```bash
docker compose up -d --build
```
This single terminal instruction will:
1. Boot up the TypeScript build stage to compile the Express binary.
2. Build the Vite production web bundle.
3. Configure and start Nginx on the host matching network bridge.
4. Establish dynamic local file volume syncs.

### 3. Logins and URLs
- **Main Client Interface:** `http://localhost:3000` (Browse the problem solver, training analytics, or active Admin panel!)
- **Backend Health Probe:** `http://localhost:5000/api/health` (Inspect active container statuses)

To stop running processes:
```bash
docker compose down
```

---

## 📝 Developer Compilation Commands (Non-Docker Local Run)

For local development without Docker containers:

### Start Backend API Server:
```bash
cd backend
npm install
npm run dev
```

### Start Frontend Dev Server:
```bash
# In another terminal tab at root directory
npm install
npm run dev
```

---

## 🔒 Production Deployment & Security Configuration

Refer directly to [**DEPLOYMENT_GUIDE.md**](./DEPLOYMENT_GUIDE.md) for step-by-step instructions on setting up reverse proxies, Let's Encrypt SSL certificates, securing virtual ports, and conducting automated rolling backups.
