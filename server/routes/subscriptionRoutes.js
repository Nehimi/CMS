import express from 'express';
import { protect } from '../middleware/roleMiddleware.js';
import {
    getMySubscriptions,
    getSubscriptionFeed,
    getSubscriberCount,
    subscribe,
    unsubscribe
} from '../controllers/subscriptionController.js';

const router = express.Router();

// Specific paths first, so they are not read as a channel name.
router.get('/', protect, getMySubscriptions);
router.get('/feed', protect, getSubscriptionFeed);
router.get('/count/:channel', getSubscriberCount);
router.post('/', protect, subscribe);
router.delete('/:channel', protect, unsubscribe);

export default router;
