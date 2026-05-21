# JANNAT AIR SOLUTION - Quick Start Reference

## 🚀 Start Development in 30 Seconds

### Frontend (Port 3000)
```bash
cd jnt
npm run dev
# Open http://localhost:3000
```

### Backend (Port 3001)
```bash
cd jannat-backend
npm run dev
# Server running at http://localhost:3001
```

---

## 📋 First Time Setup

### Windows Setup (Automated)
```bash
cd jannat-backend
setup.bat
npm run dev
```

### Mac/Linux Setup (Automated)
```bash
cd jannat-backend
bash setup.sh
npm run dev
```

### Manual Setup (If Scripts Fail)
```bash
# 1. Create database
createdb jannat_db

# 2. Create user
psql -c "CREATE USER jannat_user WITH PASSWORD 'secure_password_123';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE jannat_db TO jannat_user;"

# 3. Run migrations
psql -U jannat_user -d jannat_db -f migrations/001_init_schema.sql

# 4. Update .env
cp .env.example .env
# Edit .env with your settings

# 5. Start server
npm run dev
```

---

## 🧪 Test Endpoints

### Health Check
```bash
curl http://localhost:3001/api/health
```

### Register User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

### Get Current User (Replace TOKEN)
```bash
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer TOKEN_FROM_LOGIN"
```

---

## 📚 Available Documentation

| Document | Purpose |
|----------|---------|
| `DEPLOYMENT.md` | Deploy to production |
| `FEATURES.md` | Feature list & roadmap |
| `ROADMAP.md` | 9-week development plan |
| `SYSTEM_STATUS.md` | Current project status |
| `README.md` (backend) | Backend setup guide |
| `IMPLEMENTATION_GUIDE.md` | Week-by-week tasks |
| `SETUP_WINDOWS.md` | Windows troubleshooting |

---

## 🔧 Common Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
npm run lint         # Check code style
npm run type-check   # Check TypeScript
```

### Backend
```bash
npm run dev          # Start with hot reload
npm run build        # Compile TypeScript
npm start            # Run compiled server
npm run typecheck    # Check types
npm run lint         # Check code style
```

---

## 📊 Project Structure

```
Frontend (jnt/)
├── src/app/              (15 pages)
├── src/components/       (Layout & sections)
├── src/hooks/            (Custom hooks)
├── src/lib/              (API client)
├── src/types/            (Type definitions)
└── src/globals.css       (Styles)

Backend (jannat-backend/)
├── src/server.ts         (Express app)
├── src/config/           (Database & Auth)
├── src/middleware/       (Authentication & errors)
├── src/routes/           (API endpoints)
└── migrations/           (Database schema)
```

---

## 🔐 Authentication Flow

1. **Register** → POST `/api/auth/register`
   - Returns: `accessToken` + `refreshToken`

2. **Login** → POST `/api/auth/login`
   - Returns: `accessToken` + `refreshToken`

3. **Use Token** → Add to request header:
   ```
   Authorization: Bearer YOUR_TOKEN
   ```

4. **Refresh** → POST `/api/auth/refresh`
   - When token expires

---

## 📱 API Endpoints

### Public Endpoints
```
GET  /api/health              Health check
GET  /api/version             API version
POST /api/auth/register       User registration
POST /api/auth/login          User login
```

### Protected Endpoints
```
GET  /api/auth/me             Current user (requires token)
POST /api/auth/logout         Logout
POST /api/auth/refresh        Refresh token
```

### Coming Soon
```
GET  /api/products            Product listing
POST /api/orders              Create order
GET  /api/quotes              Quote requests
POST /api/services            Book service
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check database is running
psql -U postgres -c "SELECT 1"

# Check .env has correct credentials
cat .env

# Verify port 3001 is free
netstat -ano | findstr :3001
```

### Database connection failed
```bash
# Reconnect to PostgreSQL
psql -U postgres

# List databases
\l

# Connect to jannat_db
\c jannat_db

# List tables
\dt
```

### Authentication not working
```bash
# Check JWT_SECRET in .env is set
grep JWT_SECRET .env

# Verify token in Authorization header
# Format: Bearer YOUR_TOKEN_HERE
```

---

## 💡 Pro Tips

1. **Use REST Client Extension** in VS Code for testing APIs
2. **Check Backend Logs** for detailed error messages
3. **Use DBeaver** for visual database management
4. **Save JWT Token** from login for testing protected routes
5. **Update .env** JWT_SECRET before production

---

## 📞 Support

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Database: localhost:5432 (jannat_db)
- API Documentation: See IMPLEMENTATION_GUIDE.md

---

## ✅ Development Checklist

- [ ] Backend running (`npm run dev` shows ✅)
- [ ] Frontend running (can access http://localhost:3000)
- [ ] Database connected (no connection errors)
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can access protected routes with token
- [ ] Ready to implement Week 3 (products)

---

**Status**: Backend scaffolding complete ✅
**Next**: Week 3 - Implement products routes
**Time**: 5 minutes to setup, ready to develop!
