import jwt from "jsonwebtoken";


export const generateToken = (user,expiresIn = "30d") => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        {expiresIn },
    );
};
