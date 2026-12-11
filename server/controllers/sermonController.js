import mongoose from 'mongoose';
import Sermon from '../models/Sermon.js';

const EDITABLE_FIELDS = [
    'title',
    'preacher',
    'category',
    'description',
    'date',
    'duration',
    'image',
    'videoUrl',
    'notes',
    'isPublished',
];

const pickFields = (body) =>
    EDITABLE_FIELDS.reduce((acc, field) => {
        if (body[field] !== undefined) acc[field] = body[field];
        return acc;
    }, {});

// @desc    Get published sermons
// @route   GET /api/sermons
// @access  Public
export const getSermons = async (req, res) => {
    try {
        const query = { isPublished: true };
        if (req.query.category) query.category = req.query.category;

        const sermons = await Sermon.find(query).sort({ date: -1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: sermons.length,
            data: sermons
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get a single sermon (increments views)
// @route   GET /api/sermons/:id
// @access  Public
export const getSermon = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findOneAndUpdate(
            { _id: req.params.id, isPublished: true },
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        res.status(200).json({
            success: true,
            data: sermon
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all sermons including unpublished (Admin/Editor)
// @route   GET /api/sermons/admin/all
// @access  Private (Admin/Editor)
export const getAdminSermons = async (req, res) => {
    try {
        const sermons = await Sermon.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: sermons.length,
            data: sermons
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create a sermon (Admin/Editor)
// @route   POST /api/sermons
// @access  Private (Admin/Editor)
export const createSermon = async (req, res) => {
    try {
        const sermon = await Sermon.create(pickFields(req.body));

        res.status(201).json({
            success: true,
            data: sermon
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a sermon (Admin/Editor)
// @route   PATCH /api/sermons/:id
// @access  Private (Admin/Editor)
export const updateSermon = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findByIdAndUpdate(req.params.id, pickFields(req.body), {
            new: true,
            runValidators: true,
        });

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        res.status(200).json({
            success: true,
            data: sermon
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a sermon (Admin/Editor)
// @route   DELETE /api/sermons/:id
// @access  Private (Admin/Editor)
export const deleteSermon = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findByIdAndDelete(req.params.id);

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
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
