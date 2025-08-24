import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./Header";

import Home from './pages/Home';
import Books from './pages/Books';
import Categories from './pages/Categories';
import About from './pages/About';
import { BooksProvider } from './context/useBooks';

const App = () => {
    return (
        <BooksProvider>
        <Router>
            <Header />
            <main style={{ padding: '2rem' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/books" element={<Books />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
        </Router>
        </BooksProvider>
    );
};

export default App;
