import User from '../models/User.js';
import { verifyToken } from '../utils/jwt.js';

// Optional allowlist: emails listed in ADMIN_EMAILS are always granted the admin role.
// Unset by default, so admin access comes from the role stored on each user document.
export const getAdminEmails = () =>
    (process.env.ADMIN_EMAILS || '')
        .split(',')
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean);

const readToken = (req) => {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return null;
    return header.slice(7).trim() || null;
};

const loadUserFromToken = async (token) => {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.sub);
    if (!user || !user.isActive) return null;
    return user;
};

/**
 * Requires a valid token. Attaches the MongoDB user to req.dbUser.
 */
export const protect = async (req, res, next) => {
    try {
        const token = readToken(req);

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized. Please sign in.'
            });
        }

        const user = await loadUserFromToken(token);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Session is no longer valid. Please sign in again.'
            });
        }

        req.dbUser = user;
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Invalid or expired session. Please sign in again.'
        });
    }
};

/**
 * Attaches req.dbUser when a valid token is present, but never blocks the request.
 */
export const optionalAuth = async (req, res, next) => {
    try {
        const token = readToken(req);
        if (token) {
            const user = await loadUserFromToken(token);
            if (user) req.dbUser = user;
        }
    } catch (error) {
        // Ignore invalid tokens on public routes
    }
    next();
};

/**
 * Allows 'admin' and 'editor' roles. Must run after protect()/optionalAuth().
 */
export const hasAdminAccess = async (req, res, next) => {
    try {
        let user = req.dbUser;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized. Please sign in.'
            });
        }

        if (getAdminEmails().includes(user.email)) {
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
 * Strictly check for the 'admin' role only.
 */
export const isStrictlyAdmin = async (req, res, next) => {
    try {
        const user = req.dbUser;

        if (!user || user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Strictly Unauthorized: Admin privileges required.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error during role authorization checking.'
        });
    }
};
