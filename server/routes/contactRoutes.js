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

// Admin routes
router.get('/', requireAuth(), hasAdminAccess, getContacts);
router.patch('/:id/status', requireAuth(), hasAdminAccess, updateContactStatus);
router.post('/:id/response', requireAuth(), hasAdminAccess, addContactResponse);
router.post('/:id/notes', requireAuth(), hasAdminAccess, addContactNote);
router.delete('/:id', requireAuth(), hasAdminAccess, deleteContact);

export default router;
