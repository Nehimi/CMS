import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        // A comment belongs to a post, a testimony or a sermon (video).
        post: {
            type: mongoose.Schema.ObjectId,
            ref: 'Post',
            index: true,
        },
        testimony: {
            type: mongoose.Schema.ObjectId,
            ref: 'Testimony',
            index: true,
        },
        sermon: {
            type: mongoose.Schema.ObjectId,
            ref: 'Sermon',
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
        // One entry per user who liked the comment (per-user tracking).
        likedBy: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'User',
            },
        ],
    },
    {
        timestamps: true,
    }
);

// Newest first, scoped per post / per testimony / per sermon
commentSchema.index({ post: 1, createdAt: -1 });
commentSchema.index({ testimony: 1, createdAt: -1 });
commentSchema.index({ sermon: 1, createdAt: -1 });

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
