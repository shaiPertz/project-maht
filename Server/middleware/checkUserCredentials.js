import User from "../models/User.js";
import { comparePasswords } from "../utils/comparePasswords.js";

/**
 * Middleware שבודק אם האימייל קיים ואם הסיסמה תואמת
 * במידה וכן, הוא שומר את המשתמש בתוך req.user ומעביר הלאה
 */
export const checkUserCredentials = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        // בדיקת אימייל
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "אימייל או סיסמה שגויים",
            });
        }

        // בדיקת סיסמה
        const isMatch = await comparePasswords(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "אימייל או סיסמה שגויים",
            });
        }

        // שמירת המשתמש להמשך שימוש
        req.user = user;
        next();
    } catch (err) {
        console.error("שגיאה בבדיקת התחברות:", err.message);
        return res.status(500).json({
            success: false,
            message: "שגיאה בשרת",
            error: err.message,
        });
    }
};
