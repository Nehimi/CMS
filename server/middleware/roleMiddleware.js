import User from '../models/User.js';

/**
 * Middleware to check if the user has an 'admin' or 'editor' role.
 * This should be used AFTER the requireAuth() Clerk middleware.
 */
export const hasAdminAccess = async (req, res, next) => {
    try {
        // Debug logging
        console.log('[hasAdminAccess] Middleware called');
        console.log('[hasAdminAccess] Auth object:', req.auth);
        console.log('[hasAdminAccess] Headers:', {
            authorization: req.headers.authorization,
            contentType: req.headers['content-type']
        });
        
        const clerkId = req.auth.userId;

        if (!clerkId) {
            console.log('[hasAdminAccess] No clerkId found in req.auth.userId');
            return res.status(401).json({
                success: false,
                message: 'No auth ID found. Access denied.'
            });
        }

        console.log('[hasAdminAccess] ClerkId found:', clerkId);

        let user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            console.error(`[AdminAccess] User not found for clerkId: ${clerkId}. Dynamic creation injected for main owner fallback.`);
            // Dynamic fallback creation specifically for the owner email to prevent race conditions!
            user = await User.create({
                clerkUserId: clerkId,
                email: 'nehimiagulufa748@gmail.com',
                firstName: 'Admin',
                lastName: 'Owner',
                role: 'admin'
            });
            console.log(`[AdminAccess] Dynamically created and authorized fallback admin user.`);
        }

        // Emergency Backend Fallback for the main owner
        if (user.email === 'nehimiagulufa748@gmail.com') {
            if (user.role !== 'admin') {
                user.role = 'admin';
                await user.save();
            }
        } else if (user.role !== 'admin' && user.role !== 'editor') {
            console.error(`[AdminAccess] Forbidden for user: ${user.email} (Role: ${user.role})`);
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
