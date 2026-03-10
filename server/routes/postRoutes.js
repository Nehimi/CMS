import express from 'express';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getPosts,
    getPost,
    createPost
} from '../controllers/postController.js';

const router = express.Router();

// Public routes
router.get('/', getPosts);
router.get('/:slug', getPost);

// Protected routes (Admin/Editor functionality)
router.post('/', requireAuth(), hasAdminAccess, createPost);

export default router;
