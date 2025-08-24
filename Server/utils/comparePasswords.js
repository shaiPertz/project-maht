import bcrypt from 'bcrypt';

export const comparePasswords = async (enteredPassword, hashedPassword) => {
    return await bcrypt.compare(enteredPassword, hashedPassword);
};