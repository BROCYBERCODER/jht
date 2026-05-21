import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { errorHandler, asyncHandler } from './middleware/errorHandler.js';
import { formatResponse } from './utils/errors.js';

// Import routes
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
// import orderRoutes from './routes/orders.js';

const app: Express = express();

// ============= MIDDLEWARE =============
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ============= HEALTH CHECK =============
app.get('/health', asyncHandler(async (req: Request, res: Response) => {
  const response = formatResponse(200, 'Server is running');
  res.status(200).json(response);
}));

app.get('/api/health', asyncHandler(async (req: Request, res: Response) => {
  const response = formatResponse(200, 'API is healthy');
  res.status(200).json(response);
}));

// ============= API ROUTES =============
// Auth routes
app.use('/api/auth', authRoutes);

// Product routes
app.use('/api/products', productRoutes);

// Order routes
// app.use('/api/orders', orderRoutes);

// TODO: Add more routes here as they are created

// ============= 404 HANDLER =============
app.use((req: Request, res: Response) => {
  const response = formatResponse(404, 'Route not found');
  res.status(404).json(response);
});

// ============= ERROR HANDLER =============
app.use(errorHandler);

// ============= SERVER START =============
const port = config.port;

const server = app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`Frontend URL: ${config.frontendUrl}`);
});

// ============= GRACEFUL SHUTDOWN =============
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

export default app;
