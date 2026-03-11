import express from 'express';
import { 
    createContact, 
    getContacts, 
    deleteContact,
    markContactsAsSeen
} from '../controllers/contactController.js';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public route to send contact message
router.post('/', createContact);

// Admin routes - temporarily open for testing
router.get('/', getContacts);
router.post('/', createContact);
router.patch('/mark-seen', markContactsAsSeen);
router.delete('/:id', deleteContact);

export default router;
