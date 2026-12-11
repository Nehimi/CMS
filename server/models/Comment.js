import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        post: {
            type: mongoose.Schema.ObjectId,
            ref: 'Post',
            required: true,
            index: true,
        },
        // Set when the commenter is signed in. Guests leave this empty.
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
        },
        name: {
            type: String,
            trim: true,
            maxlength: [80, 'Name cannot be more than 80 characters'],
            default: 'እንግዳ',
        },
        text: {
            type: String,
            required: [true, 'Please provide a comment'],
            trim: true,
            maxlength: [1000, 'Comment cannot be more than 1000 characters'],
        },
        likes: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Newest first, scoped per post
commentSchema.index({ post: 1, createdAt: -1 });

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
