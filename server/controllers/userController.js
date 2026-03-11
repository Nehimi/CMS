import User from '../models/User.js';

export const getMe = async (req, res) => {
    try {
        const clerkId = req.auth.userId;
        const { email, firstName, lastName } = req.body;

        // Find existing user
        let user = await User.findOne({ clerkUserId: clerkId });

        // If not found, create them dynamically with real data from frontend
        if (!user) {
            user = await User.create({
                clerkUserId: clerkId,
                email: email?.toLowerCase() || `${clerkId}@placeholder.com`,
                role: 'member', // Default to member, admin can change in MongoDB
                firstName: firstName || '',
                lastName: lastName || ''
            });
            console.log(`Created new local DB user for: ${email}`);
        } else {
            // Update their email just in case it's missing or changed
            if (email && user.email !== email.toLowerCase()) {
                user.email = email.toLowerCase();
                await user.save();
            }
        }

        // Always check if they are the owner and force admin if they are
        if (user.email === 'nehimiagulufa748@gmail.com' && user.role !== 'admin') {
            user.role = 'admin';
            await user.save();
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        console.error("getMe Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
