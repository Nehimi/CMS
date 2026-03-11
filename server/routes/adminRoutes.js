import express from 'express';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';
import { getDashboardStats } from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats', requireAuth(), hasAdminAccess, getDashboardStats);

export default router;
