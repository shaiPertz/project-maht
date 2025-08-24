// src/context/useBooks.jsx
import { createContext, useContext, useEffect, useState } from "react";


// יצירת הקונטקסט
const BooksContext = createContext();

// ספק (Provider) שיעטוף את האפליקציה או חלק ממנה
export const BooksProvider = ({ children }) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // בקשת הספרים מהשרת פעם אחת כשנטען
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const res = await fetch("api/books");
                 const data = await res.json();
                 setBooks(data.data);
            } catch (err) {
                console.error("שגיאה בשליפת ספרים:", err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // החזרת הקונטקסט לכל הילדים
    return (
        <BooksContext.Provider value={{ books, loading }}>
            {children}
        </BooksContext.Provider>
    );
};

// הוק מותאם כדי שיהיה קל להשתמש בו
export const useBooks = () => useContext(BooksContext);
