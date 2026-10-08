# Colosseum Backend API

Lightweight, modern Node.js / Express backend service for the **Colosseum Audio Tour Guide** project.

## Features

- **Modern ES Modules (`"type": "module"`)**
- **Express 5** RESTful routing architecture
- **Code Quality & Consistency**: ESLint 10 (Flat Config) + Prettier 3
- **Git Hooks**: Husky 9 + `lint-staged` for automatic formatting & linting before commit
- **CORS & JSON parsing** enabled out of the box
- **Request logging middleware** with response timing
- **Centralized Error & 404 Handling**
- **Environment configuration** via `.env` / `dotenv`
- **Native Test Runner (`node:test`)** with zero external testing dependencies
- **Colosseum MVP Endpoints**:
  - Service health status (`/api/health`)
  - Tour metadata & Colosseum 4-floor data (`/api/tours/overview`, `/api/tours/floors`)
  - Ticket token access validation (`/api/tickets/validate`)

---

## Directory Structure

```
backend/
├── .env                  # Local environment configuration
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules (node_modules, .env, logs)
├── .husky/               # Husky Git hooks (pre-commit)
├── .prettierrc           # Prettier code formatting rules
├── .prettierignore       # Prettier ignore list
├── eslint.config.js      # ESLint Flat Config rules
├── package.json          # Node package definition & scripts
├── README.md             # Project documentation
├── src/
│   ├── app.js            # Express application setup & middleware registration
│   ├── server.js         # HTTP server entry point with graceful shutdown
│   ├── config/
│   │   └── environment.js# Environment config loader
│   ├── controllers/
│   │   ├── healthController.js # Service health check handler
│   │   ├── tourController.js   # Colosseum floors & tour overview handlers
│   │   └── ticketController.js # Ticket token verification handler
│   ├── middleware/
│   │   ├── errorHandler.js     # 404 & global exception handlers
│   │   └── requestLogger.js    # HTTP request logging with duration
│   └── routes/
│       ├── healthRoutes.js     # Health route definitions
│       ├── index.js            # Aggregate API router (/api)
│       ├── ticketRoutes.js     # Ticket token validation routes
│       └── tourRoutes.js       # Tours & floors route definitions
└── test/
    └── api.test.js       # Integration test suite (native node:test)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (tested on Node v24)
- [npm](https://www.npmjs.com/) v9+

### Installation

```bash
cd project/backend
npm install
```

### Environment Configuration

Copy the example environment file if not already present:

```bash
cp .env.example .env
```

Default configuration variables:

| Variable      | Default       | Description                                        |
| :------------ | :------------ | :------------------------------------------------- |
| `PORT`        | `3000`        | Port on which the HTTP server listens              |
| `NODE_ENV`    | `development` | Runtime environment (`development` / `production`) |
| `API_PREFIX`  | `/api`        | Base path prefix for all API routes                |
| `CORS_ORIGIN` | `*`           | Allowed CORS origins for mobile/web clients        |

---

## Available Scripts

| Command                | Action                                                                |
| :--------------------- | :-------------------------------------------------------------------- |
| `npm run dev`          | Runs the server in development mode with auto-reload (`node --watch`) |
| `npm start`            | Runs the production server (`node src/server.js`)                     |
| `npm test`             | Runs the automated integration test suite (`node --test`)             |
| `npm run lint`         | Runs ESLint across all JavaScript files                               |
| `npm run lint:fix`     | Runs ESLint and automatically fixes fixable issues                    |
| `npm run format`       | Formats all code using Prettier                                       |
| `npm run format:check` | Verifies code formatting with Prettier                                |
| `npm run prepare`      | Sets up Husky git hooks                                               |

---

## API Endpoints

### 1. Root & Health

- **`GET /`**
  - Returns service status and documentation link.
- **`GET /api/health`**
  - Returns service health, uptime, timestamp, and version.

### 2. Tours & Floors

- **`GET /api/tours/overview`**
  - Returns Colosseum monument metadata, GPS coordinates, and language support.
- **`GET /api/tours/floors`**
  - Returns the list of 4 Colosseum floors (Underground, Level 1, Level 2, Level 3).

### 3. Ticket Validation

- **`POST /api/tickets/validate`**
  - Validates a visitor's physical ticket token (e.g. `COL-12345`).
  - **Body:**
    ```json
    {
      "token": "COL-12345"
    }
    ```
  - **Response:**
    ```json
    {
      "success": true,
      "message": "Token validated successfully.",
      "data": {
        "token": "COL-12345",
        "isValid": true,
        "tier": "full_access",
        "expiresAt": "2026-10-09T18:00:00.000Z",
        "floorsAllowed": ["underground", "level_1", "level_2", "level_3"]
      }
    }
    ```
