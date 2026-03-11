import express from 'express';
import { createContact, getContacts } from '../controllers/contactController.js';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public route to send contact message
router.post('/', createContact);

// Admin route to see messages
router.get('/', requireAuth(), hasAdminAccess, getContacts);

export default router;
