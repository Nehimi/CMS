import express from 'express';
import { protect, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getEvents,
    getAdminEvents,
    createEvent,
    updateEvent,
    deleteEvent
} from '../controllers/eventController.js';

const router = express.Router();

// Admin routes (must be before /:id)
router.get('/admin/all', protect, hasAdminAccess, getAdminEvents);
router.post('/', protect, hasAdminAccess, createEvent);

// Public routes
router.get('/', getEvents);

router.patch('/:id', protect, hasAdminAccess, updateEvent);
router.delete('/:id', protect, hasAdminAccess, deleteEvent);

export default router;
