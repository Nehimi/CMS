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

// Temporarily open admin endpoint for testing
router.get('/admin/all', getAllAdminTestimonies);

// Admin routes (Put BEFORE /:id to avoid matching issues)
router.get('/admin/all', requireAuth(), hasAdminAccess, getAllAdminTestimonies);

// Public routes
router.get('/', getTestimonies);
router.get('/:id', getTestimony);

// Protected routes (Temporarily public for testing)
router.post('/', createTestimony);
router.patch('/:id/status', updateTestimonyStatus);
router.delete('/:id', deleteTestimony);

export default router;
