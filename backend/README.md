# Colosseum Backend API

Lightweight, modern Node.js / Express / MongoDB backend service for the **Colosseum Audio Tour Guide** project.

## Features

- **Modern ES Modules (`"type": "module"`)**
- **MongoDB & Mongoose ODM**: Fully relational schema design with GeoJSON `2dsphere` spatial indexing.
- **Repository Design Pattern**: Strict abstraction of database logic from business and controller layers.
- **Auto-Seeding**: Automatic initial database seeding on clean boot with 28 authentic viewpoints, 4 monument floors, 24 itineraries, and 5 archaeological landmarks.
- **Docker & Docker Compose**: Multi-container setup with Node.js and MongoDB 7.0 healthchecks.
- **Media CDN Ready**: Cloudinary media storage with local asset fallback.
- **Code Quality & Consistency**: ESLint 10 (Flat Config) + Prettier 3.
- **Git Hooks**: Husky 9 + `lint-staged` for automatic formatting & linting before commit.
- **Native Test Runner (`node:test`)** with zero external test dependencies.

---

## Directory Structure

```
backend/
├── .dockerignore         # Docker build ignore rules
├── .env                  # Local environment configuration
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules
├── .husky/               # Husky Git hooks (pre-commit)
├── .prettierrc           # Prettier configuration
├── .prettierignore       # Prettier ignore list
├── deploy.sh             # VPS deployment script wrapper
├── deploy.py             # Automated VPS deployment script
├── Dockerfile            # Container definition (node:24-alpine)
├── docker-compose.yml    # Multi-container orchestration (Backend + MongoDB)
├── eslint.config.js      # ESLint Flat Config rules
├── package.json          # Node package definition & scripts
├── README.md             # Project documentation
├── src/
│   ├── app.js            # Express application setup
│   ├── server.js         # HTTP server entry point with auto-seeding
│   ├── config/
│   │   ├── cloudinary.js # Cloudinary SDK config
│   │   ├── database.js   # Mongoose MongoDB connection
│   │   └── environment.js# Environment configuration
│   ├── controllers/      # REST API Controllers
│   ├── models/           # Mongoose Data Models
│   ├── repositories/     # Repository Pattern implementations
│   ├── routes/           # Express Routers
│   ├── scripts/          # Database Seeding & Extraction
│   └── services/         # Domain Business Services
└── test/
    └── api.test.js       # Integration test suite (13 automated tests)
```

---

## Getting Started

### Local Development (without Docker)

```bash
cd project/backend
npm install
cp .env.example .env
npm run db:seed    # Seeds MongoDB with 28 viewpoints, 4 floors, 5 landmarks
npm run dev        # Starts with auto-reload (node --watch)
```

### Docker & Docker Compose

Run the full stack (Node.js Backend + MongoDB) in Docker:

```bash
# Build and start both containers
docker compose up -d --build

# View container status & logs
docker compose ps
docker compose logs backend -f

# Stop containers
docker compose down
```

---

## VPS Deployment

To deploy to the remote VPS (`165.99.219.254`):

```bash
npm run deploy
# or
./deploy.sh
```

---

## Available Scripts

| Command                | Action                                                                |
| :--------------------- | :-------------------------------------------------------------------- |
| `npm run dev`          | Runs the server in development mode with auto-reload (`node --watch`) |
| `npm start`            | Runs the production server (`node src/server.js`)                     |
| `npm run db:seed`      | Seeds local MongoDB with 28 viewpoints, 4 floors, 5 landmarks         |
| `npm run deploy`       | Deploys containerized stack to VPS via automated script               |
| `npm test`             | Runs the automated integration test suite (`node --test`)             |
| `npm run lint`         | Runs ESLint across all JavaScript files                               |
| `npm run lint:fix`     | Runs ESLint and automatically fixes fixable issues                    |
| `npm run format`       | Formats all code using Prettier                                       |
| `npm run format:check` | Verifies code formatting with Prettier                                |

---

## API Endpoints

- **`GET /api/v1/health`**: Health status check.
- **`GET /api/v1/sync/manifest`**: Package version & checksum for offline delta sync.
- **`GET /api/v1/tours/bundle?lang=en`**: Complete offline tour package in one network roundtrip.
- **`GET /api/v1/floors`**: List of monument floors.
- **`GET /api/v1/floors/:id`**: Floor details with viewpoints and itineraries.
- **`GET /api/v1/landmarks`**: 5 calibrated archaeological ground overlays.
- **`GET /api/v1/languages`**: 8 supported tour languages.
- **`POST /api/v1/tickets/validate`**: Physical voucher ticket token validation.
