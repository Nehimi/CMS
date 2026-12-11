import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        // A channel is just the preacher name stored on the video, so following
        // a channel needs no separate channel document.
        channel: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

// A user follows a channel at most once.
subscriptionSchema.index({ user: 1, channel: 1 }, { unique: true });
// Subscriber counts are looked up per channel.
subscriptionSchema.index({ channel: 1 });

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;
