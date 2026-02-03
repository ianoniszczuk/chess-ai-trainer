import type { Request, Response, NextFunction } from "express";
import { findUserByEmail } from "../persistence/user.repository.js";
import bcrypt from "bcryptjs";
import { generateAuthToken, verifyToken, type JWTPayload } from "../lib/jwt.js";

interface AuthenticatedRequest extends Request {
    user?: JWTPayload;
}

export const authenticate = async (req : Request, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({ message: "Authorization header missing" });
    }

    try {

        if(authHeader.startsWith("Bearer ")){

            const token = authHeader.slice(7, authHeader.length);

            try {

                 const decoded = verifyToken(token);

                (req as any).user = decoded;
                
                return next();
                    
            } catch (error) {
                
                if (error instanceof Error && error.name === "TokenExpiredError") {

                    return res.status(401).json({
                        message: "Token expired",
                        code: "TOKEN_EXPIRED",
                    });
                }
            }
        }
    
        if(authHeader.startsWith("Basic ")){

            console.log("Basic auth detected : " + authHeader);

            const base64Credentials = authHeader.slice(6, authHeader.length);
            const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');

            console.log(credentials);

            const [email, password] = credentials.split(':');

            if(!email || !password){
                return res.status(401).json({ message: "Invalid authorization format" });
            }

            const user = await findUserByEmail(email);

            if(!user){
                return res.status(401).json({ message: "Invalid email or password" });
            }

            const isPasswordValid = bcrypt.compare(password, user.passwordHash);

            if(!isPasswordValid){
                return res.status(401).json({ message: "Invalid email or password" });
            }

            const payLoad: JWTPayload = { userId: user.id.toString(), email: user.email }; 

            const token = generateAuthToken(payLoad);

            res.setHeader("Authorization", `Bearer ${token}`);

            (req as AuthenticatedRequest).user = payLoad;


            return next();

        }

        return res.status(401).json({ message: "Invalid authorization format" });

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }

}