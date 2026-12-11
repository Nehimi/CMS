import Subscription from '../models/Subscription.js';
import Sermon from '../models/Sermon.js';

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeChannel = (value) => String(value || '').trim();

// Channel names are matched case-insensitively so "rahel alemayehu" and
// "Rahel Alemayehu" are the same channel.
const channelMatch = (channel) =>
    new RegExp(`^${escapeRegExp(normalizeChannel(channel))}$`, 'i');

const countSubscribers = (channel) => Subscription.countDocuments({ channel: channelMatch(channel) });

// @desc    Channels the signed-in user follows
// @route   GET /api/subscriptions
// @access  Private
export const getMySubscriptions = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({ user: req.dbUser._id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: subscriptions.length,
            data: subscriptions.map((item) => ({
                channel: item.channel,
                subscribedAt: item.createdAt
            }))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Newest videos from the channels the signed-in user follows
// @route   GET /api/subscriptions/feed
// @access  Private
export const getSubscriptionFeed = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({ user: req.dbUser._id }).select('channel');
        const channels = subscriptions.map((item) => item.channel);

        if (channels.length === 0) {
            return res.status(200).json({
                success: true,
                count: 0,
                channels: [],
                data: []
            });
        }

        const sermons = await Sermon.find({
            isPublished: true,
            preacher: { $in: channels }
        }).sort({ date: -1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: sermons.length,
            channels,
            data: sermons
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    How many people follow a channel
// @route   GET /api/subscriptions/count/:channel
// @access  Public
export const getSubscriberCount = async (req, res) => {
    try {
        const channel = normalizeChannel(req.params.channel);

        res.status(200).json({
            success: true,
            data: {
                channel,
                count: await countSubscribers(channel)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Follow a channel
// @route   POST /api/subscriptions
// @access  Private
export const subscribe = async (req, res) => {
    try {
        const channel = normalizeChannel(req.body.channel);

        if (!channel) {
            return res.status(400).json({
                success: false,
                message: 'Channel is required'
            });
        }

        // Store the preacher name exactly as it appears on the videos, so the
        // follow survives any casing the client happened to send.
        const sermon = await Sermon.findOne({
            preacher: channelMatch(channel),
            isPublished: true
        }).select('preacher');

        if (!sermon) {
            return res.status(404).json({
                success: false,
                message: 'Channel not found'
            });
        }

        const canonicalChannel = sermon.preacher;
        const alreadyFollowing = await Subscription.findOne({
            user: req.dbUser._id,
            channel: canonicalChannel
        });

        if (!alreadyFollowing) {
            await Subscription.create({ user: req.dbUser._id, channel: canonicalChannel });
        }

        res.status(200).json({
            success: true,
            data: {
                channel: canonicalChannel,
                subscribed: true,
                count: await countSubscribers(canonicalChannel)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Stop following a channel
// @route   DELETE /api/subscriptions/:channel
// @access  Private
export const unsubscribe = async (req, res) => {
    try {
        const channel = normalizeChannel(req.params.channel);

        if (!channel) {
            return res.status(400).json({
                success: false,
                message: 'Channel is required'
            });
        }

        await Subscription.deleteOne({
            user: req.dbUser._id,
            channel: channelMatch(channel)
        });

        res.status(200).json({
            success: true,
            data: {
                channel,
                subscribed: false,
                count: await countSubscribers(channel)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
