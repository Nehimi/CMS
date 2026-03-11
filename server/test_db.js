import mongoose from 'mongoose';
import Testimony from './models/Testimony.js';
import User from './models/User.js';
import 'dotenv/config';

async function test() {
    await mongoose.connect('mongodb://localhost:27017/church_cms');
    const count = await Testimony.countDocuments();
    const tests = await Testimony.find().limit(2);
    console.log("Count:", count);
    console.log("Docs:", tests);
    process.exit(0);
}
test();
