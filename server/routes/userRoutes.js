import express from 'express';
import { protect } from '../middleware/roleMiddleware.js';
import { getMe, getUsers, updateUserRole, deleteUser } from '../controllers/userController.js';

const router = express.Router();

// User management routes
router.post('/me', protect, getMe);
router.get('/', getUsers);//requireAuth() is temporary banned for testing
router.patch('/:id', protect, updateUserRole);
router.delete('/:id', protect, deleteUser);

export default router;
