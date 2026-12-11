import mongoose from 'mongoose';
import CharityRegistration from '../models/CharityRegistration.js';

// @desc    Submit a charity / serving partnership registration
// @route   POST /api/charity
// @access  Public
export const createCharityRegistration = async (req, res) => {
    try {
        const { fullName, email, phone, serviceType, message } = req.body;

        if (!fullName?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Full name, email and phone are required'
            });
        }

        const registration = await CharityRegistration.create({
            fullName,
            email,
            phone,
            serviceType: serviceType || 'volunteer',
            message
        });

        res.status(201).json({
            success: true,
            data: registration,
            message: 'Registration received'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all charity registrations (Admin/Editor)
// @route   GET /api/charity/admin/all
// @access  Private (Admin/Editor)
export const getCharityRegistrations = async (req, res) => {
    try {
        const registrations = await CharityRegistration.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: registrations.length,
            data: registrations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a registration status (Admin/Editor)
// @route   PATCH /api/charity/:id/status
// @access  Private (Admin/Editor)
export const updateCharityRegistrationStatus = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Registration not found'
            });
        }

        const registration = await CharityRegistration.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { returnDocument: 'after', runValidators: true }
        );

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: 'Registration not found'
            });
        }

        res.status(200).json({
            success: true,
            data: registration
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a registration (Admin/Editor)
// @route   DELETE /api/charity/:id
// @access  Private (Admin/Editor)
export const deleteCharityRegistration = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: 'Registration not found'
            });
        }

        const registration = await CharityRegistration.findByIdAndDelete(req.params.id);

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: 'Registration not found'
            });
        }

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
