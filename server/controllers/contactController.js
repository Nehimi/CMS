import Contact from '../models/Contact.js';

export const createContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'እባክዎ ሁሉንም መረጃዎች ያሟሉ (Please fill all fields)'
            });
        }

        const newContact = await Contact.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            message: 'መልዕክትዎ በተሳካ ሁኔታ ተልኳል (Message sent successfully)',
            data: newContact
        });
    } catch (error) {
        console.error('Contact Submission Error:', error);
        res.status(500).json({
            success: false,
            message: 'ሰርቨር ላይ ስህተት አጋጥሟል (Server error)'
        });
    }
};

export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: contacts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
