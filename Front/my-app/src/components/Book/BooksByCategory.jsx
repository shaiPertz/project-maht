import React from "react";
import { useBooks } from "../../context/useBooks";
import BookCard from "./BookCard";
import SeeMoreCard from "../SeeMoreCard";

const BooksByCategory = () => {
    const { books, loading } = useBooks();

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-slate-700 text-lg font-medium">טוען ספרים...</p>
            </div>
        </div>
    );

    const categories = [...new Set(books.flatMap(book => book.categories || []))];
    
    const getCategoryIcon = (categoryName) => {
        const icons = {
            'פופולריים': '🔥',
            'רומן': '💕',
            'מדע בדיוני': '🚀',
            'עיון': '🧠',
            'היסטוריה': '📜',
            'ביוגרפיה': '👤',
            'מדע': '🔬',
            'ילדים': '🌟',
            'שירה': '🎭',
            'מסתורין': '🔍'
        };
        return icons[categoryName] || '📖';
    };

    const popularBooks = books.slice(0, 11); // 11 ספרים (5 שורות של 2) + כרטיס "ראה עוד"
    const featuredCategories = [
        { name: "פופולריים", books: popularBooks, totalCount: books.length },
        ...categories.slice(0, 5).map(category => {
            const categoryBooks = books.filter(book => book.categories?.includes(category));
            return {
                name: category,
                books: categoryBooks.slice(0, 11), // 11 ספרים + כרטיס "ראה עוד"
                totalCount: categoryBooks.length
            };
        })
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4 py-8">
                <header className="text-center mb-16">
                    <h1 className="text-6xl font-bold text-slate-800 mb-6">
                        ספריית <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">הזהב</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        גלה את עולם הספרים המגוון שלנו - מרומנים קלאסיים ועד ספרי עיון מתקדמים
                    </p>
                </header>

                <div className="space-y-16">
                    {featuredCategories.map(({ name, books: categoryBooks, totalCount }) => {
                        if (categoryBooks.length === 0) return null;

                        const displayBooks = categoryBooks.slice(0, 11);
                        const remainingBooks = totalCount - displayBooks.length;

                        return (
                            <section key={name} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-slate-800 via-blue-900 to-purple-900 px-8 py-8">
                                        <div className="flex justify-between items-start">
                                            <div className="flex items-center gap-4">
                                                <div className="text-5xl">{getCategoryIcon(name)}</div>
                                                <div>
                                                    <h2 className="text-4xl font-bold text-white mb-2">
                                                        {name}
                                                    </h2>
                                                    <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                                                </div>
                                            </div>
                                            <div className="text-left text-blue-200">
                                                <div className="text-sm font-medium">סה"כ ספרים</div>
                                                <div className="text-2xl font-bold text-white">{totalCount}</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-blue-100 via-purple-50 to-blue-100"></div>
                                </div>
                                
                                <div className="p-8">
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                                        {displayBooks.map((book, index) => (
                                            <div key={book._id || book.googleId || index} 
                                                 className="transform transition-all duration-300"
                                                 style={{animationDelay: `${index * 0.1}s`}}>
                                                <BookCard book={book} />
                                            </div>
                                        ))}
                                        
                                        {remainingBooks > 0 && (
                                            <div className="transform transition-all duration-300"
                                                 style={{animationDelay: `${displayBooks.length * 0.1}s`}}>
                                                <SeeMoreCard 
                                                    category={name} 
                                                    booksCount={remainingBooks}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </div>

                <div className="mt-20 text-center bg-gradient-to-r from-white to-slate-50 rounded-3xl p-12 shadow-xl border border-slate-100">
                    <div className="max-w-2xl mx-auto">
                        <div className="text-6xl mb-6">🔍</div>
                        <h3 className="text-3xl font-bold text-slate-800 mb-4">לא מצאת מה שחיפשת?</h3>
                        <p className="text-slate-600 mb-8 text-lg">עיין בכל הקטגוריות שלנו או חפש ספר ספציפי</p>
                        <div className="flex gap-6 justify-center flex-wrap">
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
                                כל הספרים
                            </button>
                            <button className="border-2 border-slate-300 text-slate-700 px-10 py-4 rounded-2xl font-bold text-lg hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transform hover:-translate-y-1 transition-all duration-300">
                                כל הקטגוריות
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BooksByCategory;
