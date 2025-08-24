// src/components/Book/BookList.jsx
import React from "react";
import BookCard from "./BookCard";
import CategoryHeader from "../CategoryHeader/CategoryHeader";
import styles from "./BookList.module.css";

const BooksList = ({ books, categoryTitle = "ספרות כללית", categoryIcon = "book" }) => {
    return (
        <div className={styles.booksContainer}>
            <CategoryHeader title={categoryTitle} icon={categoryIcon} />
            
            <div className={styles.booksGrid}>
                {books.map(book => (
                    <BookCard key={book._id || book.googleId} book={book} />
                ))}
            </div>
        </div>
    );
};

export default BooksList;
