import express from 'express';
import { protect, optionalAuth, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    getPosts,
    getPost,
    getAdminPosts,
    createPost
} from '../controllers/postController.js';
import { getComments, createComment } from '../controllers/commentController.js';

const router = express.Router();

// Protected routes (Admin/Editor functionality) - must be before /:slug
router.get('/admin/all', protect, hasAdminAccess, getAdminPosts);
router.post('/', protect, hasAdminAccess, createPost);

// Public routes
router.get('/', getPosts);

// Comments (must be before /:slug)
router.get('/:slug/comments', getComments);
router.post('/:slug/comments', optionalAuth, createComment);

router.get('/:slug', getPost);

export default router;
