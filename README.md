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
