import e from "express";
import {registerUser} from "../services/user.service.js";
import type { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
    
    const { email, password } = req.body ?? {};

    if(!email || !password) {
        res.status(400).json({ message: "Email and password are required" });
        return;
    }

    try {
        const user = await registerUser(email, password);
        res.status(201).json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        } else {
            res.status(500).json({ message: 'Unknown error' });
        }
    }
}



