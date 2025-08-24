import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'חובה להזין שם מלא'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'חובה להזין אימייל'],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'חובה להזין סיסמה'],
        minlength: 6
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});




const User = mongoose.model('User', userSchema);
export default User;

