import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../server/models/User.js';

const promoteUser = async (email) => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB...');

        const user = await User.findOneAndUpdate(
            { email: email.toLowerCase() },
            { role: 'admin' },
            { new: true }
        );

        if (user) {
            console.log(`SUCCESS: ${email} is now an ADMIN!`);
        } else {
            console.log(`ERROR: User with email ${email} not found.`);
        }

        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

// አጠቃቀም: node promote.js your-email@gmail.com
const email = process.argv[2];
if (!email) {
    console.log('Please provide an email!');
    process.exit(1);
}

promoteUser(email);
