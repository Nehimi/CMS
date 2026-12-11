import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import testimonyRoutes from './routes/testimonyRoutes.js';
import postRoutes from './routes/postRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import userRoutes from './routes/userRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import sermonRoutes from './routes/sermonRoutes.js';
import charityRoutes from './routes/charityRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';

// Connect to MongoDB (cached so concurrent calls share one connection)
let connectPromise = null;
const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection;
    if (connectPromise) return connectPromise;

    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/church_cms';
    if (!process.env.MONGO_URI && process.env.NODE_ENV === 'production') {
        console.error('MONGO_URI is missing in production environment');
    }

    connectPromise = mongoose.connect(mongoUri)
        .then(() => {
            console.log(`MongoDB Connected: ${mongoose.connection.host}`);
            return mongoose.connection;
        })
        .catch((error) => {
            console.error(`MongoDB Connection Error: ${error.message}`);
            connectPromise = null;
            return null;
        });

    return connectPromise;
};

// Initial connection for local dev
if (process.env.NODE_ENV !== 'production') {
    connectDB();
}

const app = express();

// Body parser for standard routes with increased limit for images
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Enable CORS
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'https://amiliko.vercel.app',
        'https://alpha-backend-psi.vercel.app'
    ],
    credentials: true
}));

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

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/testimonies', testimonyRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/sermons', sermonRoutes);
app.use('/api/charity', charityRoutes);
app.use('/api/subscriptions', subscriptionRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
