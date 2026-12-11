import mongoose from 'mongoose';

const charityRegistrationSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Please provide your full name'],
            trim: true,
            maxlength: [120, 'Name cannot be more than 120 characters'],
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            trim: true,
            lowercase: true,
        },
        phone: {
            type: String,
            required: [true, 'Please provide a phone number'],
            trim: true,
            maxlength: [40, 'Phone number cannot be more than 40 characters'],
        },
        serviceType: {
            type: String,
            enum: ['volunteer', 'donor', 'sponsor'],
            default: 'volunteer',
        },
        message: {
            type: String,
            trim: true,
            maxlength: [1000, 'Message cannot be more than 1000 characters'],
        },
        status: {
            type: String,
            enum: ['pending', 'reviewed', 'approved', 'rejected'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

charityRegistrationSchema.index({ status: 1 });
charityRegistrationSchema.index({ createdAt: -1 });

const CharityRegistration = mongoose.model('CharityRegistration', charityRegistrationSchema);

export default CharityRegistration;
