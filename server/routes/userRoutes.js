import express from 'express';
import { requireAuth } from '@clerk/express';
import { getMe, getUsers, updateUserRole, deleteUser } from '../controllers/userController.js';

const router = express.Router();

// User management routes
router.post('/me', requireAuth(), getMe);
router.get('/', getUsers);//requireAuth() is temporary banned for testing
router.patch('/:id', requireAuth(), updateUserRole);
router.delete('/:id', requireAuth(), deleteUser);

export default router;
