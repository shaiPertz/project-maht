import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    googleId: {
        type: String,
        unique: true,
        required: true,

    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    authors: {
        type: [String],
        default: [],

    },
    description: {
        type: String,
    },
    categories: {
        type: [String],
        default: [],
    },
    pageCount: {
        type: Number,
    },
    publishedDate: {
        type: String,
    },
    image: {
        type: String,
    },
    language: {
        type: String,
    },
    tags: {
        type: [String],
        default: [],
    },
    views: {
        type: Number,
        default: 0,
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: null,
    },
    price: {
        type: Number,
        required: true,
    },
    amountOfBooks: {
        type: Number,
        required: true,
        min: 0,
        default: 1
    }
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);

export default Book;
