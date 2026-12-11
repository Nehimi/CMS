import Comment from '../models/Comment.js';
import Post from '../models/Post.js';

const displayName = (user) => {
    if (!user) return '';
    const full = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
    return full || user.email?.split('@')[0] || '';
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
            data: comments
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
            data: comment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
