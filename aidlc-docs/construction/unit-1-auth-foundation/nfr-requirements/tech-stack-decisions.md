# Tech Stack Decisions - Unit 1: Authentication & Foundation

## Overview
This document records all technology stack decisions for Unit 1, including rationale, alternatives considered, and trade-offs.

**Unit**: Unit 1 - Authentication & Foundation  
**Decision Date**: 2026-05-20

---

## Core Technologies

### 1. Runtime: Node.js

**Decision**: Use Node.js as the JavaScript runtime

**Rationale**:
- Required for Next.js
- Large ecosystem of packages
- Good performance for I/O-bound operations
- Wide industry adoption

**Version**: Node.js 18+ (LTS)

**Alternatives Considered**: None (Next.js requirement)

---

### 2. Framework: Next.js 14 (App Router)

**Decision**: Use Next.js 14 with App Router

**Rationale**:
- Full-stack framework (frontend + backend)
- Server-side rendering (SSR) support
- API routes for backend
- File-based routing
- Built-in optimization
- React Server Components

**Version**: Next.js 14.x

**Alternatives Considered**:
- Express.js + React (more complex setup)
- Remix (less mature ecosystem)

**Trade-offs**:
- ✅ Integrated solution
- ✅ Better performance (SSR)
- ❌ Vendor lock-in to Vercel ecosystem
- ❌ Learning curve for App Router

---

### 3. UI Library: React 18

**Decision**: Use React 18

**Rationale**:
- Required by Next.js
- Component-based architecture
- Large ecosystem
- Industry standard
- Concurrent features

**Version**: React 18.x

**Alternatives Considered**: None (Next.js requirement)

---

### 4. Language: TypeScript

**Decision**: Use TypeScript for all code

**Rationale**:
- Type safety reduces bugs
- Better IDE support
- Self-documenting code
- Easier refactoring
- Industry best practice

**Version**: TypeScript 5.x

**Configuration**:
- Strict mode enabled
- No implicit any
- Strict null checks

**Alternatives Considered**:
- JavaScript (less type safety)

**Trade-offs**:
- ✅ Fewer runtime errors
- ✅ Better developer experience
- ❌ Slightly more verbose
- ❌ Compilation step required

---

## Database Layer

### 5. Database: PostgreSQL

**Decision**: Use PostgreSQL as the relational database

**Rationale**:
- Specified in project requirements
- ACID compliance
- Robust and mature
- Excellent performance
- Rich feature set (JSON, full-text search)
- Open source

**Version**: PostgreSQL 14+

**Alternatives Considered**: None (requirement)

**Trade-offs**:
- ✅ Reliable and proven
- ✅ Strong consistency
- ❌ Requires separate server
- ❌ More complex than SQLite

---

### 6. ORM: Prisma

**Decision**: Use Prisma as the ORM

**Rationale**:
- Specified in project requirements
- Type-safe database access
- Excellent TypeScript integration
- Auto-generated types
- Migration system
- Intuitive query API
- Connection pooling built-in

**Version**: Prisma 5.x

**Alternatives Considered**: None (requirement)

**Trade-offs**:
- ✅ Type safety
- ✅ Great developer experience
- ✅ Automatic migrations
- ❌ Learning curve
- ❌ Less flexible than raw SQL

---

## Authentication & Security

### 7. Authentication: JWT (jsonwebtoken)

**Decision**: Use JWT for stateless authentication

**Library**: `jsonwebtoken`

**Rationale**:
- Stateless (no server-side session storage)
- Scales horizontally
- Industry standard
- Self-contained tokens
- Works well with HTTP-only cookies

**Configuration**:
- Algorithm: HS256 (HMAC with SHA-256)
- Expiration: 7 days
- Storage: HTTP-only cookies

**Alternatives Considered**:
- Session-based auth (requires session store)
- OAuth 2.0 (too complex for this use case)
- Passport.js (unnecessary abstraction)

**Trade-offs**:
- ✅ Stateless and scalable
- ✅ Simple implementation
- ❌ Cannot revoke tokens before expiration
- ❌ Token size larger than session ID

---

### 8. Password Hashing: bcrypt

**Decision**: Use bcrypt for password hashing

**Library**: `bcrypt` or `bcryptjs`

**Rationale**:
- Industry standard for password hashing
- Adaptive (configurable rounds)
- Resistant to rainbow table attacks
- Built-in salt generation
- Proven security track record

**Configuration**:
- Salt rounds: 10 (balanced security/performance)

**Alternatives Considered**:
- Argon2 (more secure but less widely adopted)
- scrypt (less common in Node.js)
- PBKDF2 (older, less secure)

**Trade-offs**:
- ✅ Proven and trusted
- ✅ Good balance of security and performance
- ❌ Slower than Argon2
- ❌ Not the newest algorithm

---

### 9. Input Validation: Zod

**Decision**: Use Zod for schema validation

**Library**: `zod`

**Rationale**:
- TypeScript-first design
- Type inference from schemas
- Excellent error messages
- Composable schemas
- Runtime validation
- Chosen in functional design (Q9)

**Alternatives Considered**:
- Yup (less TypeScript-friendly)
- Joi (older, less type-safe)
- class-validator (decorator-based, more verbose)

**Trade-offs**:
- ✅ Excellent TypeScript integration
- ✅ Type inference
- ✅ Great developer experience
- ❌ Slightly larger bundle size
- ❌ Learning curve

---

### 10. Rate Limiting: express-rate-limit (or Next.js middleware)

**Decision**: Implement rate limiting for authentication endpoints

**Library**: `express-rate-limit` or custom Next.js middleware

**Rationale**:
- Prevents brute force attacks
- Simple to implement
- Configurable per endpoint
- Security baseline requirement

**Configuration**:
- Login: 10 attempts per 15 minutes per IP
- Registration: 5 attempts per 15 minutes per IP

**Alternatives Considered**:
- Redis-based rate limiting (overkill for small scale)
- No rate limiting (security risk)

**Trade-offs**:
- ✅ Simple and effective
- ✅ No external dependencies (if using middleware)
- ❌ IP-based (can be bypassed with proxies)
- ❌ In-memory (doesn't work across multiple servers without Redis)

---

## Styling & UI

### 11. CSS Framework: Tailwind CSS

**Decision**: Use Tailwind CSS for styling

**Rationale**:
- Utility-first approach
- Highly customizable
- Small production bundle (purged unused styles)
- Excellent with React
- Theme support (light/dark mode)
- Chosen in functional design (Q8)

**Version**: Tailwind CSS 3.x

**Alternatives Considered**:
- CSS Modules (more verbose)
- Styled Components (runtime overhead)
- Bootstrap (less flexible)
- Plain CSS (more maintenance)

**Trade-offs**:
- ✅ Fast development
- ✅ Consistent design system
- ✅ Small bundle size
- ❌ HTML can look cluttered
- ❌ Learning curve

---

### 12. Theme Management: next-themes

**Decision**: Use next-themes for light/dark mode

**Library**: `next-themes`

**Rationale**:
- Built for Next.js
- Automatic theme persistence
- No flash of unstyled content
- Simple API
- Supports system preference

**Alternatives Considered**:
- Custom implementation (more work)
- React Context only (no persistence)

**Trade-offs**:
- ✅ Simple integration
- ✅ Handles edge cases
- ❌ Additional dependency

---

## Development Tools

### 13. Linting: ESLint

**Decision**: Use ESLint for code quality

**Configuration**: Next.js default + custom rules

**Rationale**:
- Industry standard
- Catches common errors
- Enforces code style
- Integrates with IDEs

**Alternatives Considered**: None (standard practice)

---

### 14. Formatting: Prettier

**Decision**: Use Prettier for code formatting

**Rationale**:
- Consistent code style
- Automatic formatting
- Integrates with ESLint
- Reduces bikeshedding

**Alternatives Considered**: None (standard practice)

---

### 15. Testing: Jest + React Testing Library

**Decision**: Use Jest and React Testing Library for testing

**Rationale**:
- Jest: Industry standard for JavaScript testing
- React Testing Library: Best practices for React testing
- Good Next.js integration
- Property-based testing extension enabled

**Alternatives Considered**:
- Vitest (newer, faster, but less mature)
- Mocha + Chai (older, more configuration)

**Trade-offs**:
- ✅ Mature and well-documented
- ✅ Large ecosystem
- ❌ Slower than Vitest
- ❌ Configuration complexity

---

## Logging & Monitoring

### 16. Logging: Console (Development)

**Decision**: Use console logging for development

**Rationale**:
- Simple and sufficient for small scale
- No external dependencies
- Easy to debug
- Chosen in NFR requirements (Q10)

**Future Consideration**: Centralized logging (CloudWatch, Datadog) for production

**Alternatives Considered**:
- Winston (more features, more complexity)
- Pino (faster, but overkill)
- Morgan (HTTP logging only)

**Trade-offs**:
- ✅ Simple and fast
- ✅ No setup required
- ❌ Not suitable for production at scale
- ❌ No log aggregation

---

## Environment & Configuration

### 17. Environment Variables: dotenv

**Decision**: Use .env files for configuration

**Library**: Built-in Next.js support

**Rationale**:
- Standard practice
- Keeps secrets out of code
- Different configs per environment
- Next.js built-in support

**Configuration**:
- `.env.local` for local development
- `.env.production` for production
- `.env.example` as template

**Alternatives Considered**: None (standard practice)

---

## Deployment Considerations

### 18. HTTPS/TLS

**Decision**: HTTP in development, HTTPS in production

**Rationale**:
- Chosen in NFR requirements (Q7)
- Simpler local development
- Security in production

**Implementation**:
- Development: HTTP (localhost)
- Production: HTTPS (reverse proxy or platform)

---

### 19. CORS Configuration

**Decision**: Whitelist specific origins

**Rationale**:
- Chosen in NFR requirements (Q8)
- Security best practice
- Prevents unauthorized access

**Implementation**:
- Development: Allow localhost origins
- Production: Whitelist production domains

---

## Tech Stack Summary

| Category | Technology | Version | Rationale |
|----------|-----------|---------|-----------|
| **Runtime** | Node.js | 18+ | Required for Next.js |
| **Framework** | Next.js | 14.x | Full-stack, SSR, API routes |
| **UI Library** | React | 18.x | Component-based, industry standard |
| **Language** | TypeScript | 5.x | Type safety, better DX |
| **Database** | PostgreSQL | 14+ | Requirement, ACID, robust |
| **ORM** | Prisma | 5.x | Requirement, type-safe |
| **Auth** | JWT | - | Stateless, scalable |
| **Password** | bcrypt | - | Industry standard |
| **Validation** | Zod | - | TypeScript-first |
| **Styling** | Tailwind CSS | 3.x | Utility-first, customizable |
| **Theme** | next-themes | - | Light/dark mode |
| **Linting** | ESLint | - | Code quality |
| **Formatting** | Prettier | - | Consistent style |
| **Testing** | Jest + RTL | - | Industry standard |
| **Logging** | Console | - | Simple, sufficient |

---

## Dependencies List

### Production Dependencies
```json
{
  "next": "^14.0.0",
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "@prisma/client": "^5.0.0",
  "bcrypt": "^5.1.0",
  "jsonwebtoken": "^9.0.0",
  "zod": "^3.22.0",
  "next-themes": "^0.2.0"
}
```

### Development Dependencies
```json
{
  "typescript": "^5.0.0",
  "@types/node": "^20.0.0",
  "@types/react": "^18.0.0",
  "@types/bcrypt": "^5.0.0",
  "@types/jsonwebtoken": "^9.0.0",
  "prisma": "^5.0.0",
  "eslint": "^8.0.0",
  "eslint-config-next": "^14.0.0",
  "prettier": "^3.0.0",
  "tailwindcss": "^3.0.0",
  "postcss": "^8.0.0",
  "autoprefixer": "^10.0.0",
  "jest": "^29.0.0",
  "@testing-library/react": "^14.0.0",
  "@testing-library/jest-dom": "^6.0.0"
}
```

---

## Configuration Files

### Required Configuration Files
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `next.config.js` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `.eslintrc.json` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `prisma/schema.prisma` - Database schema
- `.env.example` - Environment variable template
- `.env.local` - Local environment variables (gitignored)

---

## Decision Rationale Summary

**Key Principles**:
1. **Type Safety**: TypeScript + Prisma + Zod for end-to-end type safety
2. **Security First**: bcrypt, JWT, HTTP-only cookies, rate limiting, input validation
3. **Developer Experience**: Modern tooling, excellent IDE support, fast feedback
4. **Simplicity**: Avoid over-engineering, use proven solutions
5. **Scalability**: Stateless architecture, horizontal scaling capability
6. **Maintainability**: Clear code, good documentation, comprehensive testing

**Trade-offs Accepted**:
- JWT cannot be revoked (acceptable for 7-day tokens)
- Console logging only (sufficient for small scale)
- In-memory rate limiting (acceptable for single server)
- No session store (simpler, but less control)

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
