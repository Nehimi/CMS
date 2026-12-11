import express from 'express';
import { protect, optionalAuth, isStrictlyAdmin } from '../middleware/roleMiddleware.js';
import {
    recordTransaction,
    getMyTransactions,
    getAllTransactions
} from '../controllers/transactionController.js';

const router = express.Router();

// Record a new donation (Public or Private depending on the user being logged in or not)
router.post('/', optionalAuth, recordTransaction);

// Get my personal history (Requires auth)
router.get('/my-history', protect, getMyTransactions);

// Get all history (Admin analytical dashboard)
router.get('/all', protect, isStrictlyAdmin, getAllTransactions);

export default router;
