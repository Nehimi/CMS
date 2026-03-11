import mongoose from 'mongoose';
import Contact from './models/Contact.js';

mongoose.connect('mongodb://localhost:27017/church_cms')
  .then(async () => {
    console.log('Connected to MongoDB');
    const contacts = await Contact.find({});
    console.log('Total contacts:', contacts.length);
    contacts.forEach(contact => {
      console.log('Contact:', contact.name, contact.email, contact.status);
    });
    mongoose.connection.close();
  })
  .catch(err => console.error('MongoDB connection error:', err));
