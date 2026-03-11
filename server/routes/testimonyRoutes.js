import express from 'express';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getTestimonies,
    getTestimony,
    createTestimony,
    updateTestimonyStatus,
    getAllAdminTestimonies,
    deleteTestimony
} from '../controllers/testimonyController.js';

const router = express.Router();

// Admin routes (Put BEFORE /:id to avoid matching issues)
router.get('/admin/all', requireAuth(), hasAdminAccess, getAllAdminTestimonies);

// Public routes
router.get('/', getTestimonies);
router.get('/:id', getTestimony);

// Protected routes (Temporarily public for testing)
router.post('/', createTestimony);
router.patch('/:id/status', requireAuth(), hasAdminAccess, updateTestimonyStatus);
router.delete('/:id', requireAuth(), hasAdminAccess, deleteTestimony);

export default router;
