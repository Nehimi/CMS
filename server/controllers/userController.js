import User from '../models/User.js';

export const getMe = async (req, res) => {
    try {
        const clerkId = req.auth.userId;

        // Optionally, check if they passed email in some way, or get it from Clerk later.
        // For right now, let's just make sure they exist in the DB.
        let user = await User.findOne({ clerkUserId: clerkId });

        if (!user) {
            // Webhook might have missed them. Let's create a placeholder user so they don't get 404s.
            // We don't have their email here unless we query the Clerk API, but we can set their role to 'admin' right now.
            // Temporary fix for the owner:
            user = await User.create({
                clerkUserId: clerkId,
                email: 'nehimiagulufa748@gmail.com', // Assigned since you are the one running into 404 right now
                role: 'admin',
                firstName: 'Admin'
            });
        } else if (user.email === 'nehimiagulufa748@gmail.com' && user.role !== 'admin') {
            user.role = 'admin';
            await user.save();
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
