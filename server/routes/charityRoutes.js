import express from 'express';
import { protect, hasAdminAccess } from '../middleware/roleMiddleware.js';
import {
    createCharityRegistration,
    getCharityRegistrations,
    updateCharityRegistrationStatus,
    deleteCharityRegistration
} from '../controllers/charityController.js';

const router = express.Router();

// Public route
router.post('/', createCharityRegistration);

// Admin routes
router.get('/admin/all', protect, hasAdminAccess, getCharityRegistrations);
router.patch('/:id/status', protect, hasAdminAccess, updateCharityRegistrationStatus);
router.delete('/:id', protect, hasAdminAccess, deleteCharityRegistration);

export default router;
