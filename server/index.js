import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { clerkMiddleware, requireAuth } from '@clerk/express';
import { Webhook } from 'svix';
import bodyParser from 'body-parser';
import User from './models/User.js';
import testimonyRoutes from './routes/testimonyRoutes.js';
import postRoutes from './routes/postRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Connect to MongoDB
let isConnected = false;
const connectDB = async () => {
    if (isConnected) return;
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/church_cms';
        if (!process.env.MONGO_URI && process.env.NODE_ENV === 'production') {
            console.error('MONGO_URI is missing in production environment');
        }
        const conn = await mongoose.connect(mongoUri);
        isConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        // In serverless, we don't want to exit the process, just let the request fail
    }
};

// Initial connection for local dev
if (process.env.NODE_ENV !== 'production') {
    connectDB();
}

const app = express();

// --- Webhook Route (MUST be before express.json() because Svix requires raw body) ---
app.post('/api/webhooks/clerk', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
    const SIGNING_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!SIGNING_SECRET) {
        return res.status(400).json({ error: 'Missing Webhook Secret in .env' });
    }

    // Get the headers and body
    const payload = req.body;
    const headers = req.headers;

    // Create a new Svix instance with your secret
    const wh = new Webhook(SIGNING_SECRET);

    let evt;
    try {
        // Verify the payload with the headers
        evt = wh.verify(payload, headers);
    } catch (err) {
        console.error('Webhook Verification Failed:', err.message);
        return res.status(400).json({ error: 'Webhook signature verification failed' });
    }

    // Handle the Event
    const { id } = evt.data;
    const eventType = evt.type;

    console.log(`Webhook triggered! Action: ${eventType} | User ID: ${id}`);

    if (eventType === 'user.created' || eventType === 'user.updated') {
        const { id, email_addresses, first_name, last_name, image_url } = evt.data;
        const primaryEmail = email_addresses?.length > 0 ? email_addresses[0].email_address : '';

        try {
            await User.findOneAndUpdate(
                { clerkUserId: id },
                {
                    clerkUserId: id,
                    email: primaryEmail,
                    firstName: first_name || '',
                    lastName: last_name || '',
                    profileImageUrl: image_url || ''
                },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            );
            console.log(`[Webhook] User synced successfully to MongoDB: ${primaryEmail}`);
        } catch (dbError) {
            console.error('[Webhook] Database user error:', dbError);
            return res.status(500).json({ error: 'Database synch issue' });
        }
    }

    if (eventType === 'user.deleted') {
        try {
            await User.findOneAndDelete({ clerkUserId: id });
            console.log(`[Webhook] User deleted from MongoDB: ${id}`);
        } catch (dbError) {
            console.error('[Webhook] Database delete error:', dbError);
        }
    }

    return res.status(200).json({ success: true });
});

// Body parser for standard routes with increased limit for images
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Enable CORS
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'https://alpha-woad-five.vercel.app',
        'https://alpha-cms.vercel.app',
        'https://cms-api-beta.vercel.app'
    ],
    credentials: true
}));

// Clerk Middleware for Authentication
app.use(clerkMiddleware());

// Middleware to ensure DB connection
const ensureDB = async (req, res, next) => {
    await connectDB();
    next();
};

app.use('/api', ensureDB);

// Routes
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'API is running' });
});

// Protected Route Example
app.get('/api/protected', requireAuth(), (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'You have accessed a protected route!',
        userId: req.auth.userId
    });
});

// API Routes
app.use('/api/testimonies', testimonyRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
