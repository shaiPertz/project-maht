import React from 'react';
import { Link } from 'react-router-dom';

const SeeMoreCard = ({ category, booksCount }) => {
    return (
        <Link 
            to={`/category/${encodeURIComponent(category)}`}
            className="group aspect-[3/4] bg-gradient-to-br from-slate-100 to-slate-200 hover:from-blue-50 hover:to-purple-50 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-slate-300 hover:border-blue-300"
        >
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 group-hover:from-blue-700 group-hover:to-purple-700 rounded-full p-4 mb-4 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                <svg 
                    className="w-8 h-8 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6" 
                    />
                </svg>
            </div>
            
            <div className="text-center px-4">
                <h3 className="text-lg font-bold text-slate-700 group-hover:text-blue-700 transition-colors duration-300 mb-2">
                    ראה עוד
                </h3>
                <p className="text-sm text-slate-500 group-hover:text-slate-600 transition-colors duration-300">
                    {booksCount} ספרים נוספים
                </p>
                
                <div className="mt-4 flex items-center justify-center text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                    <span className="text-sm font-medium">כל הספרים</span>
                    <svg className="w-4 h-4 mr-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12l4-4 4 4" />
                    </svg>
                </div>
            </div>
        </Link>
    );
};

export default SeeMoreCard;