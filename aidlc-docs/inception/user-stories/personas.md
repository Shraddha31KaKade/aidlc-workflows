# User Personas

## Overview
This document defines the user personas for the E-Commerce website. These personas represent the primary user types who will interact with the system.

---

## Persona 1: Customer (Sarah)

### Role
Regular user who browses products, manages shopping cart, and places orders

### Primary Goals
- Discover and purchase products easily
- Manage shopping cart efficiently
- Track order history and status
- Have a smooth, intuitive shopping experience

### Key Characteristics
- Needs to register and login to make purchases
- Browses products using search and filters
- Manages cart with quantity adjustments
- Completes checkout with shipping information
- Views order history and status

### System Interactions
- Authentication (register, login, logout)
- Product browsing (search, filter, sort, view details)
- Cart management (add, update quantity, remove items)
- Checkout process (shipping address, order placement)
- Order tracking (view order history and status)

---

## Persona 2: Admin (Michael)

### Role
Administrative user who manages product catalog and oversees orders

### Primary Goals
- Maintain accurate product inventory
- Manage product information and images
- Monitor and update order statuses
- Ensure smooth store operations

### Key Characteristics
- Has elevated permissions for product management
- Creates, edits, and deletes products
- Uploads product images to cloud storage
- Views all customer orders
- Updates order statuses (Pending → Delivered)

### System Interactions
- Authentication (login with admin role)
- Product management (create, read, update, delete products)
- Image management (upload product images)
- Order management (view all orders, update order status)
- Inventory oversight (monitor stock levels)

---

## Persona Mapping to Features

| Feature Area | Customer (Sarah) | Admin (Michael) |
|---|---|---|
| Authentication | ✓ Register, Login, Logout | ✓ Login (Admin role) |
| Product Browsing | ✓ Search, Filter, Sort, View | ✓ View all products |
| Product Management | ✗ No access | ✓ CRUD operations |
| Shopping Cart | ✓ Full cart management | ✗ Not applicable |
| Checkout | ✓ Place orders | ✗ Not applicable |
| Order Viewing | ✓ Own orders only | ✓ All orders |
| Order Management | ✗ View only | ✓ Update status |

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
