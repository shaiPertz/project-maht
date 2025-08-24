import Book from "../models/Book.js";
import { fetchBookFromGoogle } from "../utils/fetchBookFromGoogle.js";

// 📌 קבלת כל הספרים
export const getAllBooks = async (req, res) => {
    // Add CORS headers directly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Origin, X-Requested-With, Accept');
    
    console.log(`📖 getAllBooks called - Origin: ${req.get('Origin')}`);
    
    try {
        const books = await Book.find();
        if (books.length === 0) {
            return res.status(200).json({
                success: true,
                message: "לא נמצאו ספרים",
                data: [],
            });
        }
        return res.status(200).json({
            success: true,
            data: books,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: err.message,
        });
    }
};

// 📌 קבלת ספר לפי Google ID
export const getBookById = async (req, res) => {
    const { googleId } = req.params;

    if (!googleId) {
        return res.status(400).json({
            success: false,
            message: "id not found",
        });
    }

    try {
        const book = await Book.findOne({ googleId });
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "הספר לא קיים במערכת",
            });
        }
        return res.status(200).json({
            success: true,
            data: book,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: err.message,
        });
    }
};

// 📌 יצירת ספר חדש
export const createBook = async (req, res) => {
    const { title, price, amountOfBooks } = req.body;
    console.log(req.body);

    try {
        const bookData = await fetchBookFromGoogle(title);
        if (!bookData) {
            return res.status(400).json({
                success: false,
                message: "הספר הזה לא קיים",
            });
        }

        const exists = await Book.findOne({ googleId: bookData.googleId });
        if (exists) {
            return res.status(409).json({
                success: false,
                message: "הספר כבר קיים במערכת",
            });
        }

        const createdBook = await Book.create({
            ...bookData,
            price,
            amountOfBooks,
        });

        return res.status(201).json({
            success: true,
            message: "הספר נוצר בהצלחה",
            data: createdBook,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: err.message,
        });
    }
};

// 📌 מחיקת ספר
export const deleteBook = async (req, res) => {
    const { googleId } = req.params;

    if (!googleId) {
        return res.status(400).json({
            success: false,
            message: "id not found",
        });
    }

    try {
        const book = await Book.findOneAndDelete({ googleId });
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "הספר לא נמצא",
            });
        }
        return res.status(200).json({
            success: true,
            message: "הספר נמחק בהצלחה",
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: err.message,
        });
    }
};

// 📌 עדכון ספר
export const updateBook = async (req, res) => {
    const { googleId } = req.params;

    if (!googleId) {
        return res.status(400).json({
            success: false,
            message: "id not found",
        });
    }

    try {
        const book = await Book.findOne({ googleId });
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "הספר לא נמצא",
            });
        }

        if (req.body.price !== undefined) book.price = req.body.price;
        if (req.body.amountOfBooks !== undefined) book.amountOfBooks = req.body.amountOfBooks;

        await book.save();

        return res.status(200).json({
            success: true,
            message: "הספר עודכן בהצלחה",
            data: book,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "שגיאת שרת",
            error: err.message,
        });
    }
};
