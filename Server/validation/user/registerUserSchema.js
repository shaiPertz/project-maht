import Joi from 'joi';

export const registerUserSchema = Joi.object({
    fullName: Joi.string()
        .min(2)
        .required()
        .messages({
            'string.base': 'השם חייב להיות מחרוזת',
            'string.min': 'השם חייב להכיל לפחות 2 תווים',
            'any.required': 'שדה fullName הוא חובה'
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.base': 'האימייל חייב להיות מחרוזת',
            'string.email': 'האימייל לא תקין',
            'any.required': 'שדה email הוא חובה'
        }),

    password: Joi.string()
        .min(6)
        .required()
        .custom((value, helpers) => {

            const hasUppercase = [...value].some((char) => char >= 'A' && char <= 'Z');
            const hasNumber = [...value].some((char) => char >= '0' && char <= '9');

            if (!hasUppercase || !hasNumber) {
                return helpers.error('any.invalid'); // זורק שגיאה מותאמת אישית
            }

            return value; // אם הכל תקין – מחזירים את הערך
        })
        .messages({
            'any.invalid': 'הסיסמה חייבת להכיל לפחות אות גדולה אחת ומספר אחד'
        })

});
