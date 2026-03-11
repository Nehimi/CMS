import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleUsers = [
    {
        clerkUserId: 'user_001',
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'member',
        isActive: true
    },
    {
        clerkUserId: 'user_002',
        email: 'jane.smith@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        role: 'editor',
        isActive: true
    },
    {
        clerkUserId: 'user_003',
        email: 'mike.wilson@example.com',
        firstName: 'Mike',
        lastName: 'Wilson',
        role: 'member',
        isActive: false
    },
    {
        clerkUserId: 'user_004',
        email: 'sarah.johnson@example.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        role: 'admin',
        isActive: true
    },
    {
        clerkUserId: 'user_005',
        email: 'david.brown@example.com',
        firstName: 'David',
        lastName: 'Brown',
        role: 'editor',
        isActive: true
    },
    {
        clerkUserId: 'user_006',
        email: 'emily.davis@example.com',
        firstName: 'Emily',
        lastName: 'Davis',
        role: 'member',
        isActive: true
    },
    {
        clerkUserId: 'user_007',
        email: 'chris.miller@example.com',
        firstName: 'Chris',
        lastName: 'Miller',
        role: 'member',
        isActive: false
    },
    {
        clerkUserId: 'user_008',
        email: 'lisa.anderson@example.com',
        firstName: 'Lisa',
        lastName: 'Anderson',
        role: 'editor',
        isActive: true
    }
];

const createTestUsers = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clear existing test users (optional - comment out if you want to keep existing users)
        await User.deleteMany({ clerkUserId: { $regex: /^user_00/ } });
        console.log('Cleared existing test users');

        // Insert sample users
        const createdUsers = await User.insertMany(sampleUsers);
        console.log(`Successfully created ${createdUsers.length} test users:`);
        
        createdUsers.forEach((user, index) => {
            console.log(`${index + 1}. ${user.firstName} ${user.lastName} - ${user.email} (${user.role}) - ${user.isActive ? 'Active' : 'Inactive'}`);
        });

        // Get total user count
        const totalUsers = await User.countDocuments();
        console.log(`\nTotal users in database: ${totalUsers}`);

    } catch (error) {
        console.error('Error creating test users:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB');
    }
};

// Run the script
createTestUsers();
