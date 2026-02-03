import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || "tu-secret-key-super-seguro";

export type JWTPayload = {
    userId: string;
    email: string;
};

export const generateAuthToken = (payload : JWTPayload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

export const verifyToken = (token: string) : JWTPayload => {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
}

