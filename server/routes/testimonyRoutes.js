import express from 'express';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getTestimonies,
    getTestimony,
    createTestimony,
    updateTestimonyStatus
} from '../controllers/testimonyController.js';

const router = express.Router();

// Public routes
router.get('/', getTestimonies);
router.get('/:id', getTestimony);

// Protected routes (Authentication required)
router.post('/', requireAuth(), createTestimony);
router.patch('/:id/status', requireAuth(), hasAdminAccess, updateTestimonyStatus);

export default router;
