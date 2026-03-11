import Testimony from '../models/Testimony.js';
import User from '../models/User.js';
import Contact from '../models/Contact.js';
import Transaction from '../models/Transaction.js';

export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalTestimonies = await Testimony.countDocuments();
        const pendingTestimonies = await Testimony.countDocuments({ status: 'pending' });
        const newContacts = await Contact.countDocuments({ status: 'new' });

        // Example: Sum of transactions if needed
        const transactions = await Transaction.find().sort({ createdAt: -1 }).limit(10);

        res.status(200).json({
            success: true,
            data: {
                stats: {
                    totalUsers,
                    totalTestimonies,
                    pendingTestimonies,
                    newContacts
                },
                recentTransactions: transactions
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
