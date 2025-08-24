import React, { useState } from "react";
import styles from "./BookCard.module.css";

export default function BookCard({ book }) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    
    const {
        title,
        authors = [],
        price,
        image,
        isbn13,
        isbn10,
    } = book;

    const coverUrl =
        image ||
        (isbn13 && `https://covers.openlibrary.org/b/isbn/${isbn13}-L.jpg`) ||
        (isbn10 && `https://covers.openlibrary.org/b/isbn/${isbn10}-L.jpg`) ||
        "/images/placeholder-book.png";

    const handleAddToCart = () => {
        console.log("הוספה לעגלה:", title);
        // Add your cart logic here
    };

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
        console.log("עדכון מועדפים:", title);
    };

    return (
        <div className={styles.bookCard}>
            {/* Book Cover Section */}
            <div className={styles.imageContainer}>
                {!imageLoaded && !imageError && (
                    <div className={styles.imageLoader}>
                        <div className={styles.loadingPlaceholder}></div>
                    </div>
                )}
                
                <img
                    src={coverUrl}
                    alt={title}
                    className={`${styles.bookImage} ${imageLoaded ? styles.imageLoaded : ''}`}
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                        setImageError(true);
                        setImageLoaded(true);
                        e.currentTarget.src = "/images/placeholder-book.png";
                    }}
                />

                {/* Favorite Heart Icon */}
                <button 
                    className={`${styles.favoriteBtn} ${isFavorite ? styles.favorite : ''}`}
                    onClick={toggleFavorite}
                    aria-label="הוסף למועדפים"
                >
                    <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
                        <path
                            d="M17.612 2.414a5.5 5.5 0 0 0-7.778 0L10 2.25l-.834-.836a5.5 5.5 0 0 0-7.778 7.778l.834.836L10 17.806l7.778-7.778.834-.836a5.5 5.5 0 0 0 0-7.778z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill={isFavorite ? "currentColor" : "none"}
                        />
                    </svg>
                </button>
            </div>

            {/* Book Info Section */}
            <div className={styles.bookInfo}>
                <h3 className={styles.bookTitle}>
                    {title}
                </h3>
                
                <p className={styles.bookAuthor}>
                    {authors.length ? authors.join(", ") : "מחבר לא ידוע"}
                </p>

                {/* Bottom Section with Button and Price */}
                <div className={styles.bookFooter}>
                    <button 
                        className={styles.addButton}
                        onClick={handleAddToCart}
                    >
                        הוספה
                    </button>
                    
                    {price && (
                        <span className={styles.bookPrice}>
                            ₪{price.toFixed(0)}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
