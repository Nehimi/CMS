import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            // Optional: to allow anonymous donations
            required: false,
        },
        email: {
            type: String,
            required: [true, 'Email is required for receipt purposes'],
        },
        firstName: {
            type: String,
        },
        lastName: {
            type: String,
        },
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: [1, 'Minimum amount is 1'],
        },
        currency: {
            type: String,
            default: 'USD',
            enum: ['ETB', 'USD', 'EUR', 'GBP', 'NGN', 'KES', 'ZAR'], // Add currencies as needed
        },
        purpose: {
            type: String,
            required: [true, 'Please specify the purpose of the transaction'],
            enum: ['tithe', 'offering', 'pledge', 'special_project', 'other'],
            default: 'offering',
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            default: 'pending',
        },
        paymentMethod: {
            type: String,
            enum: ['card', 'bank_transfer', 'crypto', 'other'],
            default: 'card',
        },
        // Optional proof-of-payment screenshot, stored as a compact data URL.
        receiptImage: {
            type: String,
        },
        transactionId: {
            type: String,
            unique: true,
            sparse: true, // Only unique if it exists (for successful payments)
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
transactionSchema.index({ status: 1 });
transactionSchema.index({ email: 1 });
transactionSchema.index({ purpose: 1 });
transactionSchema.index({ user: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
