# Tech Stack Decisions - Unit 2: Product Management

## Overview
This document records technology decisions for Unit 2 (Product Management), building on the foundation established in Unit 1.

**Unit**: Unit 2 - Product Management  
**Baseline**: Inherits tech stack from Unit 1

---

## Inherited Technologies from Unit 1

The following technologies are already established and will be used in Unit 2:

**Frontend**:
- ✅ Next.js 14 (App Router)
- ✅ React 18
- ✅ TypeScript 5
- ✅ Tailwind CSS 3
- ✅ next-themes (dark mode)

**Backend**:
- ✅ Next.js API Routes
- ✅ Prisma ORM 5
- ✅ PostgreSQL 14+

**Validation**:
- ✅ Zod (schema validation)

**Authentication**:
- ✅ JWT + HTTP-only cookies
- ✅ bcrypt (password hashing)

**Testing**:
- ✅ Jest + React Testing Library

**Code Quality**:
- ✅ ESLint + Prettier
- ✅ TypeScript strict mode

---

## New Technology Decisions for Unit 2

### TD-1: Image Storage Solution
**Decision**: Local Filesystem Storage  
**Alternative Considered**: AWS S3, Cloudinary  
**Rationale**: Simplest solution for demo, no external dependencies or costs  
**Implementation**: `/public/uploads/products/` directory  
**NFRs Addressed**: PR-7, SC-7, REL-5, REL-7

**Trade-offs**:
- ✅ Pros: Simple, no API calls, no costs, fast local access
- ❌ Cons: Not scalable for production, no CDN, manual backup

**Migration Path**: ImageService abstraction allows future migration to cloud storage

---

### TD-2: Image Processing Library
**Decision**: None (Native Browser + Node.js fs)  
**Alternative Considered**: Sharp, Jimp  
**Rationale**: No image processing needed for demo (resize, compress, etc.)  
**Implementation**: Direct file write with Node.js `fs` module  
**NFRs Addressed**: PR-7, MAINT-5

**Trade-offs**:
- ✅ Pros: No dependencies, simple implementation
- ❌ Cons: No automatic optimization, no thumbnail generation

**Future Enhancement**: Add Sharp for image optimization if needed

---

### TD-3: File Upload Handling
**Decision**: Next.js API Route with formidable  
**Alternative Considered**: multer, busboy  
**Rationale**: formidable is well-maintained and works well with Next.js  
**Implementation**: Parse multipart/form-data in API route  
**NFRs Addressed**: PR-7, SEC-17, REL-5

**Dependencies**:
```json
{
  "formidable": "^3.5.1"
}
```

---

### TD-4: Search Implementation
**Decision**: Prisma `contains` (case-insensitive)  
**Alternative Considered**: PostgreSQL full-text search, Elasticsearch  
**Rationale**: Simple substring search adequate for small catalogs  
**Implementation**: Prisma where clause with `contains` mode  
**NFRs Addressed**: PR-6, US-4

**Query Example**:
```typescript
where: {
  OR: [
    { name: { contains: searchQuery, mode: 'insensitive' } },
    { description: { contains: searchQuery, mode: 'insensitive' } }
  ]
}
```

**Trade-offs**:
- ✅ Pros: Simple, no additional setup, works for small catalogs
- ❌ Cons: Not optimized for large catalogs, no relevance ranking

---

### TD-5: Pagination Strategy
**Decision**: Offset-based Pagination  
**Alternative Considered**: Cursor-based pagination  
**Rationale**: Simpler for traditional page numbers, adequate for small catalogs  
**Implementation**: Prisma `skip` and `take`  
**NFRs Addressed**: PR-5, SC-5

**Implementation**:
```typescript
const skip = (page - 1) * limit;
const products = await prisma.product.findMany({
  skip,
  take: limit,
  // ... where, orderBy
});
const total = await prisma.product.count({ where });
```

**Trade-offs**:
- ✅ Pros: Simple, supports page numbers, easy to implement
- ❌ Cons: Performance degrades with large offsets, inconsistent with real-time updates

---

### TD-6: Image Filename Strategy
**Decision**: UUID-based Filenames  
**Alternative Considered**: Original filename, timestamp-based  
**Rationale**: Prevents collisions, prevents path traversal attacks  
**Implementation**: `crypto.randomUUID()` + file extension  
**NFRs Addressed**: SEC-20, REL-7

**Example**:
```typescript
const filename = `${crypto.randomUUID()}.${extension}`;
// e.g., "a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg"
```

**Trade-offs**:
- ✅ Pros: Guaranteed unique, secure, no collisions
- ❌ Cons: Not human-readable, can't infer original filename

---

### TD-7: Product Category Management
**Decision**: TypeScript Enum (Hardcoded)  
**Alternative Considered**: Database table, configuration file  
**Rationale**: Fixed categories simplify demo, no dynamic management needed  
**Implementation**: TypeScript enum exported from types  
**NFRs Addressed**: SEC-18, MAINT-4

**Implementation**:
```typescript
export enum ProductCategory {
  ELECTRONICS = 'Electronics',
  CLOTHING = 'Clothing',
  BOOKS = 'Books',
  HOME = 'Home',
  SPORTS = 'Sports'
}
```

**Trade-offs**:
- ✅ Pros: Type-safe, simple, no database queries
- ❌ Cons: Requires code change to add categories, not user-configurable

---

### TD-8: Filter State Management
**Decision**: URL Query Parameters  
**Alternative Considered**: React state only, localStorage  
**Rationale**: Shareable URLs, browser back button works, SEO-friendly  
**Implementation**: Next.js `useSearchParams` and `useRouter`  
**NFRs Addressed**: US-5

**Example URL**:
```
/products?search=laptop&category=Electronics&minPrice=100&maxPrice=500&sortBy=price_asc&page=2
```

**Trade-offs**:
- ✅ Pros: Shareable, bookmarkable, back button works, SEO-friendly
- ❌ Cons: URL can get long, requires parsing

---

### TD-9: Debounce Implementation
**Decision**: Custom React Hook with setTimeout  
**Alternative Considered**: lodash.debounce, use-debounce library  
**Rationale**: Simple custom implementation, no additional dependency  
**Implementation**: `useDebounce` hook  
**NFRs Addressed**: PR-6, US-4

**Implementation**:
```typescript
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}
```

---

### TD-10: Image Preview Implementation
**Decision**: FileReader API + Object URL  
**Alternative Considered**: Base64 encoding  
**Rationale**: Efficient for large images, no memory overhead  
**Implementation**: `URL.createObjectURL(file)`  
**NFRs Addressed**: US-6

**Implementation**:
```typescript
const handleFileChange = (file: File) => {
  const previewUrl = URL.createObjectURL(file);
  setImagePreview(previewUrl);
  // Remember to revoke: URL.revokeObjectURL(previewUrl)
};
```

---

## Technology Stack Summary

### Frontend Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14 | Framework (App Router) |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Styling |
| next-themes | Latest | Dark mode |
| Zod | Latest | Validation |

### Backend Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 14 | API endpoints |
| Prisma | 5 | ORM |
| PostgreSQL | 14+ | Database |
| formidable | 3.5+ | File upload parsing |
| Node.js fs | Built-in | File operations |

### Development Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| TypeScript | 5 | Type checking |
| ESLint | Latest | Linting |
| Prettier | Latest | Formatting |
| Jest | Latest | Testing |
| React Testing Library | Latest | Component testing |

---

## Dependencies Added for Unit 2

```json
{
  "dependencies": {
    "formidable": "^3.5.1"
  },
  "devDependencies": {
    "@types/formidable": "^3.4.5"
  }
}
```

---

## Architecture Patterns

### Service Layer Pattern
- **ProductService**: Product CRUD, search, filter, sort
- **ImageService**: Image upload, delete, validation

### Repository Pattern
- Prisma client acts as repository
- Services encapsulate Prisma queries

### DTO Pattern
- CreateProductDTO, UpdateProductDTO, ProductFilterDTO
- ProductResponseDTO, PaginatedProductsResponseDTO

### Validation Pattern
- Zod schemas for all inputs
- Client-side + server-side validation
- Database constraints as final layer

---

## Performance Optimizations

### Database Indexes
```prisma
model Product {
  // ... fields
  @@index([category])
  @@index([price])
  @@index([stock])
  @@index([createdAt])
}
```

### Query Optimizations
- Pagination (limit result sets)
- Selective field queries (only fetch needed fields)
- Combined filters (single query instead of multiple)
- Debounced search (reduce query frequency)

### Frontend Optimizations
- Image lazy loading (Next.js Image component)
- Debounced search input
- Optimistic UI updates
- Loading states

---

## Security Measures

### Input Validation
- Zod schemas for all API inputs
- File type validation (MIME type check)
- File size validation (5MB limit)
- Filename sanitization (UUID-based)

### Access Control
- adminMiddleware for all admin routes
- Role verification on every request
- Server-side enforcement

### SQL Injection Prevention
- Prisma parameterized queries
- No raw SQL
- User input never concatenated

### Path Traversal Prevention
- UUID-based filenames
- Restricted upload directory
- No user-provided paths

---

## Testing Strategy

### Unit Tests
- ProductService methods
- ImageService methods
- Validation schemas
- Utility functions

### Integration Tests
- API routes (create, read, update, delete)
- Image upload flow
- Search and filter logic

### Component Tests
- ProductForm
- ProductCard
- ProductGrid
- ProductFilters
- ProductSearch

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-21  
**Status**: Complete

