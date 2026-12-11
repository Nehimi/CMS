import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        passwordHash: {
            type: String,
            select: false,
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

// Hash the password whenever it is set or changed
userSchema.pre('save', async function () {
    if (!this.isModified('passwordHash')) return;
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
});

userSchema.methods.comparePassword = function (candidate) {
    if (!this.passwordHash) return false;
    return bcrypt.compare(candidate, this.passwordHash);
};

const User = mongoose.model('User', userSchema);

export default User;
