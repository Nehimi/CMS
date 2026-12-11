import express from 'express';
import { protect, hasAdminAccess } from '../middleware/roleMiddleware.js';
import { getDashboardStats } from '../controllers/adminController.js';

const router = express.Router();

// Temporarily open stats endpoint for testing
router.get('/stats', getDashboardStats);

router.get('/stats', protect, hasAdminAccess, getDashboardStats);

export default router;
