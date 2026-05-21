# E-Commerce Website

A simple full-stack e-commerce website built with Next.js, React, TypeScript, Prisma, and PostgreSQL.

## Features

- User authentication (registration, login, logout)
- Role-based access control (Customer, Admin)
- JWT-based authentication with HTTP-only cookies
- Dark mode support
- Responsive design with Tailwind CSS
- Secure password hashing with bcrypt
- Input validation with Zod
- Rate limiting for authentication endpoints

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript 5, Tailwind CSS 3
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL 14+ with Prisma ORM 5
- **Authentication**: JWT (jsonwebtoken), bcrypt
- **Validation**: Zod
- **Testing**: Jest, React Testing Library

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Git

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd aidlc-workflows
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and configure:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce?schema=public&connection_limit=10"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   NODE_ENV="development"
   NEXT_PUBLIC_API_URL="http://localhost:3000"
   ```

4. **Set up the database**:
   ```bash
   # Generate Prisma Client
   npm run prisma:generate

   # Run database migrations
   npm run prisma:migrate
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## Project Structure

```
aidlc-workflows/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── auth/             # Authentication endpoints
│   │   └── health/           # Health check endpoint
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/               # React components
│   ├── auth/                 # Authentication components
│   └── shared/               # Shared/reusable components
├── contexts/                 # React contexts
│   ├── AuthContext.tsx       # Authentication state
│   └── ThemeContext.tsx      # Theme state (light/dark)
├── lib/                      # Business logic
│   ├── services/             # Service layer
│   ├── utils/                # Utilities (JWT, password, logger, Prisma)
│   └── validators/           # Zod schemas
├── middleware/               # Custom middleware
│   ├── authMiddleware.ts     # JWT validation
│   ├── adminMiddleware.ts    # Admin role check
│   └── rateLimitMiddleware.ts # Rate limiting
├── prisma/                   # Prisma schema and migrations
│   └── schema.prisma         # Database schema
├── middleware.ts             # Next.js middleware (security headers, CORS)
└── package.json              # Dependencies and scripts
```

## Database Schema

The application uses the following database models:

- **User**: User accounts with email, password, and role
- **Product**: Product catalog
- **Cart**: Shopping carts for logged-in users
- **CartItem**: Items in shopping carts
- **Order**: Customer orders
- **OrderItem**: Items in orders

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT tokens with 7-day expiration
- HTTP-only cookies (XSS protection)
- Secure flag in production (HTTPS only)
- SameSite=Strict (CSRF protection)
- Input validation with Zod schemas
- Rate limiting (brute force protection)
- Security headers (X-Content-Type-Options, X-Frame-Options, etc.)
- CORS configuration with whitelist
- Role-based access control (RBAC)

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `POST /api/auth/logout` - Logout and clear token
- `GET /api/auth/me` - Get current user (protected)

### Health

- `GET /api/health` - Health check endpoint

## Testing

Run tests with:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Set production environment variables**:
   - Set `NODE_ENV=production`
   - Use a strong `JWT_SECRET`
   - Configure production `DATABASE_URL`
   - Set `NEXT_PUBLIC_API_URL` to your production domain

3. **Run database migrations**:
   ```bash
   npm run prisma:migrate
   ```

4. **Start the production server**:
   ```bash
   npm start
   ```

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
