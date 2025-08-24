// validation/book/updateBookSchema.js

import Joi from 'joi';

const updateBookSchema = Joi.object({
    price: Joi.number()
        .min(0)
        .label('מחיר')
        .messages({
            'number.base': '"{#label}" חייב להיות מספר',
            'number.min': '"{#label}" לא יכול להיות שלילי',
        }),

    amountOfBooks: Joi.number()
        .integer()
        .min(0)
        .label('כמות ספרים')
        .messages({
            'number.base': '"{#label}" חייב להיות מספר שלם',
            'number.min': '"{#label}" לא יכול להיות שלילי',
        })
}).min(1).messages({
    'object.min': 'יש לשלוח לפחות שדה אחד לעדכון (price או amountOfBooks)'
});

export default updateBookSchema;
