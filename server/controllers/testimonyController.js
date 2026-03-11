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
        // Clerk ID (from Auth or Fallback for testing)
        let clerkId = req.auth?.userId || 'guest_clerk_id';

        // Find or Create user to link the testimony
        let user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            user = await User.create({
                clerkUserId: clerkId,
                email: req.body.email || `guest_${Date.now()}@test.com`,
                firstName: req.body.firstName || 'Guest',
                lastName: req.body.lastName || 'User',
                profileImageUrl: req.body.profileImageUrl || ''
            });
        }

        const { title, content, isAnonymous, category } = req.body;

        const testimony = await Testimony.create({
            title,
            content,
            isAnonymous: isAnonymous || false,
            category: category || 'መደበኛ',
            tags: [category || 'መደበኛ'],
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

// @desc    Get ALL testimonies (Admin only)
// @route   GET /api/testimonies/admin/all
// @access  Private (Admin)
export const getAllAdminTestimonies = async (req, res) => {
    try {
        const testimonies = await Testimony.find()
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

// @desc    Delete a testimony
// @route   DELETE /api/testimonies/:id
// @access  Private (Admin)
export const deleteTestimony = async (req, res) => {
    try {
        const testimony = await Testimony.findByIdAndDelete(req.params.id);

        if (!testimony) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
