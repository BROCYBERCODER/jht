# JANNAT AIR SOLUTION - Backend API

Backend API for the Hybrid B2B/B2C HVAC E-Commerce Platform.

## Setup Instructions

### 1. Prerequisites
- Node.js v22.22.0 or higher
- npm v11.7.0 or higher
- PostgreSQL database
- Git

### 2. Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate
```

### 3. Database Setup

```bash
# Copy environment file
cp .env.example .env.local

# Update .env.local with your database URL and other configurations
# DATABASE_URL="postgresql://user:password@localhost:5432/jannat_air_db"

# Run migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio to view/manage database
npm run prisma:studio
```

### 4. Environment Configuration

Edit `.env.local` and update:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/jannat_air_db

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secure_secret_key_here

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Email/SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Other configurations...
```

### 5. Running the Server

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm run build
npm start
```

The server will start on `http://localhost:5000` by default.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `POST /api/auth/logout` - Logout (requires auth)

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Health Check
- `GET /health` - Check server health
- `GET /api/health` - Check API health

## Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   ├── controllers/      # Request handlers
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── quotes/
│   │   └── services/
│   ├── middleware/       # Express middleware
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   └── index.ts         # Server entry point
├── prisma/
│   └── schema.prisma    # Database schema
├── package.json
├── tsconfig.json
└── .env.example
```

## Development

### Generating Prisma Client

After modifying `schema.prisma`:
```bash
npm run prisma:generate
```

### Running Migrations

After schema changes:
```bash
npm run prisma:migrate
```

### Linting

```bash
npm run lint
```

### Testing

```bash
npm test
npm run test:watch
```

## Database Schema

The application includes comprehensive tables for:
- **Users** (Customer, Admin, Technician roles)
- **Products** (with variants, specs, and images)
- **Orders** (checkout, payments, invoices)
- **Quotes** (custom requirements, approval workflow)
- **Services** (booking, technician assignment, tracking)
- **Inventory** (stock management)
- **Support** (tickets and replies)
- **Notifications** (order, quote, service updates)

See [DEVELOPMENT_ROADMAP.md](../DEVELOPMENT_ROADMAP.md) for schema details.

## Error Handling

The API uses standardized error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message here",
  "errors": []
}
```

HTTP Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

**How to authenticate requests:**

1. Login or register to get a token
2. Include token in Authorization header:
   ```
   Authorization: Bearer <your_token_here>
   ```

## Deployment

### Prepare for Production

1. Set `NODE_ENV=production` in `.env`
2. Build the project: `npm run build`
3. Run production server: `npm start`

### Deploy to Railway, Render, or AWS

1. Connect your Git repository
2. Set environment variables
3. Deploy

## Troubleshooting

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env.local
- Ensure database exists

### Port Already in Use
```bash
npm run dev -- --port 3001
```

### Prisma Errors
```bash
npm run prisma:generate
npm run prisma:push
```

## Resources

- [Express.js Docs](https://expressjs.com/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [JWT Info](https://jwt.io/)

## Contact & Support

For questions or issues, contact: jannatairsolution001@gmail.com

---

**Last Updated**: April 20, 2026
