import 'dotenv/config';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    email: String,
    role: String
});

const User = mongoose.model('User', userSchema);

const promoteUser = async (email) => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb+srv://nehimi:nehimi%40123@cluster0.4mjc2.mongodb.net/church_cms?retryWrites=true&w=majority&appName=Cluster0';
        await mongoose.connect(mongoUri);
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

const email = process.argv[2];
if (!email) {
    console.log('Please provide an email!');
    process.exit(1);
}

promoteUser(email);
