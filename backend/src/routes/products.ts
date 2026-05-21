import { Router } from 'express';
import {
  createProductController,
  getProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
} from '../controllers/products/productController.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getProductsController);
router.get('/:id', getProductByIdController);

// Protected routes (admin only)
router.post('/', authMiddleware, requireRole('ADMIN'), createProductController);
router.put('/:id', authMiddleware, requireRole('ADMIN'), updateProductController);
router.delete('/:id', authMiddleware, requireRole('ADMIN'), deleteProductController);

export default router;
