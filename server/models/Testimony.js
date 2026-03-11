import mongoose from 'mongoose';

const testimonySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title for your testimony'],
            trim: true,
            maxlength: [100, 'Title cannot be more than 100 characters'],
        },
        content: {
            type: String,
            required: [true, 'Please provide the testimony content'],
        },
        author: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        isAnonymous: {
            type: Boolean,
            default: false,
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
        approvedBy: {
            type: mongoose.Schema.ObjectId,
            ref: 'User', // The admin or editor who approved it
        },
        tags: [
            {
                type: String,
                trim: true,
            },
        ],
        image: {
            type: String,
            default: '', // Optional image for the testimony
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

// Indexes
testimonySchema.index({ status: 1 });
testimonySchema.index({ author: 1 });
testimonySchema.index({ title: 'text', content: 'text' }); // searchable testimonies

const Testimony = mongoose.model('Testimony', testimonySchema);

export default Testimony;
