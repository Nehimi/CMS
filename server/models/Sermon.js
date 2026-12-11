import mongoose from 'mongoose';

const sermonSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
            maxlength: [150, 'Title cannot be more than 150 characters'],
        },
        preacher: {
            type: String,
            trim: true,
        },
        category: {
            type: String,
            trim: true,
            index: true,
        },
        description: {
            type: String,
            trim: true,
        },
        date: {
            type: Date,
            index: true,
        },
        duration: {
            type: String,
            trim: true,
        },
        image: {
            type: String,
            trim: true,
        },
        videoUrl: {
            type: String,
            trim: true,
        },
        notes: [
            {
                type: String,
                trim: true,
            },
        ],
        views: {
            type: Number,
            default: 0,
        },
        isPublished: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Newest sermons first within the published list
sermonSchema.index({ isPublished: 1, date: -1 });

const Sermon = mongoose.model('Sermon', sermonSchema);

export default Sermon;
