import express from 'express';
import { protect, optionalAuth, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getTestimonies,
    getTestimony,
    createTestimony,
    updateTestimonyStatus,
    getAllAdminTestimonies,
    deleteTestimony
} from '../controllers/testimonyController.js';
import { getTestimonyComments, createTestimonyComment } from '../controllers/commentController.js';

const router = express.Router();

// Temporarily open admin endpoint for testing
router.get('/admin/all', getAllAdminTestimonies);

// Admin routes (Put BEFORE /:id to avoid matching issues)
router.get('/admin/all', protect, hasAdminAccess, getAllAdminTestimonies);

// Public routes
router.get('/', getTestimonies);
router.get('/:id/comments', optionalAuth, getTestimonyComments);
router.post('/:id/comments', optionalAuth, createTestimonyComment);
router.get('/:id', getTestimony);

// Protected routes (Temporarily public for testing)
router.post('/', optionalAuth, createTestimony);
router.patch('/:id/status', updateTestimonyStatus);
router.delete('/:id', deleteTestimony);

export default router;
