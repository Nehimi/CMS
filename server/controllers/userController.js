import User from '../models/User.js';

export const getMe = async (req, res) => {
    try {
        const clerkId = req.auth.userId;
        const user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found in local DB' });
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
