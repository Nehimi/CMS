import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
            maxlength: [100, 'Title cannot be more than 100 characters'],
        },
        slug: {
            type: String,
            unique: true,
            index: true,
        },
        content: {
            type: String,
            required: [true, 'Please provide content for the post'],
        },
        summary: {
            type: String,
            maxlength: [200, 'Summary cannot be more than 200 characters'],
        },
        author: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        category: {
            type: String,
            enum: ['news', 'event', 'announcement', 'editorial'],
            default: 'news',
            index: true,
        },
        tags: [
            {
                type: String,
                trim: true,
            },
        ],
        coverImage: {
            type: String,
            default: 'no-image.jpg',
        },
        isPublished: {
            type: Boolean,
            default: false,
        },
        publishedAt: {
            type: Date,
        },
        views: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Create slug from title before saving if not already present
postSchema.pre('save', function (next) {
    if (this.isModified('title') && !this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');
    }
    next();
});

// Index for searching
postSchema.index({ title: 'text', content: 'text', summary: 'text' });

const Post = mongoose.model('Post', postSchema);

export default Post;
