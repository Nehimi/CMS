import Transaction from '../models/Transaction.js';
import User from '../models/User.js';

// @desc    Record a new transaction (Tithe/Offering/Donation)
// @route   POST /api/transactions
// @access  Public (Guest) or Private (Member)
export const recordTransaction = async (req, res) => {
    try {
        const {
            amount,
            currency,
            purpose,
            email,
            firstName,
            lastName,
            paymentMethod,
            transactionId
        } = req.body;

        let userId = null;

        // If clerk auth is present, link to the user
        if (req.auth?.userId) {
            const user = await User.findOne({ clerkUserId: req.auth.userId });
            if (user) {
                userId = user._id;
            }
        }

        const transaction = await Transaction.create({
            user: userId,
            email,
            firstName,
            lastName,
            amount,
            currency: currency || 'USD',
            purpose: purpose || 'offering',
            paymentMethod: paymentMethod || 'card',
            transactionId,
            status: 'completed' // In real payment flow, this would come from a gateway webhook
        });

        res.status(201).json({
            success: true,
            data: transaction,
            message: 'Giving recorded successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get user's own giving history
// @route   GET /api/transactions/my-history
// @access  Private
export const getMyTransactions = async (req, res) => {
    try {
        const clerkId = req.auth.userId;
        const user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Member profile not found'
            });
        }

        const transactions = await Transaction.find({ user: user._id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all transactions (Admin analytical dashboard)
// @route   GET /api/transactions
// @access  Private (Admin only logic would go here)
export const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate('user', 'firstName lastName email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
