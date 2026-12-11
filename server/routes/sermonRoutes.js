import express from 'express';
import { protect, optionalAuth, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getSermons,
    getSermon,
    getSermonChannel,
    getChannels,
    getAdminSermons,
    createSermon,
    updateSermon,
    deleteSermon
} from '../controllers/sermonController.js';
import { getSermonComments, createSermonComment } from '../controllers/commentController.js';

const router = express.Router();

// Admin routes (must be before /:id)
router.get('/admin/all', protect, hasAdminAccess, getAdminSermons);
router.post('/', protect, hasAdminAccess, createSermon);

// Public routes
router.get('/', getSermons);
router.get('/channels', getChannels);
router.get('/:id/channel', getSermonChannel);
router.get('/:id/comments', optionalAuth, getSermonComments);
router.post('/:id/comments', optionalAuth, createSermonComment);
router.get('/:id', getSermon);

router.patch('/:id', protect, hasAdminAccess, updateSermon);
router.delete('/:id', protect, hasAdminAccess, deleteSermon);

export default router;
