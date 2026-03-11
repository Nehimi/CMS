import Contact from '../models/Contact.js';

export const createContact = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'እባክዎ ሁሉንም መረጃዎች ያሟሉ (Please fill all fields)'
            });
        }

        const newContact = await Contact.create({
            name,
            email,
            phone,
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
        // Debug logging
        console.log('[getContacts] Request received');
        console.log('[getContacts] Auth object:', req.auth);
        console.log('[getContacts] Headers:', {
            authorization: req.headers.authorization,
            contentType: req.headers['content-type']
        });
        
        const { 
            page = 1, 
            limit = 10, 
            status, 
            category, 
            priority,
            search 
        } = req.query;

        const query = {};
        
        if (status) query.status = status;
        if (category) query.category = category;
        if (priority) query.priority = priority;
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { subject: { $regex: search, $options: 'i' } },
                { message: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;
        
        const [contacts, total] = await Promise.all([
            Contact.find(query)
                .populate('assignedTo', 'firstName lastName email')
                .populate('response.respondedBy', 'firstName lastName email')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit)),
            Contact.countDocuments(query)
        ]);

        const stats = await Contact.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 },
                    avgResponseTime: {
                        $avg: {
                            $cond: [
                                { $and: [
                                    { $ne: ['$response.respondedAt', null] },
                                    { $ne: ['$createdAt', null] }
                                ]},
                                { $subtract: ['$response.respondedAt', '$createdAt'] },
                                null
                            ]
                        }
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: contacts,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            },
            stats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateContactStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, assignedTo, priority } = req.body;

        const updateData = {};
        if (status) updateData.status = status;
        if (assignedTo) updateData.assignedTo = assignedTo;
        if (priority) updateData.priority = priority;

        const contact = await Contact.findByIdAndUpdate(
            id, 
            updateData, 
            { new: true, runValidators: true }
        ).populate('assignedTo', 'firstName lastName email');

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            data: contact,
            message: 'Contact updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const addContactResponse = async (req, res) => {
    try {
        const { id } = req.params;
        const { message, sendEmail = false } = req.body;
        const userId = req.auth.userId;

        const contact = await Contact.findById(id);
        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        contact.response = {
            message,
            respondedBy: userId,
            respondedAt: new Date(),
        };

        contact.status = 'responded';
        await contact.save();

        if (sendEmail) {
            console.log(`Email would be sent to ${contact.email} with response: ${message}`);
        }

        const updatedContact = await Contact.findById(id)
            .populate('assignedTo', 'firstName lastName email')
            .populate('response.respondedBy', 'firstName lastName email');

        res.status(200).json({
            success: true,
            data: updatedContact,
            message: sendEmail ? 'Response sent via email' : 'Response recorded'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const addContactNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        const userId = req.auth.userId;

        const contact = await Contact.findByIdAndUpdate(
            id,
            { 
                $push: { 
                    notes: { 
                        content, 
                        addedBy: userId 
                    } 
                } 
            },
            { new: true }
        ).populate('notes.addedBy', 'firstName lastName email');

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            data: contact,
            message: 'Note added successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        const contact = await Contact.findByIdAndDelete(id);
        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const markContactsAsSeen = async (req, res) => {
    try {
        const { contactIds } = req.body;
        
        if (!contactIds || !Array.isArray(contactIds) || contactIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid contact IDs'
            });
        }

        const result = await Contact.updateMany(
            { _id: { $in: contactIds } },
            { status: 'read' },
            { runValidators: false }
        );

        res.status(200).json({
            success: true,
            message: `${result.modifiedCount} contacts marked as seen`,
            data: result
        });
    } catch (error) {
        console.error('Mark as seen error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};
