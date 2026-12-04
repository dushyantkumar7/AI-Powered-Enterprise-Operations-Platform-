# AI-Powered Enterprise Operations Platform

A full-stack enterprise operations dashboard built with Java, Spring Boot, React, and Docker.

## Features

- Spring Boot REST APIs for operations and approvals
- Human-in-the-loop approval decisions
- Context-aware assistant endpoints with source references
- Role-ready Spring Security configuration
- H2 development database and actuator health endpoint
- Responsive React/Vite operations dashboard
- Docker Compose local deployment

## Run locally

### Backend

```bash
cd backend
/tmp/maven/bin/mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The UI runs at `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Operations summary |
| POST | `/api/chat` | Context-aware assistant response |
| POST | `/api/approvals` | Create an approval request |
| PATCH | `/api/approvals/{id}` | Approve or reject a request |
| GET | `/actuator/health` | Application health |

## Docker

```bash
docker compose up --build
```

## Render backend deployment

The root `render.yaml` Blueprint defines a free Docker web service for the Spring Boot API. The service uses a generated admin password and requires authentication for API operations. The initial username is `admin`; retrieve the generated password from the Render service's environment settings. The health check uses `/actuator/health`.

The frontend's `vercel.json` proxies `/api/*` to Render so session cookies remain same-origin in the browser. The backend accepts only Vercel project origins and applies CSRF protection to state-changing requests.

For local development, set `APP_ADMIN_PASSWORD` before starting the backend. The Vite proxy keeps API requests same-origin during development. Free Render instances may sleep when idle, and the sample operations are in-memory demo data.
