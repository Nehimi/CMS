import Testimony from '../models/Testimony.js';
import User from '../models/User.js';

// @desc    Get all approved testimonies
// @route   GET /api/testimonies
// @access  Public
export const getTestimonies = async (req, res) => {
    try {
        const testimonies = await Testimony.find({ status: 'approved' })
            .populate('author', 'firstName lastName profileImageUrl')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: testimonies.length,
            data: testimonies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single testimony
// @route   GET /api/testimonies/:id
// @access  Public
export const getTestimony = async (req, res) => {
    try {
        const testimony = await Testimony.findById(req.params.id).populate('author', 'firstName lastName profileImageUrl');

        if (!testimony) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        // Increment views
        testimony.views += 1;
        await testimony.save();

        res.status(200).json({
            success: true,
            data: testimony
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create new testimony
// @route   POST /api/testimonies
// @access  Private
export const createTestimony = async (req, res) => {
    try {
        // Clerk ID comes from req.auth.userId (clerkMiddleware)
        let clerkId = req.auth?.userId || req.auth?.claims?.sub;

        // --- TEST FALLBACK (Remove this after testing!) ---
        if (!clerkId && process.env.NODE_ENV !== 'production') {
            clerkId = 'test_user_123';
            console.warn('[Test Mode] Using fallback clerkId: test_user_123');
        }

        if (!clerkId) {
            console.error('[Auth Error] No Clerk ID found in request auth:', req.auth);
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: No valid Clerk user ID found'
            });
        }

        // Find our MongoDB user
        let user = await User.findOne({ clerkUserId: clerkId });

        // If user not found, create them (fallback if webhook missed)
        if (!user) {
            console.log(`[Sync] Creating user on-the-fly for clerkId: ${clerkId}`);
            user = await User.create({
                clerkUserId: clerkId,
                email: req.body.email || `user_${clerkId}@temp.com`, // We'll try to get email from body if possible
                firstName: req.body.firstName || '',
                lastName: req.body.lastName || '',
                profileImageUrl: req.body.profileImageUrl || ''
            });
        }

        const { title, content, isAnonymous, tags, image } = req.body;

        const testimony = await Testimony.create({
            title,
            content,
            isAnonymous,
            tags,
            image,
            author: user._id
        });

        res.status(201).json({
            success: true,
            data: testimony,
            message: 'Testimony submitted and pending review'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update testimony status (Admin/Editor only)
// @route   PATCH /api/testimonies/:id/status
// @access  Private (Admin/Editor)
export const updateTestimonyStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const testimony = await Testimony.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!testimony) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        res.status(200).json({
            success: true,
            data: testimony
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
