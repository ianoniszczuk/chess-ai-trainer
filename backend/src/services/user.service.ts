import { createUser, findUserByEmail } from "../persistence/user.repository.js"
import { hashPassword } from "../lib/hash.js";

export const registerUser = async (email:string, password:string) => {
    const existingUser = await findUserByEmailService(email);
    if (existingUser) {
        throw new Error("User already exists");
    }

    const passwordHash = await hashPassword(password);
    const newUser = await createUser(email, passwordHash);

    const { passwordHash:_ , ...userWithoutPassword } = newUser;
    return userWithoutPassword;
}

export const findUserByEmailService = async (email:string) => {
    return await findUserByEmail(email);
}