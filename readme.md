# CDS Backend Node.js

A robust Node.js Express backend application built with TypeScript, featuring user management, authentication, and API documentation.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- Zod (Validation)
- Swagger/OpenAPI (Documentation)

## Features

- User Authentication & Authorization
- Role-based Access Control
- REST API endpoints
- Request Validation using Zod
- API Documentation with Swagger
- Error Handling Middleware
- TypeScript Path Aliases
- Environment Configuration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL database

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd cds-backend-nodejs
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory and copy your environment variables from `.env.example`:

```env
NODE_ENV=development
PORT=5001
DATABASE_USER="postgres"
DATABASE_PASSWORD=""
DATABASE_HOST="localhost"
DATABASE_PORT=5432
DATABASE_URL=postgresql://${DATABASE_USER}:${DATABASE_PASSWORD}@${DATABASE_HOST}:${DATABASE_PORT}/cds
COMPANY_DATABASE_URL=postgresql://${DATABASE_USER}:${DATABASE_PASSWORD}@${DATABASE_HOST}:${DATABASE_PORT}/cds_company
```

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Run database migrations:

```bash
npx prisma migrate dev
```

```bash
npx prisma migrate dev --schema=prisma/schema.company.prisma
```

### Development

Start the development server:

```bash
npm run dev
```

### Build

Build the project:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

## API Documentation

When running in development mode, API documentation is available at:

- Swagger UI: `http://localhost:5001/api-docs`
- JSON Format: `http://localhost:5001/docs-json`

## Project Structure

```
src/
├── app/
│   ├── Modules/          # Feature modules (users, auth, etc.)
│   ├── middleware/       # Express middlewares
│   └── routes/          # API routes
├── shared/              # Shared utilities and constants
├── docs/               # API documentation
├── app.ts             # Application initialization
└── server.ts          # Application entry point
```
