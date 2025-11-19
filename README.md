# E-Commerce Platform 🛍️

> **Playable Factory - Software Developer Case Study**  
> A complete, production-ready e-commerce solution developed as a technical assessment for Playable Factory.

A modern, full-stack e-commerce platform built with **Next.js 15**, **React 19**, **Express.js**, and **MongoDB**. Features a comprehensive shopping experience for customers and a powerful admin dashboard for managing products, orders, customers, and analytics.

**Project Highlights:**
- ✅ Full-stack implementation (Frontend + Backend + Database)
- ✅ Complete e-commerce flow (Browse → Cart → Checkout → Order)
- ✅ Admin panel with analytics and management features
- ✅ Production-ready code with security best practices
- ✅ Comprehensive documentation and testing

## 🚀 Quick Start

```bash
# Install dependencies
npm run install:all

# Configure environment variables (see below)
# Backend: /backend/.env
# Frontend: /frontend/.env.local

# Seed database with sample data
cd backend && npm run seed

# Run both servers
npm run dev
```

**Access:**
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5001/api`

**Demo Accounts (Pre-seeded):**
- Admin: `admin@example.com` / `admin123`
- Customer: `customer@example.com` / `customer123`

> 💡 **Note:** These accounts are created automatically when you run the seed script.

---

## 📋 Features

### 🛒 Customer Features
- **Product Discovery**: Advanced filtering, search, sorting, pagination
- **Shopping**: Cart management, checkout, order tracking
- **Reviews**: Star ratings and customer feedback
- **Profile**: Order history, address management

### 👨‍💼 Admin Features
- **Dashboard**: Real-time analytics with interactive charts
- **Product Management**: CRUD operations, bulk actions, stock management
- **Category Management**: CRUD operations, status control
- **Order Management**: Status tracking and updates
- **Customer Management**: Customer insights, order history, statistics

---

## 🛠️ Technology Stack

**Frontend:**
- Next.js 15 (App Router) + React 19 + TypeScript
- Shadcn UI (Radix UI + Tailwind CSS)
- Zustand (State Management)
- Axios, Recharts, Lucide React

**Backend:**
- Express.js + TypeScript
- MongoDB with Mongoose
- JWT Authentication
- Helmet, Rate Limiting, bcryptjs

---

## 🔧 Installation

### Prerequisites
- Node.js v18.0.0+
- npm v9.0.0+
- MongoDB Atlas account or local MongoDB

### 1. Clone & Install

```bash
git clone <repository-url>
cd playable-factory-case
npm run install:all
```

### 2. Environment Configuration

> **💡 Tip:** Create `.env.example` files (without sensitive data) to share with you.

**Backend** - Create `/backend/.env`:

```env
NODE_ENV=development
PORT=5001

# MongoDB (⚠️ REQUIRED: Add your own MongoDB URI)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT (⚠️ REQUIRED: Generate a secure secret key)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
JWT_EXPIRE=7d

# Pagination
DEFAULT_PAGE_SIZE=20
MAX_PAGE_SIZE=100

# CORS
FRONTEND_URL=http://localhost:3000
```

> **⚠️ Security Note:**
> - Replace `username:password@cluster` with your actual MongoDB credentials
> - Generate a strong JWT secret (min 32 characters): `openssl rand -base64 32`
> - **NEVER** commit `.env` files to version control

**Frontend** - Create `/frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

**Creates:**
- 2 users (admin + customer)
- 5 product categories
- 10 sample products

### 4. Run Application

**Option 1 - Both servers (Recommended):**
```bash
npm run dev
```

**Option 2 - Separate terminals:**
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

---

## 📚 API Documentation

**Base URL:** `http://localhost:5001/api`

### Key Endpoints

#### Authentication
```http
POST /auth/register      # Register new user
POST /auth/login         # Login
GET  /auth/profile       # Get user profile (Protected)
```

#### Products
```http
GET  /products                    # List products (filtering, search, sort)
GET  /products/:id                # Get product details
POST /products                    # Create product (Admin)
PUT  /products/:id                # Update product (Admin)
DELETE /products/:id              # Delete product (Admin)
GET  /products/featured           # Featured products
```

**Query Parameters:**
- `page`, `limit`: Pagination
- `category`: Filter by category ID
- `search`: Search term
- `minPrice`, `maxPrice`: Price range
- `minRating`: Minimum rating
- `sort`: `newest`, `popular`, `price_asc`, `price_desc`, `rating_desc`

#### Categories
```http
GET  /categories              # List categories
GET  /categories/:id          # Get category details
POST /categories              # Create category (Admin)
PUT  /categories/:id          # Update category (Admin)
DELETE /categories/:id        # Delete category (Admin)
```

#### Cart
```http
GET    /cart                      # Get cart (Protected)
POST   /cart/add                  # Add to cart (Protected)
PUT    /cart/update               # Update quantity (Protected)
DELETE /cart/remove/:productId    # Remove item (Protected)
DELETE /cart/clear                # Clear cart (Protected)
```

#### Orders
```http
POST /orders                      # Create order (Protected)
GET  /orders                      # Get user orders (Protected)
GET  /orders/:id                  # Get order details (Protected)
GET  /orders/admin/all            # Get all orders (Admin)
PUT  /orders/:id/status           # Update order status (Admin)
```

**Order Statuses:** `pending`, `processing`, `shipped`, `delivered`, `cancelled`

#### Admin
```http
GET /admin/dashboard              # Dashboard stats (Admin)
GET /admin/customers              # Customer list (Admin)
GET /admin/customers/:id          # Customer details (Admin)
```

#### Reviews
```http
GET  /reviews/product/:productId  # Get product reviews
POST /reviews                     # Create review (Protected)
PUT  /reviews/:id                 # Update review (Protected)
DELETE /reviews/:id               # Delete review (Protected)
```

**Authentication:** Include JWT token in headers:
```http
Authorization: Bearer <your-token>
```

---

## 🏗️ Project Structure

```
playable-factory-case/
├── backend/
│   ├── src/
│   │   ├── config/          # Database, constants
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth, error handling
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── scripts/         # Seed script
│   │   ├── utils/           # Helper functions
│   │   └── server.ts        # Express app
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── app/                 # Next.js 15 App Router
│   │   ├── admin/          # Admin dashboard
│   │   │   ├── products/   # Product management
│   │   │   ├── categories/ # Category management
│   │   │   ├── orders/     # Order management
│   │   │   └── customers/  # Customer management
│   │   ├── products/       # Product pages
│   │   ├── cart/           # Shopping cart
│   │   ├── checkout/       # Checkout flow
│   │   ├── orders/         # Order history
│   │   ├── profile/        # User profile
│   │   └── ...
│   ├── components/
│   │   ├── layout/         # Header, layout
│   │   └── ui/             # Shadcn components
│   ├── lib/
│   │   ├── api.ts          # API client
│   │   ├── store.ts        # Zustand stores
│   │   └── utils.ts        # Utilities
│   ├── package.json
│   └── next.config.js
└── package.json             # Root package
```

---

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt for password security
- **Role-Based Access**: Admin/Customer permissions
- **Rate Limiting**: API endpoint protection
- **Helmet**: Security headers
- **CORS**: Cross-origin configuration
- **Input Validation**: Express Validator


---

## 🔗 Quick Reference

### Demo Accounts
| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Admin | `admin@example.com` | `admin123` | Full dashboard access |
| Customer | `customer@example.com` | `customer123` | Shopping only |

### Application URLs
| Service | URL | Description |
|---------|-----|-------------|
| Frontend | `http://localhost:3000` | Next.js application |
| Backend API | `http://localhost:5001/api` | Express REST API |
| Admin Dashboard | `http://localhost:3000/admin` | Admin panel (login as admin) |

### Essential Commands
```bash
# Initial Setup
npm run install:all              # Install all dependencies
cd backend && npm run seed       # Seed database with sample data

# Development
npm run dev                      # Run both frontend and backend
cd backend && npm run dev        # Run backend only
cd frontend && npm run dev       # Run frontend only

# Production Build
cd backend && npm run build      # Build backend
cd frontend && npm run build     # Build frontend
```

### Tech Stack Quick View
| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Next.js 15 + React 19 + TypeScript | React framework with App Router |
| UI | Shadcn UI + Tailwind | Component library and styling |
| Backend | Express.js + TypeScript | REST API server |
| Database | MongoDB + Mongoose | NoSQL database |
| Auth | JWT | Token-based authentication |
| State | Zustand | Client state management |

---

<div align="center">

*Playable Factory - Software Developer Case Study • November 2025*

</div>
