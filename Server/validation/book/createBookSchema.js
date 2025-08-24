
// validation/book/createBookSchema.js

import Joi from 'joi';

const createBookSchema = Joi.object({
    title: Joi.string()
        .min(2)
        .required()
        .label('שם הספר')
        .messages({
            'string.base': '"{#label}" חייב להיות טקסט',
            'string.empty': '"{#label}" הוא שדה חובה',
            'string.min': '"{#label}" חייב להכיל לפחות 2 תווים',
            'any.required': '"{#label}" הוא שדה חובה'
        }),

    price: Joi.number()
        .min(0)
        .required()
        .label('מחיר')
        .messages({
            'number.base': '"{#label}" חייב להיות מספר',
            'number.min': '"{#label}" לא יכול להיות שלילי',
            'any.required': '"{#label}" הוא שדה חובה'
        }),

    amountOfBooks: Joi.number()
        .integer()
        .min(0)
        .required()
        .label('כמות ספרים')
        .messages({
            'number.base': '"{#label}" חייב להיות מספר שלם',
            'number.min': '"{#label}" לא יכול להיות שלילי',
            'any.required': '"{#label}" הוא שדה חובה'
        })
});

export default createBookSchema;

