import express from 'express';
import { requireAuth, clerkMiddleware } from '@clerk/express';
import { isStrictlyAdmin } from '../middleware/roleMiddleware.js';
import {
    recordTransaction,
    getMyTransactions,
    getAllTransactions
} from '../controllers/transactionController.js';

const router = express.Router();

// Record a new donation (Public or Private depending on the user being logged in or not)
router.post('/', clerkMiddleware(), recordTransaction);

// Get my personal history (Requires auth)
router.get('/my-history', requireAuth(), getMyTransactions);

// Get all history (Admin analytical dashboard)
router.get('/all', requireAuth(), isStrictlyAdmin, getAllTransactions);

export default router;
