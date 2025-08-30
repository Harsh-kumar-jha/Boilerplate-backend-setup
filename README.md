# Boilerplate Backend Code

A production-ready Node.js backend boilerplate using TypeScript, Express.js, and best practices for scalable, maintainable server applications.

---

## Features

- **TypeScript** for type safety
- **Express.js** for robust routing and middleware
- **ESLint** and **Prettier** for code linting and formatting
- **Nodemon** for development auto-reload
- **Docker** support for containerization
- **Rate Limiting** with `rate-limiter-flexible` and MongoDB
- **Centralized Error Handling**
- **Environment-based Configurations** with `dotenv-flow`
- **Structured Logging** with `winston` and `winston-mongodb`
- **Migration Scripts** for database migrations
- **Helmet** and **CORS** for security
- **PM2** for process management
- **Commitlint**, **Husky**, and **lint-staged** for commit and code quality

---

## Project Structure

```text
├── src/
│   ├── app.ts                # Express app setup
│   ├── server.ts             # Server entry point
│   ├── configs/              # App configs & constants
│   ├── controllers/          # Route controllers
│   ├── exceptions/           # Custom exceptions
│   ├── middlewares/          # Express middlewares (rate limit, error handler)
│   ├── models/               # Data models
│   ├── routers/              # Route definitions
│   ├── services/             # Business logic/services (DB, etc)
│   ├── types/                # TypeScript types
│   └── utils/                # Utility functions (logging, health, etc)
├── public/                   # Static files
├── test/                     # Tests
├── scripts/                  # Migration & utility scripts
├── Dockerfile                # Docker container config
├── ecosystem.conf.json       # PM2 process manager config
├── package.json              # Project metadata & scripts
├── tsconfig.json             # TypeScript config
├── nodemon.json              # Nodemon config
├── eslint.config.mjs         # ESLint config
├── commitlint.config.js      # Commit message linting config
└── nginx/                    # Nginx reverse proxy configs
```

---

## Dependencies

**Production:**

- express, cors, helmet, mongoose, dotenv-flow, winston, winston-mongodb, rate-limiter-flexible, colorette, cross-env, source-map-support, ts-migrate-mongoose

**Development:**

- typescript, ts-node, @types/node, @types/express, @types/cors, @types/source-map-support, nodemon, eslint, prettier, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, eslint-config-xo, eslint-config-prettier, husky, lint-staged, @commitlint/cli, @commitlint/config-conventional

---

## Scripts

```json
"build": "pnpm exec tsc"
"dev": "cross-env NODE_ENV=development nodemon src/server.ts"
"start": "cross-env NODE_ENV=production node dist/server.js"
"lint": "eslint"
"lint:fix": "eslint --fix"
"format:check": "prettier . --check"
"format:fix": "prettier . --fix"
"prepare": "husky"
"migrate:dev": "cross-env MIGRATE_MODE=development node scripts/migration.js"
"migrate:prod": "cross-env MIGRATE_MODE=production node scripts/migration.js"
```

---

## Environment Variables

Set these in your `.env` file (see `src/configs/config.ts`):

- `ENV` (production | development)
- `PORT` (server port)
- `SERVER_URL` (base URL)
- `DATABASE_URL` (MongoDB connection string)

---

## Middleware & Utilities

- **Security:** `helmet`, `cors`
- **Rate Limiting:** `rate-limiter-flexible` with MongoDB backend
- **Logging:** `winston` (file, console, MongoDB)
- **Error Handling:** Centralized error handler, custom error objects
- **Health Checks:** `/api/v1/health` endpoint for system/app health
- **Static Files:** Served from `public/`

---

## Linting, Formatting, and Commit Quality

- **ESLint**: Strict linting for TypeScript and JS
- **Prettier**: Code formatting
- **Commitlint**: Enforces commit message conventions
- **Husky**: Git hooks for pre-commit checks
- **lint-staged**: Runs lint/format on staged files

---

## Running the Project

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the root directory and configure your environment variables as needed (see above).

### 3. Development

```bash
pnpm run dev
```

### 4. Production Build

```bash
pnpm run build
pnpm start
```

### 5. Linting & Formatting

```bash
pnpm run lint
pnpm run lint:fix
pnpm run format:check
pnpm run format:fix
```

### 6. Running Migrations

```bash
pnpm run migrate:dev -- <command> <migrationName?>
pnpm run migrate:prod -- <command> <migrationName?>
```

Commands: `create`, `up`, `down`, `list`, `prune`

### 7. Docker

Build and run the app in a Docker container:

```bash
docker build -t electro-ai-backend .
docker run -p 3000:3000 --env-file .env electro-ai-backend
```

### 8. PM2 (Process Manager)

Start the app with PM2 for production:

```bash
pm2 start ecosystem.conf.json
```

### 9. Nginx Reverse Proxy

Sample configs are in the `nginx/` directory. Update and use as needed for HTTPS/HTTP reverse proxying.

---

## Best Practices

- Use environment variables for all secrets and config.
- Use centralized error handling and logging.
- Write unit and integration tests in the `test/` directory.
- Use Docker for consistent deployments.
- Use PM2 or similar for process management in production.
- Enforce code quality with linting, formatting, and commit hooks.

---

## License

MIT
