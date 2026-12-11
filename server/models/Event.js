import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
            maxlength: [150, 'Title cannot be more than 150 characters'],
        },
        category: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        date: {
            type: Date,
            index: true,
        },
        // Optional display label (e.g. Ethiopian-calendar date like "15 መጋቢት").
        dateLabel: {
            type: String,
            trim: true,
        },
        time: {
            type: String,
            trim: true,
        },
        location: {
            type: String,
            trim: true,
        },
        price: {
            type: String,
            trim: true,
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

// Upcoming events first within the published list
eventSchema.index({ isPublished: 1, date: 1 });

const Event = mongoose.model('Event', eventSchema);

export default Event;
