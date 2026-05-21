# NFR Design Patterns - Unit 2: Product Management

## Overview
This document defines the design patterns used to implement the 23 NFR requirements for Unit 2, organized by category. Many patterns inherit from Unit 1.

**Unit**: Unit 2 - Product Management  
**Pattern Categories**: Performance, Security, Reliability, Usability

---

## Performance Patterns

### PP-4: Pagination Pattern
**Purpose**: Limit data transfer and improve page load times

**Pattern**: Offset-based Pagination with Total Count

**Implementation**:
```typescript
// ProductService
async getProducts(filters: ProductFilterDTO) {
  const { page = 1, limit = 10, ...where } = filters;
  const skip = (page - 1) * limit;
  
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: buildWhereClause(where),
      skip,
      take: limit,
      orderBy: buildOrderBy(filters.sortBy)
    }),
    prisma.product.count({
      where: buildWhereClause(where)
    })
  ]);
  
  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1
    }
  };
}
```

**Addresses**: PR-5, PR-8, SC-5

---

### PP-5: Database Index Optimization Pattern
**Purpose**: Optimize query performance for search and filtering

**Pattern**: Strategic Indexes on Filterable/Sortable Fields

**Implementation**:
```prisma
model Product {
  id          String   @id @default(uuid())
  name        String   @unique
  description String
  price       Float
  category    String
  imageUrl    String
  stock       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([category])      // Filter by category
  @@index([price])         // Sort/filter by price
  @@index([stock])         // Filter by stock status
  @@index([createdAt])     // Sort by newest/oldest
}
```

**Addresses**: PR-5, PR-6, PR-8

---

### PP-6: Debounced Search Pattern
**Purpose**: Reduce API calls during search typing

**Pattern**: Custom React Hook with setTimeout

**Implementation**:
```typescript
// hooks/useDebounce.ts
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [value, delay]);
  
  return debouncedValue;
}

// Usage in ProductSearch component
const [searchQuery, setSearchQuery] = useState('');
const debouncedQuery = useDebounce(searchQuery, 300);

useEffect(() => {
  if (debouncedQuery) {
    fetchProducts({ search: debouncedQuery });
  }
}, [debouncedQuery]);
```

**Addresses**: PR-6, US-4

---

### PP-7: Efficient File Upload Pattern
**Purpose**: Handle image uploads efficiently

**Pattern**: Streaming Upload with formidable

**Implementation**:
```typescript
// app/api/upload/image/route.ts
import formidable from 'formidable';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  const form = formidable({
    uploadDir: path.join(process.cwd(), 'public/uploads/products'),
    keepExtensions: true,
    maxFileSize: 5 * 1024 * 1024, // 5MB
    filter: ({ mimetype }) => {
      return mimetype?.startsWith('image/') || false;
    }
  });
  
  // Parse upload
  const [fields, files] = await form.parse(request);
  
  // Generate UUID filename
  const file = files.image[0];
  const ext = path.extname(file.originalFilename);
  const newFilename = `${crypto.randomUUID()}${ext}`;
  const newPath = path.join(uploadDir, newFilename);
  
  // Rename file
  await fs.rename(file.filepath, newPath);
  
  return Response.json({
    url: `/uploads/products/${newFilename}`
  });
}
```

**Addresses**: PR-7, SEC-17, SEC-20

---

## Security Patterns

### SP-8: File Upload Validation Pattern
**Purpose**: Validate uploaded images for security

**Pattern**: Multi-Layer File Validation

**Implementation**:
```typescript
// ImageService
class ImageService {
  private readonly ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  private readonly MAX_SIZE = 5 * 1024 * 1024; // 5MB
  
  validateFile(file: File): ValidationResult {
    // Layer 1: File type validation
    if (!this.ALLOWED_TYPES.includes(file.mimetype)) {
      return {
        valid: false,
        error: 'Invalid file type. Please upload JPEG, PNG, or WebP.'
      };
    }
    
    // Layer 2: File size validation
    if (file.size > this.MAX_SIZE) {
      return {
        valid: false,
        error: 'File too large. Maximum size is 5MB.'
      };
    }
    
    // Layer 3: Extension matches MIME type
    const ext = path.extname(file.originalFilename).toLowerCase();
    const expectedExts = {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp']
    };
    
    if (!expectedExts[file.mimetype]?.includes(ext)) {
      return {
        valid: false,
        error: 'File extension does not match file type.'
      };
    }
    
    return { valid: true };
  }
}
```

**Addresses**: SEC-17, REL-5

---

### SP-9: Secure Filename Generation Pattern
**Purpose**: Prevent path traversal and filename collisions

**Pattern**: UUID-based Filenames

**Implementation**:
```typescript
// ImageService
generateSecureFilename(originalFilename: string): string {
  const ext = path.extname(originalFilename).toLowerCase();
  const uuid = crypto.randomUUID();
  return `${uuid}${ext}`;
}

// Prevents attacks like:
// - "../../../etc/passwd"
// - "../../config.json"
// - "malicious<script>.jpg"
```

**Addresses**: SEC-20

---

### SP-10: Admin Route Protection Pattern
**Purpose**: Ensure only admins can manage products

**Pattern**: Middleware Chain (Auth + Admin)

**Implementation**:
```typescript
// app/api/products/route.ts
export async function POST(request: Request) {
  // Apply middleware chain
  const authResult = await authMiddleware(request);
  if (authResult) return authResult; // 401 if not authenticated
  
  const adminResult = await adminMiddleware(request);
  if (adminResult) return adminResult; // 403 if not admin
  
  // Proceed with product creation
  const data = await request.json();
  const product = await productService.createProduct(data);
  return Response.json(product);
}
```

**Addresses**: SEC-16

---

## Reliability Patterns

### RP-4: Image Cleanup Pattern
**Purpose**: Delete orphaned images when products are deleted

**Pattern**: Pre-Delete Hook with Error Handling

**Implementation**:
```typescript
// ProductService
async deleteProduct(id: string): Promise<void> {
  // Get product to retrieve image URL
  const product = await prisma.product.findUnique({
    where: { id },
    select: { imageUrl: true }
  });
  
  if (!product) {
    throw new NotFoundError('Product not found');
  }
  
  try {
    // Delete image first
    await imageService.deleteImage(product.imageUrl);
  } catch (error) {
    // Log error but continue with product deletion
    logger.warn('Failed to delete product image', { 
      productId: id, 
      imageUrl: product.imageUrl,
      error 
    });
  }
  
  // Delete product (cascade deletes cart items)
  await prisma.product.delete({ where: { id } });
  
  logger.info('Product deleted', { productId: id });
}
```

**Addresses**: REL-7, REL-8

---

### RP-5: Data Integrity Pattern
**Purpose**: Ensure product data integrity at all layers

**Pattern**: Triple-Layer Validation

**Implementation**:
```typescript
// Layer 1: Client-side (React form)
<form onSubmit={handleSubmit}>
  <Input
    value={name}
    onChange={setName}
    error={errors.name}
    required
  />
</form>

// Layer 2: Server-side (Zod schema)
const createProductSchema = z.object({
  name: z.string().min(1).max(200).trim(),
  price: z.number().positive(),
  // ...
});

export async function POST(request: Request) {
  const body = await request.json();
  const result = createProductSchema.safeParse(body);
  
  if (!result.success) {
    return Response.json({ errors: result.error }, { status: 400 });
  }
  
  // Layer 3: Database constraints
  // Prisma will enforce unique constraint on name
  const product = await prisma.product.create({
    data: result.data
  });
}

// Layer 3: Database (Prisma schema)
model Product {
  name String @unique  // Enforces uniqueness
}
```

**Addresses**: REL-6, SEC-18

---

### RP-6: Upload Failure Handling Pattern
**Purpose**: Handle image upload failures gracefully

**Pattern**: Try-Catch with User-Friendly Errors

**Implementation**:
```typescript
// ImageService
async uploadImage(file: File): Promise<string> {
  try {
    // Validate file
    const validation = this.validateFile(file);
    if (!validation.valid) {
      throw new ValidationError(validation.error);
    }
    
    // Generate secure filename
    const filename = this.generateSecureFilename(file.originalFilename);
    const filepath = path.join(this.uploadDir, filename);
    
    // Write file
    await fs.writeFile(filepath, file.buffer);
    
    // Return public URL
    return `/uploads/products/${filename}`;
    
  } catch (error) {
    if (error instanceof ValidationError) {
      throw error; // Re-throw validation errors
    }
    
    // Filesystem errors
    logger.error('Image upload failed', error);
    throw new Error('Upload failed. Please try again.');
  }
}
```

**Addresses**: REL-5

---

## Usability Patterns

### UP-1: Filter State Persistence Pattern
**Purpose**: Persist filter state in URL for shareability

**Pattern**: URL Query Parameters with Next.js Router

**Implementation**:
```typescript
// ProductsPage
const searchParams = useSearchParams();
const router = useRouter();

// Read filters from URL
const filters = {
  search: searchParams.get('search') || '',
  category: searchParams.get('category') || '',
  minPrice: searchParams.get('minPrice') || '',
  maxPrice: searchParams.get('maxPrice') || '',
  inStock: searchParams.get('inStock') === 'true',
  sortBy: searchParams.get('sortBy') || 'newest',
  page: parseInt(searchParams.get('page') || '1')
};

// Update URL when filters change
const updateFilters = (newFilters: Partial<Filters>) => {
  const params = new URLSearchParams(searchParams);
  
  Object.entries(newFilters).forEach(([key, value]) => {
    if (value) {
      params.set(key, String(value));
    } else {
      params.delete(key);
    }
  });
  
  router.push(`/products?${params.toString()}`);
};
```

**Addresses**: US-5

---

### UP-2: Image Preview Pattern
**Purpose**: Show image preview before upload

**Pattern**: FileReader API with Object URL

**Implementation**:
```typescript
// ProductForm
const [imagePreview, setImagePreview] = useState<string | null>(null);

const handleImageChange = (file: File) => {
  // Create preview URL
  const previewUrl = URL.createObjectURL(file);
  setImagePreview(previewUrl);
  
  // Clean up on unmount
  return () => URL.revokeObjectURL(previewUrl);
};

return (
  <div>
    <input
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={(e) => handleImageChange(e.target.files[0])}
    />
    {imagePreview && (
      <img src={imagePreview} alt="Preview" className="w-32 h-32" />
    )}
  </div>
);
```

**Addresses**: US-6

---

### UP-3: Loading State Pattern
**Purpose**: Provide feedback during async operations

**Pattern**: Loading States with Optimistic UI

**Implementation**:
```typescript
// ProductsPage
const [isLoading, setIsLoading] = useState(false);
const [products, setProducts] = useState([]);

const fetchProducts = async (filters: Filters) => {
  setIsLoading(true);
  try {
    const response = await fetch(`/api/products?${buildQuery(filters)}`);
    const data = await response.json();
    setProducts(data.products);
  } catch (error) {
    showError('Failed to load products');
  } finally {
    setIsLoading(false);
  }
};

return (
  <div>
    {isLoading ? (
      <LoadingSpinner />
    ) : products.length > 0 ? (
      <ProductGrid products={products} />
    ) : (
      <EmptyState message="No products found" />
    )}
  </div>
);
```

**Addresses**: US-4, US-5, US-7

---

## Pattern Summary

| Pattern | Category | Addresses NFRs | Complexity |
|---------|----------|----------------|------------|
| Pagination | Performance | PR-5, PR-8, SC-5 | Low |
| Database Indexes | Performance | PR-5, PR-6, PR-8 | Low |
| Debounced Search | Performance | PR-6, US-4 | Low |
| Efficient File Upload | Performance | PR-7, SEC-17, SEC-20 | Medium |
| File Upload Validation | Security | SEC-17, REL-5 | Medium |
| Secure Filename Generation | Security | SEC-20 | Low |
| Admin Route Protection | Security | SEC-16 | Low |
| Image Cleanup | Reliability | REL-7, REL-8 | Medium |
| Data Integrity | Reliability | REL-6, SEC-18 | Medium |
| Upload Failure Handling | Reliability | REL-5 | Low |
| Filter State Persistence | Usability | US-5 | Medium |
| Image Preview | Usability | US-6 | Low |
| Loading States | Usability | US-4, US-5, US-7 | Low |

**Total Patterns**: 13 (Unit 2) + 14 (inherited from Unit 1) = 27

---

## NFR Coverage Matrix

| NFR Requirement | Design Pattern(s) | Status |
|-----------------|-------------------|--------|
| PR-5 to PR-8 | PP-4 to PP-7 | ✅ Covered |
| SC-5 to SC-7 | PP-4, Inherited patterns | ✅ Covered |
| SEC-16 to SEC-20 | SP-8 to SP-10, Inherited patterns | ✅ Covered |
| REL-5 to REL-8 | RP-4 to RP-6 | ✅ Covered |
| AV-3 | Inherited patterns | ✅ Covered |
| MAINT-4 to MAINT-5 | Service layer pattern | ✅ Covered |
| US-4 to US-7 | UP-1 to UP-3 | ✅ Covered |

**Coverage**: 23/23 NFR requirements addressed (100%)

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-21  
**Status**: Complete

