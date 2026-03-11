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

export const getUsers = async (req, res) => {
    try {
        const { page = 1, limit = 10, search, role, isActive } = req.query;
        
        const query = {};
        
        if (role) query.role = role;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (search) {
            query.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;
        
        const [users, total] = await Promise.all([
            User.find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit)),
            User.countDocuments(query)
        ]);

        res.status(200).json({
            success: true,
            data: users,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role, isActive } = req.body;

        const updateData = {};
        if (role) updateData.role = role;
        if (isActive !== undefined) updateData.isActive = isActive;

        const user = await User.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            data: user,
            message: 'User updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
