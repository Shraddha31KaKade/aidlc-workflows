# Logical Components - Unit 1: Authentication & Foundation

## Overview
This document defines the logical components (middleware, utilities, validators) that implement the NFR design patterns for Unit 1.

**Unit**: Unit 1 - Authentication & Foundation  
**Component Categories**: Middleware, Utilities, Validators, Services

---

## Middleware Components

### 1. authMiddleware

**Purpose**: Verify JWT token and attach user to request

**Location**: `middleware/authMiddleware.ts`

**Responsibilities**:
- Extract JWT token from HTTP-only cookie
- Verify token signature
- Check token expiration
- Retrieve user from database
- Attach user to request object
- Handle authentication errors

**Interface**:
```typescript
export async function authMiddleware(
  request: Request
): Promise<{ user: User } | Response>
```

**Logic Flow**:
1. Extract token from cookie (`auth_token`)
2. If no token → Return 401 Unauthorized
3. Verify JWT signature using secret
4. If invalid signature → Return 401 Unauthorized
5. Check token expiration
6. If expired → Return 401 Unauthorized
7. Extract userId from token payload
8. Retrieve user from database
9. If user not found → Return 401 Unauthorized
10. Attach user to request
11. Continue to next handler

**Error Responses**:
- 401: Token missing, invalid, expired, or user not found

**Dependencies**:
- `jsonwebtoken` library
- `AuthService.validateToken()`
- Prisma client

**Pattern**: Authorization Pattern (SP-2)

---

### 2. adminMiddleware

**Purpose**: Verify user has admin role

**Location**: `middleware/adminMiddleware.ts`

**Responsibilities**:
- Check if user exists on request (from authMiddleware)
- Verify user role is ADMIN
- Return 403 if not admin

**Interface**:
```typescript
export async function adminMiddleware(
  request: Request & { user: User }
): Promise<void | Response>
```

**Logic Flow**:
1. Check if user exists on request
2. If no user → Return 401 Unauthorized (should not happen if authMiddleware ran)
3. Check if user.role === "ADMIN"
4. If not admin → Return 403 Forbidden
5. Continue to next handler

**Error Responses**:
- 401: User not authenticated
- 403: User is not admin

**Dependencies**:
- Requires authMiddleware to run first

**Pattern**: Authorization Pattern (SP-2)

---

### 3. errorMiddleware

**Purpose**: Centralized error handling

**Location**: `middleware/errorMiddleware.ts`

**Responsibilities**:
- Catch unhandled errors
- Format error responses
- Log errors
- Prevent information leakage

**Interface**:
```typescript
export function errorHandler(
  error: Error,
  request: Request
): Response
```

**Logic Flow**:
1. Log error with stack trace
2. Determine error type
3. Format appropriate response
4. Return error response

**Error Type Handling**:
- `ValidationError` → 400 Bad Request
- `AuthenticationError` → 401 Unauthorized
- `AuthorizationError` → 403 Forbidden
- `NotFoundError` → 404 Not Found
- `ConflictError` → 409 Conflict
- `Unknown Error` → 500 Internal Server Error (generic message)

**Security**: Never expose stack traces or sensitive details in production

**Dependencies**:
- Logger utility

**Pattern**: Error Handling Pattern (RP-1)

---

### 4. rateLimitMiddleware

**Purpose**: Rate limit authentication endpoints

**Location**: `middleware/rateLimitMiddleware.ts`

**Responsibilities**:
- Track request counts per IP
- Enforce rate limits
- Reset counters after time window
- Return 429 when limit exceeded

**Interface**:
```typescript
export function rateLimitMiddleware(
  maxAttempts: number,
  windowMs: number
): (request: Request) => Promise<void | Response>
```

**Logic Flow**:
1. Extract IP address from request
2. Check rate limit store for IP
3. If no record or window expired → Create new record
4. If attempts >= max → Return 429 Too Many Requests
5. Increment attempt counter
6. Continue to next handler

**Configuration**:
- Login: 10 attempts per 15 minutes
- Registration: 5 attempts per 15 minutes

**Storage**: In-memory Map (simple, single-server only)

**Dependencies**: None

**Pattern**: Rate Limiting Pattern (SP-5)

---

### 5. securityHeadersMiddleware

**Purpose**: Set security headers on all responses

**Location**: `middleware/securityHeadersMiddleware.ts`

**Responsibilities**:
- Set security headers
- Environment-specific headers (HSTS in production only)

**Interface**:
```typescript
export function securityHeadersMiddleware(
  request: Request
): Response
```

**Headers Set**:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security: max-age=31536000` (production only)

**Dependencies**: None

**Pattern**: Security Headers Pattern (SP-7)

---

### 6. corsMiddleware

**Purpose**: Handle CORS requests

**Location**: `middleware/corsMiddleware.ts`

**Responsibilities**:
- Check origin against whitelist
- Set CORS headers for allowed origins
- Handle preflight requests

**Interface**:
```typescript
export function corsMiddleware(
  request: Request
): Response
```

**Configuration**:
- Allowed origins: Whitelist (configurable)
- Credentials: true
- Methods: GET, POST, PUT, DELETE
- Headers: Content-Type, Authorization

**Dependencies**: None

**Pattern**: CORS Configuration Pattern (SP-6)

---

## Utility Components

### 7. JWT Utility

**Purpose**: JWT token operations

**Location**: `lib/utils/jwt.ts`

**Responsibilities**:
- Generate JWT tokens
- Verify JWT tokens
- Decode JWT tokens

**Interface**:
```typescript
export const jwtUtil = {
  sign(payload: TokenPayload): string,
  verify(token: string): TokenPayload,
  decode(token: string): TokenPayload | null
};

interface TokenPayload {
  userId: string;
  email: string;
  role: Role;
  iat: number;
  exp: number;
}
```

**Configuration**:
- Secret: `process.env.JWT_SECRET`
- Algorithm: HS256
- Expiration: 7 days

**Dependencies**:
- `jsonwebtoken` library

**Pattern**: Authentication Flow Pattern (SP-1)

---

### 8. Password Utility

**Purpose**: Password hashing and verification

**Location**: `lib/utils/password.ts`

**Responsibilities**:
- Hash passwords with bcrypt
- Verify passwords against hashes

**Interface**:
```typescript
export const passwordUtil = {
  hash(plainPassword: string): Promise<string>,
  verify(plainPassword: string, hashedPassword: string): Promise<boolean>
};
```

**Configuration**:
- Salt rounds: 10
- Algorithm: bcrypt

**Dependencies**:
- `bcrypt` library

**Pattern**: Password Security Pattern (SP-4)

---

### 9. Prisma Client Utility

**Purpose**: Singleton Prisma client with connection pooling

**Location**: `lib/utils/prisma.ts`

**Responsibilities**:
- Provide single Prisma client instance
- Configure connection pooling
- Handle connection lifecycle

**Interface**:
```typescript
export const prisma: PrismaClient;
```

**Configuration**:
- Connection pool: 5-10 connections
- Log levels: error, warn

**Dependencies**:
- `@prisma/client`

**Pattern**: Database Connection Pooling Pattern (PP-1)

---

### 10. Logger Utility

**Purpose**: Centralized logging with log levels

**Location**: `lib/utils/logger.ts`

**Responsibilities**:
- Log messages with levels (INFO, WARN, ERROR)
- Format log entries
- Output to console (development)

**Interface**:
```typescript
export const logger = {
  info(message: string, data?: any): void,
  warn(message: string, data?: any): void,
  error(message: string, error?: Error): void
};
```

**Log Format**:
```json
{
  "timestamp": "2026-05-20T12:00:00Z",
  "level": "INFO",
  "message": "User logged in",
  "data": { "userId": "123", "email": "user@example.com" }
}
```

**Dependencies**: None (console only)

**Pattern**: Logging Pattern (RP-2)

---

## Validator Components

### 11. Auth Validator

**Purpose**: Zod schemas for authentication input validation

**Location**: `lib/validators/authValidator.ts`

**Responsibilities**:
- Define validation schemas
- Validate registration input
- Validate login input

**Schemas**:

**Registration Schema**:
```typescript
export const registerSchema = z.object({
  email: z.string()
    .email("Invalid email format")
    .max(255, "Email too long")
    .transform(val => val.toLowerCase()),
  password: z.string()
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password too long"),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});
```

**Login Schema**:
```typescript
export const loginSchema = z.object({
  email: z.string()
    .email("Invalid email format")
    .transform(val => val.toLowerCase()),
  password: z.string()
    .min(1, "Password is required")
});
```

**Dependencies**:
- `zod` library

**Pattern**: Input Validation Pattern (SP-3)

---

## Service Components

### 12. AuthService

**Purpose**: Authentication business logic

**Location**: `lib/services/AuthService.ts`

**Responsibilities**:
- User registration
- User login
- Token validation
- User retrieval
- Role verification

**Methods**:
- `register(email, password): Promise<User>`
- `login(email, password): Promise<{ user, token }>`
- `validateToken(token): Promise<User>`
- `getUserById(id): Promise<User>`
- `checkAdminRole(userId): Promise<boolean>`

**Dependencies**:
- Prisma client
- Password utility
- JWT utility
- Logger utility

**Pattern**: Authentication Flow Pattern (SP-1), Authorization Pattern (SP-2)

---

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    API Request                          │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│              Middleware Chain                           │
├─────────────────────────────────────────────────────────┤
│  1. securityHeadersMiddleware                           │
│  2. corsMiddleware                                      │
│  3. rateLimitMiddleware (auth endpoints only)           │
│  4. authMiddleware (protected routes)                   │
│  5. adminMiddleware (admin routes)                      │
│  6. errorMiddleware (catch all)                         │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  API Route Handler                      │
├─────────────────────────────────────────────────────────┤
│  - Validate input (Zod schema)                          │
│  - Call service layer                                   │
│  - Format response                                      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                   Service Layer                         │
├─────────────────────────────────────────────────────────┤
│  AuthService                                            │
│  - Business logic                                       │
│  - Uses utilities (JWT, Password, Logger)               │
│  - Uses Prisma client                                   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                   Database Layer                        │
├─────────────────────────────────────────────────────────┤
│  Prisma Client → PostgreSQL                             │
└─────────────────────────────────────────────────────────┘
```

---

## Component Dependencies

### Middleware Dependencies
- authMiddleware → JWT utility, AuthService, Prisma
- adminMiddleware → authMiddleware (must run first)
- errorMiddleware → Logger utility
- rateLimitMiddleware → None
- securityHeadersMiddleware → None
- corsMiddleware → None

### Utility Dependencies
- JWT utility → jsonwebtoken library
- Password utility → bcrypt library
- Prisma utility → @prisma/client
- Logger utility → None

### Validator Dependencies
- Auth validator → zod library

### Service Dependencies
- AuthService → Prisma, Password utility, JWT utility, Logger utility

---

## Component Summary

| Component | Type | Dependencies | Pattern |
|-----------|------|--------------|---------|
| authMiddleware | Middleware | JWT, AuthService, Prisma | SP-2 |
| adminMiddleware | Middleware | authMiddleware | SP-2 |
| errorMiddleware | Middleware | Logger | RP-1 |
| rateLimitMiddleware | Middleware | None | SP-5 |
| securityHeadersMiddleware | Middleware | None | SP-7 |
| corsMiddleware | Middleware | None | SP-6 |
| JWT utility | Utility | jsonwebtoken | SP-1 |
| Password utility | Utility | bcrypt | SP-4 |
| Prisma utility | Utility | @prisma/client | PP-1 |
| Logger utility | Utility | None | RP-2 |
| Auth validator | Validator | zod | SP-3 |
| AuthService | Service | Prisma, Password, JWT, Logger | SP-1, SP-2 |

**Total Components**: 12

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
