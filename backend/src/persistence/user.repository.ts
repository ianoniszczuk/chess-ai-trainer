import {prisma} from '../db.js';

export const createUser = async (email:string, passwordHash:string) => {
    return await prisma.user.create({
        data: {
            email,
            passwordHash,
        },
    });
}

export const findUserByEmail = async (email:string) => {
    return await prisma.user.findUnique({
        where: {
            email,
        },
    });
}

