import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        clerkUserId: {
            type: String,
            required: function() {
                return !this.email?.includes('guest_');
            },
            unique: true,
            sparse: true,
            index: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        firstName: {
            type: String,
            trim: true,
        },
        lastName: {
            type: String,
            trim: true,
        },
        profileImageUrl: {
            type: String,
        },
        role: {
            type: String,
            enum: ['member', 'editor', 'admin'],
            default: 'member',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Add text index for searching users
userSchema.index({ firstName: 'text', lastName: 'text', email: 'text' });

const User = mongoose.model('User', userSchema);

export default User;
