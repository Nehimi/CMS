import Post from '../models/Post.js';
import User from '../models/User.js';

// @desc    Get all published posts (news, events, etc)
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req, res) => {
    try {
        const { category, tag } = req.query;
        const query = { isPublished: true };

        if (category) query.category = category;
        if (tag) query.tags = tag;

        const posts = await Post.find(query)
            .select('-coverImage')
            .populate('author', 'firstName lastName')
            .sort({ publishedAt: -1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single post
// @route   GET /api/posts/:slug
// @access  Public
export const getPost = async (req, res) => {
    try {
        const post = await Post.findOne({ slug: req.params.slug, isPublished: true })
            .populate('author', 'firstName lastName');

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        // Increment views
        post.views += 1;
        await post.save();

        res.status(200).json({
            success: true,
            data: post
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all posts including drafts (Admin/Editor)
// @route   GET /api/posts/admin/all
// @access  Private (Admin/Editor)
export const getAdminPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('author', 'firstName lastName')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create post (Admin/Editor)
// @route   POST /api/posts
// @access  Private (Admin/Editor)
export const createPost = async (req, res) => {
    try {
        const user = req.dbUser;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized. Please sign in.'
            });
        }

        // In a real app, you'd check user.role here:
        // if (user.role !== 'admin' && user.role !== 'editor') return 403

        const { title, content, summary, category, tags, coverImage, isPublished } = req.body;

        const post = await Post.create({
            title,
            content,
            summary,
            category,
            tags,
            coverImage,
            isPublished,
            publishedAt: isPublished ? Date.now() : null,
            author: user._id
        });

        res.status(201).json({
            success: true,
            data: post
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
