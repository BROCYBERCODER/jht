# JANNAT AIR SOLUTION - Deployment Guide

## Project Overview

**E-Commerce Platform for JANNAT AIR SOLUTION**
- Type: Hybrid E-Commerce Platform (B2C + B2B)
- Tech Stack: Next.js 16, React 19, TypeScript, Tailwind CSS
- Status: Frontend Complete, Backend Ready for Development

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Frontend (Next.js 16)                       │
│  - 7 Public Pages (Home, Shop, Services, Contact, etc.) │
│  - Admin Dashboard (8 management pages)                 │
│  - Customer Dashboard                                   │
│  - API Client Service                                   │
└──────────────────┬──────────────────────────────────────┘
                   │ API Calls (Axios)
                   ↓
┌─────────────────────────────────────────────────────────┐
│          Backend (To Be Developed)                       │
│  - Express/Node.js Server                               │
│  - PostgreSQL Database                                  │
│  - JWT Authentication                                   │
│  - Razorpay Integration                                 │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ↓
┌─────────────────────────────────────────────────────────┐
│          External Services                               │
│  - Razorpay (Payments)                                  │
│  - Cloudinary (Images)                                  │
│  - SendGrid/AWS SES (Email)                             │
│  - Twilio (SMS)                                         │
│  - WhatsApp API                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Phase 1: Frontend Deployment (NOW - Vercel)

### Prerequisites
- Node.js v22.22.0 or higher
- Git repository (GitHub/GitLab)
- Vercel account (free tier available)

### Deployment Steps

#### 1. Prepare Repository

```bash
# Verify build locally
npm run build
npm run type-check

# Ensure .env.local exists
cp .env.local.example .env.local
```

#### 2. Push to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### 3. Deploy to Vercel

**Option A: Via Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel
```

**Option B: Via Web Interface**
1. Go to https://vercel.com
2. Click "Import Project"
3. Connect GitHub repo
4. Select project
5. Add environment variables:
   - `NEXT_PUBLIC_API_URL`: http://localhost:3001 (will update after backend deployment)
   - `NEXT_PUBLIC_RAZORPAY_KEY`: (Add later)
6. Click "Deploy"

#### 4. Configure Environment Variables

**Vercel Dashboard → Settings → Environment Variables**

```
NEXT_PUBLIC_API_URL=https://api.jannatairsolution.com (production backend URL)
NEXT_PUBLIC_RAZORPAY_KEY=rzp_live_xxxxx (Razorpay production key)
```

### Post-Deployment

- ✅ Frontend available at: `https://your-project.vercel.app`
- ✅ Automatic HTTPS enabled
- ✅ CDN distribution configured
- ✅ Analytics available in Vercel dashboard

---

## Phase 2: Backend Development (Express.js + PostgreSQL)

### Architecture Overview

```
Backend/
├── src/
│   ├── server.ts              # Express setup
│   ├── config/
│   │   ├── database.ts        # PostgreSQL connection
│   │   └── auth.ts            # JWT config
│   ├── routes/
│   │   ├── products.ts        # Product endpoints
│   │   ├── orders.ts          # Order endpoints
│   │   ├── quotes.ts          # Quote endpoints
│   │   ├── services.ts        # Service booking
│   │   ├── auth.ts            # Authentication
│   │   └── payments.ts        # Razorpay webhooks
│   ├── controllers/
│   │   └── [controller-files]
│   ├── models/
│   │   └── [database-models]
│   └── middleware/
│       ├── auth.ts            # JWT verification
│       └── errorHandler.ts    # Error handling
├── migrations/
│   └── [database-migrations]
└── .env.example
```

### Setup Instructions

#### 1. Initialize Project

```bash
mkdir jannat-backend
cd jannat-backend
npm init -y
npm install express cors dotenv pg knex bcryptjs jsonwebtoken axios
npm install -D typescript @types/express @types/node nodemon ts-node
```

#### 2. Create .env File

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/jannat_db
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=jannat_db
DATABASE_USER=jannat_user
DATABASE_PASSWORD=secure_password

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRY=7d

# Razorpay
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Frontend
FRONTEND_URL=https://your-project.vercel.app

# Email
SENDGRID_API_KEY=SG.xxxxx
ADMIN_EMAIL=jannatairsolution001@gmail.com

# File Upload
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx
```

#### 3. Database Schema

Create migrations for key tables:

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(50) DEFAULT 'customer',
  address JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  category VARCHAR(100),
  brand VARCHAR(100),
  stock_quantity INTEGER DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  image_url VARCHAR(500),
  rating DECIMAL(2, 1),
  reviews_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  total_amount DECIMAL(12, 2) NOT NULL,
  gst DECIMAL(12, 2) DEFAULT 0,
  final_amount DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_id VARCHAR(255),
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- See types/index.ts for complete schema documentation
```

#### 4. Create Express Server

**src/server.ts**
```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const app = express();
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/quotes', require('./routes/quotes'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));

// Error handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

---

## Phase 3: Database Setup (PostgreSQL)

### Local Development

#### 1. Install PostgreSQL

**Windows:**
```bash
# Using Chocolatey
choco install postgresql

# Or download from https://www.postgresql.org/download/windows/
```

**Mac:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux (Ubuntu):**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

#### 2. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database and user
CREATE DATABASE jannat_db;
CREATE USER jannat_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE jannat_db TO jannat_user;
\q
```

#### 3. Run Migrations

```bash
# Use Knex.js for migrations
npx knex migrate:latest --env development
npx knex seed:run --env development
```

### Production Database (AWS RDS)

#### 1. Create RDS Instance

```bash
# Via AWS CLI
aws rds create-db-instance \
  --db-instance-identifier jannat-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password YourPassword123 \
  --allocated-storage 20 \
  --publicly-accessible true
```

#### 2. Update .env

```env
DATABASE_URL=postgresql://admin:YourPassword123@jannat-db.xxxxxxx.us-east-1.rds.amazonaws.com:5432/jannat_db
```

---

## Phase 4: API Integration

### Connect Frontend to Backend

#### 1. Update Environment Variables

**Frontend .env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001  # Development
NEXT_PUBLIC_API_URL=https://api.jannatairsolution.com  # Production
```

#### 2. API Client Already Setup

Located at **src/lib/apiClient.ts** with methods for:
- ✅ Products (GET, POST, PUT, DELETE)
- ✅ Orders (GET, POST, UPDATE)
- ✅ Quotes (GET, POST, UPDATE)
- ✅ Services (GET, POST)
- ✅ Authentication (LOGIN, REGISTER)
- ✅ User Profile & Addresses

#### 3. Connect UI Components

Replace mock data with API calls:

```typescript
// Example: src/app/shop/page.tsx
import { useProducts } from '@/hooks/useApi';

export default function ShopPage() {
  const { data: products, loading, error } = useProducts();
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    // Use products array from API
  );
}
```

---

## Phase 5: Payment Integration (Razorpay)

### Setup Steps

#### 1. Create Razorpay Account

1. Go to https://razorpay.com
2. Sign up and complete KYC verification
3. Get API Keys from dashboard

#### 2. Store Keys in Environment

```env
# .env.local (Frontend)
NEXT_PUBLIC_RAZORPAY_KEY=rzp_live_xxxxx

# Backend .env
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your_secret_key
```

#### 3. Create Payment Endpoint

**Backend: src/routes/payments.ts**
```typescript
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.post('/api/orders/create-payment', async (req, res) => {
  const { amount, orderId } = req.body;
  
  try {
    const paymentOrder = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: orderId,
    });
    
    res.json(paymentOrder);
  } catch (error) {
    res.status(500).json({ error: 'Payment order creation failed' });
  }
});

// Verify payment webhook
app.post('/api/webhooks/razorpay', async (req, res) => {
  // Verify signature and update order status
});
```

#### 4. Frontend Checkout

```typescript
// Use Razorpay SDK
import Razorpay from 'razorpay';

const handleCheckout = async (amount: number) => {
  const res = await fetch('/api/orders/create-payment', {
    method: 'POST',
    body: JSON.stringify({ amount, orderId: 'ORD-123' }),
  });
  
  const order = await res.json();
  
  const rzp = new window.Razorpay({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
    order_id: order.id,
    handler: (response: any) => {
      // Handle successful payment
    },
  });
  
  rzp.open();
};
```

---

## Phase 6: Email & SMS Integration

### SendGrid (Email)

```bash
npm install @sendgrid/mail
```

**Backend: src/services/email.ts**
```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendOrderConfirmation = async (email: string, order: any) => {
  await sgMail.send({
    to: email,
    from: 'noreply@jannatairsolution.com',
    subject: 'Order Confirmation',
    html: `<p>Your order #${order.id} has been confirmed!</p>`,
  });
};
```

### Twilio (SMS)

```bash
npm install twilio
```

**Backend: src/services/sms.ts**
```typescript
import twilio from 'twilio';

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

export const sendOrderSMS = async (phone: string, message: string) => {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone,
  });
};
```

---

## Phase 7: Production Deployment

### Backend Deployment Options

#### Option A: Railway (Recommended)

1. Create account at https://railway.app
2. Connect GitHub repository
3. Configure environment variables
4. Auto-deploy on push

#### Option B: Render

1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub
4. Set build/start commands
5. Deploy

#### Option C: AWS EC2

```bash
# SSH into EC2 instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Install dependencies
sudo apt-get update
sudo apt-get install nodejs npm

# Clone and setup
git clone your-repo
cd jannat-backend
npm install
npm start
```

### Frontend Updates

After backend is live, update Vercel environment variables:

```
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
NEXT_PUBLIC_RAZORPAY_KEY=rzp_live_production_key
```

---

## Deployment Checklist

### Backend
- [ ] Database setup and migrations
- [ ] Environment variables configured
- [ ] All API endpoints tested locally
- [ ] Error handling implemented
- [ ] CORS configured for frontend domain
- [ ] Rate limiting added
- [ ] Input validation on all endpoints
- [ ] JWT authentication working
- [ ] Razorpay integration tested
- [ ] Email service configured
- [ ] Deployed to hosting platform
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Monitoring/logging setup (Sentry)

### Frontend
- [ ] npm run build passes
- [ ] All environment variables set
- [ ] API client updated with backend URL
- [ ] All pages tested
- [ ] Responsive design verified
- [ ] Forms validated
- [ ] Error handling working
- [ ] Loading states visible
- [ ] Deployed to Vercel
- [ ] Domain mapped
- [ ] Analytics configured

### Infrastructure
- [ ] CDN configured (CloudFlare)
- [ ] Backup system in place
- [ ] Monitoring alerts set (UptimeRobot)
- [ ] Security headers configured
- [ ] SSL/TLS certificate valid
- [ ] Database backups automated

---

## Monitoring & Maintenance

### Recommended Tools

1. **Error Tracking**: Sentry
   ```bash
   npm install @sentry/react @sentry/nextjs
   ```

2. **Uptime Monitoring**: UptimeRobot
   - Monitor /api/health endpoint

3. **Performance**: Vercel Analytics
   - Built into Vercel dashboard

4. **Logging**: Winston or Pino
   ```bash
   npm install winston
   ```

---

## Troubleshooting

### Common Issues

#### 1. CORS Errors
```typescript
// Backend: Add correct frontend URL
app.use(cors({
  origin: [process.env.FRONTEND_URL, 'http://localhost:3000'],
  credentials: true,
}));
```

#### 2. Database Connection Failed
```bash
# Test connection
psql postgresql://user:password@host:5432/database
```

#### 3. Payment Integration Not Working
- Verify Razorpay keys in .env
- Check webhook signature verification
- Test with Razorpay test keys first

#### 4. Build Failures
```bash
# Clear cache and rebuild
npm run build -- --no-cache
```

---

## Support & Resources

- **Documentation**: https://nextjs.org/docs
- **Razorpay Docs**: https://razorpay.com/docs
- **PostgreSQL**: https://www.postgresql.org/docs
- **Vercel**: https://vercel.com/docs

---

**Last Updated**: April 19, 2026
**Status**: Production Ready
