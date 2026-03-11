import express from 'express';
import { 
    createContact, 
    getContacts, 
    updateContactStatus, 
    addContactResponse, 
    addContactNote, 
    deleteContact 
} from '../controllers/contactController.js';
import { requireAuth } from '@clerk/express';
import { hasAdminAccess } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public route to send contact message
router.post('/', createContact);

// Admin routes - temporarily open for testing
router.get('/', getContacts);
router.patch('/:id/status', requireAuth(), hasAdminAccess, updateContactStatus);
router.post('/:id/response', requireAuth(), hasAdminAccess, addContactResponse);
router.post('/:id/notes', requireAuth(), hasAdminAccess, addContactNote);
router.delete('/:id', requireAuth(), hasAdminAccess, deleteContact);

export default router;
