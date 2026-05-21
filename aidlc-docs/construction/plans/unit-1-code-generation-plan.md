# Code Generation Plan - Unit 1: Authentication & Foundation

## Overview
This plan outlines the step-by-step code generation for Unit 1, creating all application code, tests, and configuration files based on the functional design, NFR requirements, and NFR design artifacts.

**Unit**: Unit 1 - Authentication & Foundation  
**Project Type**: Greenfield (multi-unit monolith)  
**Workspace Root**: `e:\AIDLC_Demo\aidlc-workflows`  
**Code Location**: Workspace root (NEVER in aidlc-docs/)  
**Stories Implemented**: 5 (Stories 1.1-1.5)

---

## Unit Context

### Stories Assigned to Unit 1
- Story 1.1: User Registration
- Story 1.2: User Login
- Story 1.3: User Logout
- Story 1.4: Protected Routes (Customer)
- Story 1.5: Admin Access Control

### Dependencies
- None (foundation unit)

### Provides to Other Units
- Authentication system (JWT)
- Shared UI components
- Database schema (all 6 models)
- Middleware (auth, admin, error)
- Utilities (JWT, password, Prisma, logger)

---

## Code Generation Steps

### Phase 1: Project Structure Setup

#### Step 1: Initialize Next.js Project
- [ ] Create `package.json` with dependencies
- [ ] Create `tsconfig.json` for TypeScript configuration
- [ ] Create `next.config.js` for Next.js configuration
- [ ] Create `.env.example` for environment variables template
- [ ] Create `.gitignore` for version control
- [ ] **Stories**: Foundation for all stories

#### Step 2: Setup Tailwind CSS
- [ ] Create `tailwind.config.js` with theme configuration (light/dark mode)
- [ ] Create `postcss.config.js` for PostCSS
- [ ] Create `app/globals.css` with Tailwind directives
- [ ] **Stories**: Foundation for all stories

#### Step 3: Setup Prisma ORM
- [ ] Create `prisma/schema.prisma` with all 6 models (User, Product, Cart, CartItem, Order, OrderItem)
- [ ] Create Prisma client utility at `lib/utils/prisma.ts`
- [ ] **Stories**: Foundation for all stories

---

### Phase 2: Utilities & Middleware

#### Step 4: Create JWT Utility
- [ ] Create `lib/utils/jwt.ts` with sign, verify, decode functions
- [ ] **Stories**: 1.2 (Login), 1.4 (Protected Routes)

#### Step 5: Create Password Utility
- [ ] Create `lib/utils/password.ts` with hash and verify functions
- [ ] **Stories**: 1.1 (Registration), 1.2 (Login)

#### Step 6: Create Logger Utility
- [ ] Create `lib/utils/logger.ts` with info, warn, error methods
- [ ] **Stories**: All stories (logging)

#### Step 7: Create Auth Middleware
- [ ] Create `middleware/authMiddleware.ts` for JWT validation
- [ ] **Stories**: 1.4 (Protected Routes)

#### Step 8: Create Admin Middleware
- [ ] Create `middleware/adminMiddleware.ts` for role verification
- [ ] **Stories**: 1.5 (Admin Access Control)

#### Step 9: Create Error Middleware
- [ ] Create `middleware/errorMiddleware.ts` for centralized error handling
- [ ] **Stories**: All stories (error handling)

#### Step 10: Create Rate Limit Middleware
- [ ] Create `middleware/rateLimitMiddleware.ts` for brute force protection
- [ ] **Stories**: 1.1 (Registration), 1.2 (Login)

#### Step 11: Create Security Headers Middleware
- [ ] Create `middleware/securityHeadersMiddleware.ts` for security headers
- [ ] **Stories**: All stories (security)

#### Step 12: Create CORS Middleware
- [ ] Create `middleware/corsMiddleware.ts` for CORS configuration
- [ ] **Stories**: All stories (security)

---

### Phase 3: Validators

#### Step 13: Create Auth Validator
- [ ] Create `lib/validators/authValidator.ts` with Zod schemas for registration and login
- [ ] **Stories**: 1.1 (Registration), 1.2 (Login)

---

### Phase 4: Services (Business Logic)

#### Step 14: Create AuthService
- [ ] Create `lib/services/AuthService.ts` with all authentication methods
- [ ] Implement `register()` method
- [ ] Implement `login()` method
- [ ] Implement `validateToken()` method
- [ ] Implement `getUserById()` method
- [ ] Implement `checkAdminRole()` method
- [ ] **Stories**: 1.1, 1.2, 1.3, 1.4, 1.5

---

### Phase 5: API Routes

#### Step 15: Create Registration API Route
- [ ] Create `app/api/auth/register/route.ts` for POST /api/auth/register
- [ ] **Stories**: 1.1 (User Registration)

#### Step 16: Create Login API Route
- [ ] Create `app/api/auth/login/route.ts` for POST /api/auth/login
- [ ] **Stories**: 1.2 (User Login)

#### Step 17: Create Logout API Route
- [ ] Create `app/api/auth/logout/route.ts` for POST /api/auth/logout
- [ ] **Stories**: 1.3 (User Logout)

#### Step 18: Create Current User API Route
- [ ] Create `app/api/auth/me/route.ts` for GET /api/auth/me
- [ ] **Stories**: 1.4 (Protected Routes)

#### Step 19: Create Health Check API Route
- [ ] Create `app/api/health/route.ts` for GET /api/health
- [ ] **Stories**: Infrastructure (monitoring)

---

### Phase 6: Shared Components

#### Step 20: Create Layout Component
- [ ] Create `components/shared/Layout.tsx` with header and footer
- [ ] **Stories**: All stories (UI foundation)

#### Step 21: Create Header Component
- [ ] Create `components/shared/Header.tsx` with navigation and user menu
- [ ] **Stories**: All stories (navigation)

#### Step 22: Create Navigation Component
- [ ] Create `components/shared/Navigation.tsx` with role-based links
- [ ] **Stories**: 1.5 (Admin Access Control)

#### Step 23: Create Button Component
- [ ] Create `components/shared/Button.tsx` with variants and loading state
- [ ] **Stories**: All stories (UI)

#### Step 24: Create Input Component
- [ ] Create `components/shared/Input.tsx` with validation display
- [ ] **Stories**: 1.1, 1.2 (forms)

#### Step 25: Create Modal Component
- [ ] Create `components/shared/Modal.tsx` for dialogs
- [ ] **Stories**: All stories (UI)

#### Step 26: Create LoadingSpinner Component
- [ ] Create `components/shared/LoadingSpinner.tsx` for loading states
- [ ] **Stories**: All stories (UX)

#### Step 27: Create ErrorMessage Component
- [ ] Create `components/shared/ErrorMessage.tsx` for error display
- [ ] **Stories**: All stories (error handling)

---

### Phase 7: Authentication Components

#### Step 28: Create LoginForm Component
- [ ] Create `components/auth/LoginForm.tsx` with email/password inputs
- [ ] **Stories**: 1.2 (User Login)

#### Step 29: Create RegisterForm Component
- [ ] Create `components/auth/RegisterForm.tsx` with email/password/confirm inputs
- [ ] **Stories**: 1.1 (User Registration)

#### Step 30: Create AuthGuard Component
- [ ] Create `components/auth/AuthGuard.tsx` for route protection
- [ ] **Stories**: 1.4 (Protected Routes)

---

### Phase 8: Pages

#### Step 31: Create HomePage
- [ ] Create `app/page.tsx` with welcome message and navigation
- [ ] **Stories**: Foundation (landing page)

#### Step 32: Create LoginPage
- [ ] Create `app/login/page.tsx` with LoginForm
- [ ] **Stories**: 1.2 (User Login)

#### Step 33: Create RegisterPage
- [ ] Create `app/register/page.tsx` with RegisterForm
- [ ] **Stories**: 1.1 (User Registration)

---

### Phase 9: Context Providers

#### Step 34: Create Theme Context
- [ ] Create `contexts/ThemeContext.tsx` for light/dark mode
- [ ] **Stories**: All stories (theme support)

#### Step 35: Create Auth Context (Optional)
- [ ] Create `contexts/AuthContext.tsx` for auth state management
- [ ] **Stories**: All stories (auth state)

---

### Phase 10: Configuration & Setup

#### Step 36: Create Root Layout
- [ ] Create `app/layout.tsx` with providers and global styles
- [ ] **Stories**: All stories (app structure)

#### Step 37: Create Middleware Configuration
- [ ] Create `middleware.ts` for Next.js middleware (security headers, CORS)
- [ ] **Stories**: All stories (security)

#### Step 38: Create ESLint Configuration
- [ ] Create `.eslintrc.json` for code quality
- [ ] **Stories**: Code quality

#### Step 39: Create Prettier Configuration
- [ ] Create `.prettierrc` for code formatting
- [ ] **Stories**: Code quality

---

### Phase 11: Testing

#### Step 40: Create Jest Configuration
- [ ] Create `jest.config.js` for testing setup
- [ ] Create `jest.setup.js` for test environment
- [ ] **Stories**: Testing infrastructure

#### Step 41: Create AuthService Tests
- [ ] Create `lib/services/__tests__/AuthService.test.ts`
- [ ] Test registration logic
- [ ] Test login logic
- [ ] Test token validation
- [ ] **Stories**: 1.1, 1.2, 1.4

#### Step 42: Create Middleware Tests
- [ ] Create `middleware/__tests__/authMiddleware.test.ts`
- [ ] Create `middleware/__tests__/adminMiddleware.test.ts`
- [ ] **Stories**: 1.4, 1.5

#### Step 43: Create Component Tests
- [ ] Create `components/auth/__tests__/LoginForm.test.tsx`
- [ ] Create `components/auth/__tests__/RegisterForm.test.tsx`
- [ ] **Stories**: 1.1, 1.2

---

### Phase 12: Documentation

#### Step 44: Create Code Summary Document
- [ ] Create `aidlc-docs/construction/unit-1-auth-foundation/code/code-summary.md`
- [ ] Document all generated files with descriptions
- [ ] **Stories**: Documentation

#### Step 45: Create API Documentation
- [ ] Create `aidlc-docs/construction/unit-1-auth-foundation/code/api-documentation.md`
- [ ] Document all API endpoints with request/response examples
- [ ] **Stories**: Documentation

#### Step 46: Update README
- [ ] Create `README.md` with setup instructions
- [ ] Document environment variables
- [ ] Document development commands
- [ ] **Stories**: Documentation

---

### Phase 13: Database & Deployment

#### Step 47: Create Database Migration Script
- [ ] Create migration script for Prisma schema
- [ ] Document migration commands
- [ ] **Stories**: Database setup

#### Step 48: Create Deployment Configuration
- [ ] Create `.env.production.example` for production environment
- [ ] Document deployment steps
- [ ] **Stories**: Deployment

---

## Generation Summary

**Total Steps**: 48  
**Total Files to Generate**: 45+ files  
**Stories Covered**: 5 (all Unit 1 stories)

### File Breakdown
- **Configuration**: 10 files (package.json, tsconfig.json, etc.)
- **Utilities**: 4 files (JWT, password, Prisma, logger)
- **Middleware**: 6 files (auth, admin, error, rate limit, security headers, CORS)
- **Validators**: 1 file (auth validator)
- **Services**: 1 file (AuthService)
- **API Routes**: 5 files (register, login, logout, me, health)
- **Shared Components**: 8 files (Layout, Header, Navigation, Button, Input, Modal, LoadingSpinner, ErrorMessage)
- **Auth Components**: 3 files (LoginForm, RegisterForm, AuthGuard)
- **Pages**: 3 files (HomePage, LoginPage, RegisterPage)
- **Contexts**: 2 files (ThemeContext, AuthContext)
- **Tests**: 4+ test files
- **Documentation**: 3 files (code summary, API docs, README)
- **Database**: 1 file (Prisma schema)

---

## Story Traceability

| Story | Steps | Files Generated |
|-------|-------|-----------------|
| 1.1: User Registration | 5, 13, 14, 15, 29, 33, 41, 43 | RegisterForm, register API, AuthService.register, tests |
| 1.2: User Login | 4, 5, 13, 14, 16, 28, 32, 41, 43 | LoginForm, login API, AuthService.login, tests |
| 1.3: User Logout | 14, 17 | logout API, AuthService |
| 1.4: Protected Routes | 4, 7, 14, 18, 30, 41, 42 | authMiddleware, AuthGuard, me API, tests |
| 1.5: Admin Access Control | 8, 14, 22, 42 | adminMiddleware, Navigation (role-based), tests |

---

**Plan Status**: Ready for Approval  
**Next Step**: User approves plan, then proceed to Part 2 (Generation)
