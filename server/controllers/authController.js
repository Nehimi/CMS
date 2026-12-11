import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';
import { getAdminEmails } from '../middleware/roleMiddleware.js';

const publicUser = (user) => ({
    _id: user._id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    profileImageUrl: user.profileImageUrl,
});

// Emails in ADMIN_EMAILS are always admins
const applyOwnerPromotion = async (user) => {
    if (getAdminEmails().includes(user.email) && user.role !== 'admin') {
        user.role = 'admin';
        await user.save();
    }
    return user;
};

// @desc    Create an account
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required.'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters long.'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existing = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

        if (existing?.passwordHash) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists.'
            });
        }

        let user;
        if (existing) {
            // Account exists without a password (created before local auth) - claim it
            existing.passwordHash = password;
            existing.firstName = firstName || existing.firstName;
            existing.lastName = lastName || existing.lastName;
            user = await existing.save();
        } else {
            user = await User.create({
                email: normalizedEmail,
                passwordHash: password,
                firstName: firstName || '',
                lastName: lastName || '',
            });
        }

        await applyOwnerPromotion(user);

        res.status(201).json({
            success: true,
            token: signToken(user),
            user: publicUser(user),
        });
    } catch (error) {
        console.error('register Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Sign in with email and password
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required.'
            });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+passwordHash');

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: 'This account has been deactivated.'
            });
        }

        await applyOwnerPromotion(user);

        res.status(200).json({
            success: true,
            token: signToken(user),
            user: publicUser(user),
        });
    } catch (error) {
        console.error('login Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get the signed-in user
// @route   GET /api/auth/me
// @access  Private
export const getCurrentUser = async (req, res) => {
    try {
        const user = await applyOwnerPromotion(req.dbUser);

        res.status(200).json({
            success: true,
            user: publicUser(user),
        });
    } catch (error) {
        console.error('getCurrentUser Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};
