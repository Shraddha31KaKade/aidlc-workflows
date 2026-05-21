# Domain Entities - Unit 2: Product Management

## Overview
This document defines the domain entities, value objects, and enums for Unit 2 (Product Management), focusing on the Product entity and related concepts.

**Unit**: Unit 2 - Product Management  
**Stories**: 10 (Stories 2.1-2.5, 3.1-3.5)

---

## Core Entities

### Product Entity

**Purpose**: Represents a product in the e-commerce catalog

**Attributes**:
```typescript
interface Product {
  id: string;                    // UUID, primary key
  name: string;                  // Product name (1-200 chars)
  description: string;           // Product description (1-2000 chars)
  price: number;                 // Price in dollars (> 0, max 2 decimals)
  category: ProductCategory;     // Product category (enum)
  imageUrl: string;              // Image file path or URL
  stock: number;                 // Available stock quantity (>= 0)
  createdAt: Date;              // Creation timestamp
  updatedAt: Date;              // Last update timestamp
}
```

**Business Rules**:
- Name must be unique within the catalog
- Price must be greater than 0
- Price must have maximum 2 decimal places
- Stock cannot be negative
- Image URL must be valid file path or URL
- Description is required (cannot be empty)

**Relationships**:
- One Product can have many CartItems
- One Product can have many OrderItems

---

## Value Objects

### ProductCategory (Enum)

**Purpose**: Predefined product categories for classification

**Values**:
```typescript
enum ProductCategory {
  ELECTRONICS = 'Electronics',
  CLOTHING = 'Clothing',
  BOOKS = 'Books',
  HOME = 'Home',
  SPORTS = 'Sports'
}
```

**Usage**: Dropdown selection in product form, filter option in product browsing

---

### Price (Value Object)

**Purpose**: Represents monetary value with validation

**Structure**:
```typescript
interface Price {
  amount: number;        // Numeric value
  currency: string;      // Always 'USD' for this application
  formatted: string;     // Display format: '$XX.XX'
}
```

**Validation Rules**:
- Amount must be > 0
- Amount must have max 2 decimal places
- Currency is always 'USD' (hardcoded)

**Formatting**:
```typescript
function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
```

---

### StockStatus (Computed Value)

**Purpose**: Derived stock availability status

**Computation**:
```typescript
type StockStatus = 'IN_STOCK' | 'OUT_OF_STOCK';

function getStockStatus(stock: number): StockStatus {
  return stock > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK';
}
```

**Display**:
- IN_STOCK: Green badge "In Stock"
- OUT_OF_STOCK: Red badge "Out of Stock"

---

### ImageFile (Value Object)

**Purpose**: Represents uploaded product image

**Structure**:
```typescript
interface ImageFile {
  filename: string;      // Original filename
  path: string;          // Storage path (e.g., '/uploads/products/abc123.jpg')
  url: string;           // Public URL for display
  size: number;          // File size in bytes
  mimeType: string;      // MIME type (image/jpeg, image/png, image/webp)
}
```

**Validation Rules**:
- Allowed MIME types: image/jpeg, image/png, image/webp
- Max file size: 5MB (5,242,880 bytes)
- Filename must be sanitized (no special characters)

---

## Prisma Schema (Product Model)

**Note**: Product model was already defined in Unit 1 as part of the complete schema. This section documents it for reference.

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

  cartItems   CartItem[]
  orderItems  OrderItem[]

  @@index([category])
  @@index([price])
  @@index([stock])
  @@index([createdAt])
}
```

**Indexes**:
- `category`: For filtering by category
- `price`: For sorting and filtering by price
- `stock`: For filtering by stock status
- `createdAt`: For sorting by newest/oldest

---

## Data Transfer Objects (DTOs)

### CreateProductDTO

**Purpose**: Data structure for creating a new product

```typescript
interface CreateProductDTO {
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
}
```

**Validation** (Zod Schema):
```typescript
const createProductSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .max(200, 'Name must not exceed 200 characters')
    .trim(),
  description: z.string()
    .min(1, 'Description is required')
    .max(2000, 'Description must not exceed 2000 characters')
    .trim(),
  price: z.number()
    .positive('Price must be greater than 0')
    .refine((val) => Number(val.toFixed(2)) === val, {
      message: 'Price must have maximum 2 decimal places'
    }),
  category: z.nativeEnum(ProductCategory, {
    errorMap: () => ({ message: 'Invalid category' })
  }),
  imageUrl: z.string()
    .min(1, 'Image is required')
    .url('Invalid image URL'),
  stock: z.number()
    .int('Stock must be an integer')
    .nonnegative('Stock cannot be negative')
});
```

---

### UpdateProductDTO

**Purpose**: Data structure for updating an existing product

```typescript
interface UpdateProductDTO {
  name?: string;
  description?: string;
  price?: number;
  category?: ProductCategory;
  imageUrl?: string;
  stock?: number;
}
```

**Validation** (Zod Schema):
```typescript
const updateProductSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .max(200, 'Name must not exceed 200 characters')
    .trim()
    .optional(),
  description: z.string()
    .min(1, 'Description is required')
    .max(2000, 'Description must not exceed 2000 characters')
    .trim()
    .optional(),
  price: z.number()
    .positive('Price must be greater than 0')
    .refine((val) => Number(val.toFixed(2)) === val, {
      message: 'Price must have maximum 2 decimal places'
    })
    .optional(),
  category: z.nativeEnum(ProductCategory, {
    errorMap: () => ({ message: 'Invalid category' })
  }).optional(),
  imageUrl: z.string()
    .min(1, 'Image is required')
    .url('Invalid image URL')
    .optional(),
  stock: z.number()
    .int('Stock must be an integer')
    .nonnegative('Stock cannot be negative')
    .optional()
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided for update'
});
```

---

### ProductFilterDTO

**Purpose**: Data structure for filtering products

```typescript
interface ProductFilterDTO {
  search?: string;           // Search in name and description
  category?: ProductCategory; // Filter by category
  minPrice?: number;         // Minimum price
  maxPrice?: number;         // Maximum price
  inStock?: boolean;         // Filter by stock status (true = in stock only)
  sortBy?: ProductSortOption; // Sort option
  page?: number;             // Page number (1-indexed)
  limit?: number;            // Items per page
}
```

**Validation** (Zod Schema):
```typescript
const productFilterSchema = z.object({
  search: z.string().trim().optional(),
  category: z.nativeEnum(ProductCategory).optional(),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().positive().optional(),
  inStock: z.boolean().optional(),
  sortBy: z.enum([
    'price_asc',
    'price_desc',
    'name_asc',
    'name_desc',
    'newest',
    'oldest'
  ]).optional().default('newest'),
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(10)
}).refine((data) => {
  if (data.minPrice !== undefined && data.maxPrice !== undefined) {
    return data.minPrice <= data.maxPrice;
  }
  return true;
}, {
  message: 'Minimum price must be less than or equal to maximum price',
  path: ['minPrice']
});
```

---

### ProductResponseDTO

**Purpose**: Data structure for product API responses

```typescript
interface ProductResponseDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;    // '$XX.XX'
  category: ProductCategory;
  imageUrl: string;
  stock: number;
  stockStatus: StockStatus;  // 'IN_STOCK' | 'OUT_OF_STOCK'
  createdAt: string;         // ISO 8601 format
  updatedAt: string;         // ISO 8601 format
}
```

**Transformation**:
```typescript
function toProductResponseDTO(product: Product): ProductResponseDTO {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    priceFormatted: `$${product.price.toFixed(2)}`,
    category: product.category as ProductCategory,
    imageUrl: product.imageUrl,
    stock: product.stock,
    stockStatus: product.stock > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK',
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString()
  };
}
```

---

### PaginatedProductsResponseDTO

**Purpose**: Data structure for paginated product list responses

```typescript
interface PaginatedProductsResponseDTO {
  products: ProductResponseDTO[];
  pagination: {
    page: number;           // Current page (1-indexed)
    limit: number;          // Items per page
    total: number;          // Total number of products
    totalPages: number;     // Total number of pages
    hasNext: boolean;       // Whether there's a next page
    hasPrev: boolean;       // Whether there's a previous page
  };
}
```

---

## Entity Lifecycle

### Product Creation Flow
1. Admin submits product form with all required fields
2. Image is uploaded to local filesystem
3. Image URL is generated
4. Product data is validated against CreateProductDTO schema
5. Product is created in database with default stock value
6. Product is returned with generated ID and timestamps

### Product Update Flow
1. Admin submits updated product data
2. If new image uploaded, old image is replaced
3. Product data is validated against UpdateProductDTO schema
4. Product is updated in database
5. `updatedAt` timestamp is automatically updated
6. Updated product is returned

### Product Deletion Flow
1. Admin confirms product deletion
2. Product image is deleted from filesystem
3. Related cart items are deleted (cascade)
4. Product is deleted from database
5. Success confirmation is returned

---

## Business Invariants

**Product Invariants**:
1. Product name must be unique across all products
2. Product price must always be positive
3. Product stock must never be negative
4. Product must always have a valid category
5. Product must always have an image URL
6. Product description cannot be empty

**Image Invariants**:
1. Image file must exist at the specified path
2. Image must be in allowed format (JPEG, PNG, WebP)
3. Image file size must not exceed 5MB
4. Each product must have exactly one image

**Stock Invariants**:
1. Stock quantity must be an integer
2. Stock cannot be negative
3. Stock is decremented when order is placed
4. Stock is not reserved when item is added to cart (simple implementation)

---

## TypeScript Type Definitions

```typescript
// Enums
export enum ProductCategory {
  ELECTRONICS = 'Electronics',
  CLOTHING = 'Clothing',
  BOOKS = 'Books',
  HOME = 'Home',
  SPORTS = 'Sports'
}

export type StockStatus = 'IN_STOCK' | 'OUT_OF_STOCK';

export type ProductSortOption = 
  | 'price_asc' 
  | 'price_desc' 
  | 'name_asc' 
  | 'name_desc' 
  | 'newest' 
  | 'oldest';

// Entities
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

// DTOs
export interface CreateProductDTO {
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
}

export interface UpdateProductDTO {
  name?: string;
  description?: string;
  price?: number;
  category?: ProductCategory;
  imageUrl?: string;
  stock?: number;
}

export interface ProductFilterDTO {
  search?: string;
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: ProductSortOption;
  page?: number;
  limit?: number;
}

export interface ProductResponseDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
  stockStatus: StockStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedProductsResponseDTO {
  products: ProductResponseDTO[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-21  
**Status**: Complete

