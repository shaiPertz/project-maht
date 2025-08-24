
import React from 'react';
import { useBooks } from "../context/useBooks";
import BooksList from "../components/Book/BookList";

const Books = () => {
    const { books, loading } = useBooks();

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-slate-700 text-lg font-medium">טוען ספרים...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" style={{paddingTop: '80px'}}>
            <BooksList 
                books={books} 
                categoryTitle="כל הספרים"
                categoryIcon="library" 
            />
        </div>
    );
};

export default Books;