# Backend Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Setup Database

```bash
# Create PostgreSQL database
createdb jannat_air_db

# Or use your preferred PostgreSQL client
```

### Step 2: Configure Environment

```bash
cd backend
cp .env.example .env.local
```

Update `.env.local`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/jannat_air_db"
JWT_SECRET="your-random-secret-key-here"
```

### Step 3: Install & Setup

```bash
npm install
npm run prisma:push
npm run prisma:generate
```

### Step 4: Start Server

```bash
npm run dev
```

Server runs on `http://localhost:5000`

---

## 🧪 Test the API

### Register a User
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

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Copy the returned `token`.

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create a Product (Admin)

First, register an admin user or update user role in database:

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Window AC 1.5 Ton",
    "sku": "WAC-1.5-001",
    "categoryId": "category-id-here",
    "slug": "window-ac-1-5-ton",
    "basePrice": 25000,
    "description": "Energy efficient window AC"
  }'
```

### List Products
```bash
curl http://localhost:5000/api/products
```

### Get Product Details
```bash
curl http://localhost:5000/api/products/product-id-here
```

---

## 📚 Next Steps

1. **Create Categories**: Setup product categories (AC Units, Filters, Services, etc.)
2. **Create Brands**: Add manufacturer brands
3. **Build Frontend Integration**: Connect Next.js frontend to these APIs
4. **Setup Payment**: Configure Razorpay integration
5. **Implement Quotes**: Build quote request system
6. **Add Services**: Implement service booking

---

## 🔧 Useful Commands

```bash
# Development
npm run dev           # Start dev server with auto-reload

# Database
npm run prisma:push  # Apply schema changes to database
npm run prisma:migrate  # Create and run migrations
npm run prisma:studio   # Open visual database manager
npm run prisma:generate # Generate Prisma client

# Production
npm run build        # Build TypeScript
npm start           # Run production server

# Linting & Testing
npm run lint        # Run ESLint
npm test           # Run tests
```

---

## 📖 API Documentation

See [backend/README.md](../backend/README.md) for full API documentation.

---

## 🐛 Debugging

### View Server Logs
```bash
npm run dev
```

### Check Database
```bash
npm run prisma:studio
```

Opens visual database browser at `http://localhost:5555`

### Test Endpoints
Use Postman, Insomnia, or cURL to test endpoints.

---

## 🆘 Common Issues

### Port 5000 Already in Use
```bash
npm run dev -- --port 5001
```

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env.local
- Try: `psql -U postgres -d jannat_air_db`

### JWT Secret Not Set
- Update JWT_SECRET in .env.local
- Restart server

---

## 📞 Need Help?

Check [backend/README.md](../backend/README.md) for comprehensive documentation.

---

**Happy Coding! 🎉**
