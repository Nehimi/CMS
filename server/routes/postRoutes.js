import express from 'express';
import { protect, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getPosts,
    getPost,
    getAdminPosts,
    createPost
} from '../controllers/postController.js';

const router = express.Router();

// Protected routes (Admin/Editor functionality) - must be before /:slug
router.get('/admin/all', protect, hasAdminAccess, getAdminPosts);
router.post('/', protect, hasAdminAccess, createPost);

// Public routes
router.get('/', getPosts);
router.get('/:slug', getPost);

export default router;
