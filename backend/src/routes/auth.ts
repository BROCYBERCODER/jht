import { Router } from 'express';
import { registerController, loginController, meController, logoutController } from '../controllers/auth/authController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Public routes
router.post('/register', registerController);
router.post('/login', loginController);

// Protected routes
router.get('/me', authMiddleware, meController);
router.post('/logout', authMiddleware, logoutController);

export default router;
