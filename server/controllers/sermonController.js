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

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Get published sermons
// @route   GET /api/sermons
// @access  Public
export const getSermons = async (req, res) => {
    try {
        const query = { isPublished: true };
        if (req.query.category) query.category = req.query.category;
        // Channel pages list every video of one preacher (case-insensitive match).
        if (req.query.preacher) {
            query.preacher = new RegExp(`^${escapeRegExp(String(req.query.preacher).trim())}$`, 'i');
        }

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

// @desc    List every channel (distinct preacher) with their video counts
// @route   GET /api/sermons/channels
// @access  Public
export const getChannels = async (req, res) => {
    try {
        const channels = await Sermon.aggregate([
            { $match: { isPublished: true, preacher: { $nin: [null, ''] } } },
            { $sort: { date: -1, createdAt: -1 } },
            {
                $group: {
                    _id: '$preacher',
                    videos: { $sum: 1 },
                    views: { $sum: { $ifNull: ['$views', 0] } },
                    latestImage: { $first: '$image' },
                    latestVideoUrl: { $first: '$videoUrl' }
                }
            },
            { $sort: { videos: -1, _id: 1 } }
        ]);

        res.status(200).json({
            success: true,
            count: channels.length,
            data: channels.map((channel) => ({
                name: channel._id,
                videos: channel.videos,
                views: channel.views,
                image: channel.latestImage || '',
                videoUrl: channel.latestVideoUrl || ''
            }))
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
            { returnDocument: 'after' }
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

// @desc    Resolve the YouTube channel for a sermon's video
// @route   GET /api/sermons/:id/channel
// @access  Public
export const getSermonChannel = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findOne({ _id: req.params.id, isPublished: true });

        if (!sermon || !sermon.videoUrl) {
            return res.status(404).json({
                success: false,
                message: 'Channel not available'
            });
        }

        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(sermon.videoUrl)}&format=json`;
        const response = await fetch(oembedUrl);

        if (!response.ok) {
            return res.status(404).json({
                success: false,
                message: 'Channel not available'
            });
        }

        const data = await response.json();

        res.status(200).json({
            success: true,
            data: {
                channelUrl: data.author_url || '',
                channelName: data.author_name || ''
            }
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
            returnDocument: 'after',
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
