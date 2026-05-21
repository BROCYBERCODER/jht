# JANNAT AIR SOLUTION - Development Roadmap

**Project**: Hybrid B2B/B2C HVAC E-Commerce Platform
**Status**: Foundation Phase Initiated
**Last Updated**: April 20, 2026

---

## 📋 Development Phases Overview

### Phase 1: Backend Foundation (Week 1-2)
- [ ] PostgreSQL Database Schema Design & Setup
- [ ] Database migration system (Prisma)
- [ ] Backend API scaffolding (Express/Node.js)
- [ ] Authentication system (JWT, bcrypt)
- [ ] Environment configuration
- [ ] Error handling & validation middleware

**Estimated Time**: 2 weeks  
**Priority**: CRITICAL  
**Dependencies**: None

---

### Phase 2: Core E-Commerce (Week 3-4)
- [ ] Products API endpoints
- [ ] Categories & Brands management
- [ ] Product variants & specifications
- [ ] Shopping cart system (API + Frontend)
- [ ] Payment gateway integration (Razorpay)
- [ ] Order management system
- [ ] Invoice generation

**Estimated Time**: 2 weeks  
**Priority**: HIGH  
**Dependencies**: Phase 1

---

### Phase 3: Quote & Service Systems (Week 5-6)
- [ ] Quote request API endpoints
- [ ] Quote workflow (create, respond, approve, convert to order)
- [ ] Service categories & booking system
- [ ] Service booking calendar
- [ ] Technician assignment system
- [ ] Service tracking & updates

**Estimated Time**: 2 weeks  
**Priority**: HIGH  
**Dependencies**: Phase 1

---

### Phase 4: Admin Dashboard (Week 7-9)
- [ ] Dashboard analytics & KPIs
- [ ] Product management UI
- [ ] Inventory management
- [ ] Order management & tracking
- [ ] Quote handling & conversion
- [ ] Customer management
- [ ] Service job assignment
- [ ] Reports & analytics
- [ ] Settings & configuration

**Estimated Time**: 3 weeks  
**Priority**: HIGH  
**Dependencies**: Phase 2, Phase 3

---

### Phase 5: Customer Experience (Week 10-11)
- [ ] Customer authentication UI
- [ ] Customer dashboard
- [ ] Order tracking & history
- [ ] Invoice download
- [ ] Service request history
- [ ] Wishlist functionality
- [ ] Support ticket system
- [ ] Profile management

**Estimated Time**: 2 weeks  
**Priority**: HIGH  
**Dependencies**: Phase 2, Phase 3

---

### Phase 6: Testing & Deployment (Week 12)
- [ ] Unit tests (backend & frontend)
- [ ] Integration tests
- [ ] E2E tests
- [ ] Performance optimization
- [ ] Security audit
- [ ] Production deployment setup
- [ ] CI/CD pipeline

**Estimated Time**: 1 week  
**Priority**: MEDIUM  
**Dependencies**: All phases

---

## 🏗️ Technical Architecture

### Backend Stack
- **Runtime**: Node.js v22.22.0
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: JWT + bcrypt
- **Payment**: Razorpay
- **Email**: Nodemailer
- **File Storage**: Cloudinary (recommended)

### Frontend Stack
- **Framework**: Next.js 16
- **React**: 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context / Zustand
- **API Client**: Axios
- **Forms**: React Hook Form
- **Validation**: Zod

### Database Schema
- **Users** (Customer, Admin, Technician)
- **Products** (with variants and specs)
- **Orders & Order Items**
- **Quotes & Quote Items**
- **Service Bookings & Updates**
- **Inventory & Stock**
- **Payments & Invoices**
- **Categories, Brands**
- **Support Tickets & Notifications**

---

## 📦 Deliverables by Phase

### Phase 1: Backend Foundation
```
backend/
├── src/
│   ├── config/          # Database, env, constants
│   ├── middleware/      # Auth, validation, error handling
│   ├── routes/          # API endpoints
│   ├── controllers/     # Business logic
│   ├── models/          # Database models (Prisma)
│   ├── services/        # Business services
│   ├── utils/           # Helpers, validators
│   └── index.ts         # Server entry point
├── prisma/
│   └── schema.prisma    # Database schema
├── .env.example
├── package.json
└── tsconfig.json
```

### Phase 2: E-Commerce APIs
- **POST /api/auth/register** - Customer registration
- **POST /api/auth/login** - Login
- **GET /api/products** - List products with filters
- **GET /api/products/:id** - Product details
- **GET /api/categories** - Categories
- **POST /api/cart/add** - Add to cart
- **GET /api/cart** - View cart
- **POST /api/orders** - Create order
- **POST /api/payments/create** - Razorpay payment
- **POST /api/payments/verify** - Payment verification

### Phase 3: Quote & Service APIs
- **POST /api/quotes** - Create quote request
- **GET /api/quotes/:id** - Quote details
- **POST /api/quotes/:id/approve** - Approve quote
- **POST /api/quotes/:id/convert-order** - Convert to order
- **POST /api/services/book** - Book service
- **GET /api/services/:id** - Service details
- **POST /api/services/:id/assign** - Assign technician
- **PATCH /api/services/:id/update** - Update service status

### Phase 4: Admin Features
- Dashboard with sales analytics
- Product CRUD operations
- Inventory management
- Order processing workflow
- Quote review & conversion
- Customer management
- Service job assignment
- Reports & insights

### Phase 5: Customer Features
- My Orders & tracking
- My Quotes & requests
- Service history
- Invoice downloads
- Wishlist
- Support tickets

---

## 🚀 Implementation Order

1. **Database Schema** - Define all tables and relationships
2. **User Authentication** - JWT-based auth system
3. **Product Management** - Core product catalog
4. **Orders & Payments** - E-commerce core
5. **Quotes System** - Custom requirements handling
6. **Services System** - Installation/maintenance booking
7. **Admin Dashboard** - Operations interface
8. **Customer Dashboard** - User account features
9. **Frontend Pages** - Complete all public & account pages
10. **Testing & Optimization** - QA and performance

---

## 📊 Success Metrics

- [ ] All CRUD operations working for products, orders, quotes, services
- [ ] Authentication & role-based access functional
- [ ] Payment processing integrated
- [ ] Admin can manage all operations
- [ ] Customers can track orders & services
- [ ] Performance: Page load < 3 seconds
- [ ] 95%+ test coverage for critical paths
- [ ] Zero critical security vulnerabilities

---

## ⚠️ Dependencies & Prerequisites

- PostgreSQL server running locally or remote
- Razorpay account (payment testing)
- Cloudinary account (image storage)
- Node.js v22.22.0 installed
- All npm dependencies installed: `npm install --legacy-peer-deps`

---

## 📝 Notes

- Frontend is partially built (home, shop, services pages exist)
- Backend structure needs to be created from scratch
- Database schema must be finalized before API development
- Environment variables in `.env.local` are ready but need backend values
- Deployment ready for Vercel (frontend) & Railway/Render (backend)

---

## Next Action

**START WITH**: Phase 1 - Backend Foundation
1. Create backend folder structure
2. Setup Express.js server
3. Define Prisma database schema
4. Implement authentication
5. Create initial API routes

