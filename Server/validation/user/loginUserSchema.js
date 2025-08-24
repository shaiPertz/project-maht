import Joi from 'joi';

export const loginUserSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.base': 'האימייל חייב להיות מחרוזת',
            'string.email': 'האימייל לא תקין',
            'any.required': 'שדה email הוא חובה'
        }),

    password: Joi.string()
        .required()
        .messages({
            'string.base': 'הסיסמה חייבת להיות מחרוזת',
            'any.required': 'שדה password הוא חובה'
        })
});
