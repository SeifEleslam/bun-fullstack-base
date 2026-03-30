# Bun + React + Drizzle + Docker Fullstack Boilerplate

A modern, high-performance fullstack boilerplate using Bun's native features.

## Tech Stack
- **Runtime**: [Bun](https://bun.sh)
- **Frontend**: React 19 (TypeScript)
- **Backend**: Bun.serve (Native)
- **Database**: PostgreSQL
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Styling**: Vanilla CSS
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/docs/installation) installed locally.
- [Docker](https://www.docker.com/) and Docker Compose.

### Local Development

1. **Clone the repository** (if applicable).
2. **Install dependencies**:
   ```bash
   bun install
   ```
3. **Start the database**:
   ```bash
   docker-compose up db -d
   ```
4. **Run migrations**:
   ```bash
   bun run db:generate
   ```
5. **Start the development server**:
   ```bash
   bun run dev
   ```
   The app will be available at `http://localhost:3000`.

### Docker (Full Project)
To start the entire stack (app + db) in Docker:
```bash
docker-compose up --build
```

## Database Management
- **Generate Migrations**: `bun run db:generate`
- **Apply Migrations**: `bun run db:migrate`
- **Drizzle Studio**: `bun run db:studio` (GUI for database)

## Project Structure
- `src/client/`: React frontend.
- `src/server/`: Bun backend and API routes.
- `src/server/db/`: Drizzle schema and database configuration.
- `public/`: Static assets and index.html.
- `migrations/`: SQL migration files.
