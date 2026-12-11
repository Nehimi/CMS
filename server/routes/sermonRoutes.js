import express from 'express';
import { protect, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getSermons,
    getSermon,
    getSermonChannel,
    getAdminSermons,
    createSermon,
    updateSermon,
    deleteSermon
} from '../controllers/sermonController.js';

const router = express.Router();

// Admin routes (must be before /:id)
router.get('/admin/all', protect, hasAdminAccess, getAdminSermons);
router.post('/', protect, hasAdminAccess, createSermon);

// Public routes
router.get('/', getSermons);
router.get('/:id/channel', getSermonChannel);
router.get('/:id', getSermon);

router.patch('/:id', protect, hasAdminAccess, updateSermon);
router.delete('/:id', protect, hasAdminAccess, deleteSermon);

export default router;
