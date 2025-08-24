import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { hashPassword } from "../utils/hashPassword.js";

// 🔹 התחברות
export const loginUser = (req, res) => {
    const user = req.user;
    const token = generateToken(user);

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 ימים
    });

    return res.status(200).json({
        success: true,
        message: "התחברת בהצלחה",
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
};

// 🔹 הרשמה
export const registerUser = async (req, res) => {
    try {
        const { email, password, fullName } = req.body;

        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(409).json({
                success: false,
                message: "האימייל כבר קיים במערכת",
            });
        }

        const hashedPassword = await hashPassword(password);

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "המשתמש נוצר בהצלחה",
            data: {
                fullName: user.fullName,
                email: user.email,
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: error.message,
        });
    }
};

// 🔹 קבלת פרטי משתמש
export const getUserProfile = async (req, res) => {

}