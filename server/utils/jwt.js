import jwt from 'jsonwebtoken';

const TOKEN_EXPIRY = '7d';

// Read at call time so dotenv has always run before the first sign/verify
const getSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        console.warn('JWT_SECRET is not set. Using an insecure development fallback.');
        return 'dev-only-insecure-secret';
    }
    return secret;
};

export const signToken = (user) =>
    jwt.sign({ sub: user._id.toString() }, getSecret(), { expiresIn: TOKEN_EXPIRY });

export const verifyToken = (token) => jwt.verify(token, getSecret());
