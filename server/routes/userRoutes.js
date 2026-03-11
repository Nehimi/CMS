import express from 'express';
import { requireAuth } from '@clerk/express';
import { getMe } from '../controllers/userController.js';

const router = express.Router();

router.post('/me', requireAuth(), getMe);

export default router;
