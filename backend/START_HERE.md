# 🚀 START HERE - Backend Development Guide

**Welcome to JANNAT AIR SOLUTION Backend!**

This guide will get you up and running in **5 minutes**.

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Navigate to Backend
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup Database
```bash
# Copy environment file
cp .env.example .env.local

# Update DATABASE_URL if using remote PostgreSQL
# Otherwise create local PostgreSQL database:
createdb jannat_air_db
```

### Step 4: Initialize Database
```bash
npm run prisma:push
```

### Step 5: Start Server
```bash
npm run dev
```

✅ **Server is running on** `http://localhost:5000`

---

## 🧪 Test the API (2 Minutes)

### Open Terminal and Run:

**1. Register a User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

**Copy the `token` from response**

**2. Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**3. Get Current User (requires token)**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the token from step 1.

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/               # Configuration & database setup
│   ├── controllers/          # HTTP request handlers
│   ├── middleware/           # Express middleware
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── utils/               # Utilities & helpers
│   └── index.ts             # Server entry point
│
├── prisma/
│   └── schema.prisma        # Database schema
│
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
└── .env.example             # Environment template
```

---

## 🔑 Key Concepts

### Services (Business Logic)
Located in `src/services/`, these contain the core logic:
- `authService.ts` - User registration, login
- `productService.ts` - Product CRUD
- `categoryService.ts` - Category management
- `cartService.ts` - Shopping cart
- `orderService.ts` - Order management
- `quoteService.ts` - Quote requests
- `serviceService.ts` - Service bookings
- `inventoryService.ts` - Stock management

### Controllers (Request Handlers)
Located in `src/controllers/`, these handle HTTP requests and call services.

### Routes (API Endpoints)
Located in `src/routes/`, these define HTTP routes and connect to controllers.

### Middleware (Helpers)
Located in `src/middleware/`, these handle authentication, error handling, etc.

---

## 🛣️ API Endpoints

### Authentication ✅ Ready
```
POST   /api/auth/register       # Register new user
POST   /api/auth/login          # Login user
GET    /api/auth/me             # Get current user (protected)
POST   /api/auth/logout         # Logout (protected)
```

### Products ✅ Ready
```
GET    /api/products            # List products
GET    /api/products/:id        # Get product details
POST   /api/products            # Create product (admin)
PUT    /api/products/:id        # Update product (admin)
DELETE /api/products/:id        # Delete product (admin)
```

### Other Endpoints (coming in Phase 2)
- Categories, Brands, Variants
- Shopping Cart
- Orders & Payments
- Quotes
- Services

---

## 🔐 Authentication

All protected endpoints require JWT token in header:

```bash
Authorization: Bearer YOUR_TOKEN_HERE
```

**Getting a token:**
1. Register or login to get a token
2. Include it in all subsequent requests
3. Token expires in 7 days (configurable)

---

## 🗄️ Database

### Schema Location
`backend/prisma/schema.prisma`

### View Data
```bash
npm run prisma:studio
```
Opens visual database manager at `http://localhost:5555`

### Make Schema Changes
1. Edit `schema.prisma`
2. Run migration: `npm run prisma:migrate`
3. Generate client: `npm run prisma:generate`

---

## 📝 Common Tasks

### Add New Endpoint

**1. Create service** (`src/services/myFeature.ts`)
```typescript
export const myFunction = async (input: any) => {
  // Business logic here
  return result;
};
```

**2. Create controller** (`src/controllers/myController.ts`)
```typescript
export const myController = asyncHandler(async (req, res) => {
  const result = await myFunction(req.body);
  res.status(200).json(formatResponse(200, 'Success', result));
});
```

**3. Add route** (`src/routes/myRoute.ts`)
```typescript
router.post('/', authMiddleware, myController);
```

**4. Register route** (in `src/index.ts`)
```typescript
app.use('/api/myroute', myRouteHandler);
```

### Run Migrations
```bash
npm run prisma:migrate
```

### Check Logs
Logs appear in development console. For production, see `NODE_ENV` in `.env`

---

## 🆘 Troubleshooting

### Port 5000 Already in Use
```bash
npm run dev -- --port 5001
```

### Database Connection Error
1. Ensure PostgreSQL is running
2. Check `DATABASE_URL` in `.env.local`
3. Try: `psql -U postgres -d jannat_air_db`

### Token Errors
- Ensure `JWT_SECRET` is set in `.env.local`
- Token may have expired (7 days)
- Try logging in again

### Prisma Errors
```bash
npm run prisma:generate
npm run prisma:push
```

---

## 📚 Documentation

- **[DEVELOPMENT_ROADMAP.md](../DEVELOPMENT_ROADMAP.md)** - Full project plan
- **[PHASE1_BUILD_SUMMARY.md](../PHASE1_BUILD_SUMMARY.md)** - What's been built
- **[BACKEND_QUICK_START.md](../BACKEND_QUICK_START.md)** - Setup guide
- **[PROJECT_INDEX.md](../PROJECT_INDEX.md)** - Navigation guide
- **[backend/README.md](./README.md)** - Full API reference

---

## 💡 Tips & Best Practices

1. **Always use services** - Put logic in services, not controllers
2. **Type everything** - Use TypeScript interfaces for inputs
3. **Handle errors** - Use custom error classes
4. **Validate input** - Check required fields
5. **Use middleware** - Auth, error handling, logging
6. **Comment code** - Especially complex logic
7. **Test endpoints** - Use curl or Postman

---

## 🎯 What's Next?

After this quick start:

1. **Explore the code** - Check out `src/services/` to understand structure
2. **Read full docs** - See [backend/README.md](./README.md)
3. **Build Phase 2 features** - Add more endpoints
4. **Connect frontend** - Integrate with Next.js app
5. **Add tests** - Write unit and integration tests

---

## 🔧 Useful Commands

```bash
# Development
npm run dev              # Start dev server (auto-reload)
npm run build           # Build TypeScript
npm start               # Run production

# Database
npm run prisma:push    # Apply schema to database
npm run prisma:migrate # Create migration
npm run prisma:studio  # Open visual database manager
npm run prisma:generate # Generate Prisma client

# Code Quality
npm run lint           # Run ESLint
npm test              # Run tests

# Environment
npm run dev -- --port 3001  # Use different port
```

---

## 📞 Need Help?

- **Email**: jannatairsolution001@gmail.com
- **Phone**: +91 8696777888
- **Docs**: See files in root directory

---

## ✅ Checklist

Before you start developing:

- [ ] Cloned repository
- [ ] Ran `npm install`
- [ ] Created `.env.local` file
- [ ] Created PostgreSQL database
- [ ] Ran `npm run prisma:push`
- [ ] Started server with `npm run dev`
- [ ] Tested an endpoint
- [ ] Read this guide completely

---

## 🎉 You're Ready!

You now have:
- ✅ Running backend server
- ✅ Database with schema
- ✅ Authentication working
- ✅ Sample endpoints

**Next**: Pick a task from [DEVELOPMENT_ROADMAP.md](../DEVELOPMENT_ROADMAP.md) and start building!

---

**Happy Coding! 🚀**

*Last Updated: April 20, 2026*
