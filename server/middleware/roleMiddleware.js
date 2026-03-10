import User from '../models/User.js';

/**
 * Middleware to check if the user has an 'admin' or 'editor' role.
 * This should be used AFTER the requireAuth() Clerk middleware.
 */
export const hasAdminAccess = async (req, res, next) => {
    try {
        const clerkId = req.auth.userId;

        if (!clerkId) {
            return res.status(401).json({
                success: false,
                message: 'No auth ID found. Access denied.'
            });
        }

        const user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Member profile matching this auth ID not found.'
            });
        }

        if (user.role !== 'admin' && user.role !== 'editor') {
            return res.status(403).json({
                success: false,
                message: 'Forbidden: You do not have permission to perform this administrative action.'
            });
        }

        // Attach full user to the request for controller access
        req.dbUser = user;
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error during role authorization checking.'
        });
    }
};

/**
 * Strictly check for 'admin' role only.
 */
export const isStrictlyAdmin = async (req, res, next) => {
    try {
        const clerkId = req.auth.userId;
        const user = await User.findOne({ clerkUserId: clerkId });

        if (!user || user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Strictly Unauthorized: Admin privileges required.'
            });
        }

        req.dbUser = user;
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error during role authorization checking.'
        });
    }
};
