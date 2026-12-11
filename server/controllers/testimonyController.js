import Testimony from '../models/Testimony.js';
import User from '../models/User.js';

// @desc    Get all approved testimonies
// @route   GET /api/testimonies
// @access  Public
export const getTestimonies = async (req, res) => {
    try {
        const testimonies = await Testimony.find({ status: 'approved' })
            .populate({
                path: 'author',
                model: 'User',
                select: 'firstName lastName profileImageUrl',
                match: { isActive: true }
            })
            .sort({ createdAt: -1 });

        // Filter out testimonies where author population failed
        const validTestimonies = testimonies.filter(testimony => testimony.author);

        res.status(200).json({
            success: true,
            count: validTestimonies.length,
            data: validTestimonies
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
        // Signed-in members are attributed automatically; otherwise a guest user is created
        let user = req.dbUser;

        if (!user) {
            const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

            user = await User.create({
                email: req.body.email || `${guestId}@test.com`,
                firstName: req.body.firstName || 'Guest',
                lastName: req.body.lastName || 'User',
                profileImageUrl: req.body.profileImageUrl || '',
                role: 'member'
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
            { returnDocument: 'after', runValidators: true }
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
            .populate({
                path: 'author',
                model: 'User',
                select: 'firstName lastName profileImageUrl',
                match: { isActive: true }
            })
            .sort({ createdAt: -1 });

        // Filter out testimonies where author population failed
        const validTestimonies = testimonies.filter(testimony => testimony.author);

        res.status(200).json({
            success: true,
            count: validTestimonies.length,
            data: validTestimonies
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
