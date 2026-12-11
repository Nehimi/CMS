import mongoose from 'mongoose';
import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import Testimony from '../models/Testimony.js';
import Sermon from '../models/Sermon.js';

const displayName = (user) => {
    if (!user) return '';
    const full = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
    return full || user.email?.split('@')[0] || '';
};

// Shape a comment for the API, computing per-user like state.
const serialize = (comment, userId) => {
    const likedBy = comment.likedBy || [];
    const id = userId?.toString();
    return {
        _id: comment._id,
        user: comment.user,
        name: comment.name,
        text: comment.text,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
        likeCount: likedBy.length,
        likedByMe: id ? likedBy.some((u) => u.toString() === id) : false,
        canEdit: id ? !!comment.user && comment.user.toString() === id : false,
    };
};

// Load the post (by slug) and a single comment scoped to it.
const loadComment = async (slug, commentId) => {
    if (!mongoose.isValidObjectId(commentId)) return { error: 'notfound' };
    const post = await Post.findOne({ slug }).select('_id');
    if (!post) return { error: 'notfound' };
    const comment = await Comment.findOne({ _id: commentId, post: post._id });
    if (!comment) return { error: 'notfound' };
    return { comment };
};

// @desc    Get comments for a post
// @route   GET /api/posts/:slug/comments
// @access  Public
export const getComments = async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug }).select('_id');

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        const comments = await Comment.find({ post: post._id })
            .sort({ createdAt: -1 })
            .lean();

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments.map((comment) => serialize(comment, req.dbUser?._id))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add a comment to a post (signed in or guest)
// @route   POST /api/posts/:slug/comments
// @access  Public (optionalAuth attaches the user when a token is present)
export const createComment = async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug }).select('_id');

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        const text = (req.body.text || '').trim();

        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Comment text is required'
            });
        }

        const user = req.dbUser;
        const name = displayName(user) || (req.body.name || '').trim() || 'እንግዳ';

        const comment = await Comment.create({
            post: post._id,
            user: user?._id,
            name,
            text
        });

        res.status(201).json({
            success: true,
            data: serialize(comment, user?._id)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Toggle a like on a comment (per-user)
// @route   POST /api/posts/:slug/comments/:commentId/like
// @access   Private
export const toggleCommentLike = async (req, res) => {
    try {
        const { comment, error } = await loadComment(req.params.slug, req.params.commentId);

        if (error) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }

        const userId = req.dbUser._id;
        const index = comment.likedBy.findIndex((id) => id.toString() === userId.toString());

        if (index === -1) {
            comment.likedBy.push(userId);
        } else {
            comment.likedBy.splice(index, 1);
        }

        await comment.save();

        res.status(200).json({
            success: true,
            data: serialize(comment, userId)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Edit a comment (author only)
// @route   PATCH /api/posts/:slug/comments/:commentId
// @access   Private
export const updateComment = async (req, res) => {
    try {
        const { comment, error } = await loadComment(req.params.slug, req.params.commentId);

        if (error) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }

        if (!comment.user || comment.user.toString() !== req.dbUser._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only edit your own comment'
            });
        }

        const text = (req.body.text || '').trim();

        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Comment text is required'
            });
        }

        comment.text = text;
        await comment.save();

        res.status(200).json({
            success: true,
            data: serialize(comment, req.dbUser._id)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a comment (author only)
// @route   DELETE /api/posts/:slug/comments/:commentId
// @access   Private
export const deleteComment = async (req, res) => {
    try {
        const { comment, error } = await loadComment(req.params.slug, req.params.commentId);

        if (error) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }

        if (!comment.user || comment.user.toString() !== req.dbUser._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only delete your own comment'
            });
        }

        await comment.deleteOne();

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

// @desc    Get comments for a testimony
// @route   GET /api/testimonies/:id/comments
// @access  Public
export const getTestimonyComments = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        const testimony = await Testimony.findById(req.params.id).select('_id');

        if (!testimony) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        const comments = await Comment.find({ testimony: testimony._id })
            .sort({ createdAt: -1 })
            .lean();

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments.map((comment) => serialize(comment, req.dbUser?._id))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add a comment to a testimony (signed in or guest)
// @route   POST /api/testimonies/:id/comments
// @access  Public (optionalAuth attaches the user when a token is present)
export const createTestimonyComment = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        const testimony = await Testimony.findById(req.params.id).select('_id');

        if (!testimony) {
            return res.status(404).json({
                success: false,
                message: 'Testimony not found'
            });
        }

        const text = (req.body.text || '').trim();

        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Comment text is required'
            });
        }

        const user = req.dbUser;
        const name = displayName(user) || (req.body.name || '').trim() || 'እንግዳ';

        const comment = await Comment.create({
            testimony: testimony._id,
            user: user?._id,
            name,
            text
        });

        res.status(201).json({
            success: true,
            data: serialize(comment, user?._id)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get comments for a sermon (video)
// @route   GET /api/sermons/:id/comments
// @access  Public
export const getSermonComments = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findById(req.params.id).select('_id');

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const comments = await Comment.find({ sermon: sermon._id })
            .sort({ createdAt: -1 })
            .lean();

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments.map((comment) => serialize(comment, req.dbUser?._id))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add a comment to a sermon (signed in or guest)
// @route   POST /api/sermons/:id/comments
// @access  Public (optionalAuth attaches the user when a token is present)
export const createSermonComment = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const sermon = await Sermon.findById(req.params.id).select('_id');

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Sermon not found'
            });
        }

        const text = (req.body.text || '').trim();

        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Comment text is required'
            });
        }

        const user = req.dbUser;
        const name = displayName(user) || (req.body.name || '').trim() || 'እንግዳ';

        const comment = await Comment.create({
            sermon: sermon._id,
            user: user?._id,
            name,
            text
        });

        res.status(201).json({
            success: true,
            data: serialize(comment, user?._id)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
