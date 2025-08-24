import React from "react";
import styles from "./CategoryHeader.module.css";

export default function CategoryHeader({ title = "ספרות כללית", icon = "book" }) {
    const renderIcon = () => {
        switch (icon) {
            case "book":
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={styles.icon}>
                        <path
                            d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M6.5 2H20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5H20"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                );
            case "library":
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={styles.icon}>
                        <path
                            d="m16 6 4 14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M12 6v14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="m8 6-4 14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M4 4h16"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                );
            default:
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={styles.icon}>
                        <path
                            d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M6.5 2H20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5H20"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                );
        }
    };

    return (
        <div className={styles.categoryHeader}>
            <div className={styles.headerContent}>
                {renderIcon()}
                <h2 className={styles.categoryTitle}>
                    {title}
                </h2>
            </div>
            <div className={styles.divider}></div>
        </div>
    );
}