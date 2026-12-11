import mongoose from 'mongoose';
import Event from '../models/Event.js';

const EDITABLE_FIELDS = [
    'title',
    'category',
    'description',
    'date',
    'dateLabel',
    'time',
    'location',
    'price',
    'isPublished',
];

const pickFields = (body) =>
    EDITABLE_FIELDS.reduce((acc, field) => {
        if (body[field] !== undefined) acc[field] = body[field];
        return acc;
    }, {});

// @desc    Get published events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
    try {
        const query = { isPublished: true };
        if (req.query.category) query.category = req.query.category;

        const events = await Event.find(query).sort({ date: 1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all events including unpublished (Admin/Editor)
// @route   GET /api/events/admin/all
// @access  Private (Admin/Editor)
export const getAdminEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create an event (Admin/Editor)
// @route   POST /api/events
// @access  Private (Admin/Editor)
export const createEvent = async (req, res) => {
    try {
        const event = await Event.create(pickFields(req.body));

        res.status(201).json({
            success: true,
            data: event
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update an event (Admin/Editor)
// @route   PATCH /api/events/:id
// @access  Private (Admin/Editor)
export const updateEvent = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        const event = await Event.findByIdAndUpdate(req.params.id, pickFields(req.body), {
            returnDocument: 'after',
            runValidators: true,
        });

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        res.status(200).json({
            success: true,
            data: event
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete an event (Admin/Editor)
// @route   DELETE /api/events/:id
// @access  Private (Admin/Editor)
export const deleteEvent = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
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
