import React, { useEffect, useState } from 'react';
import '../HomePage.css';
import BooksList from "../components/Book/BookList";
import BooksByCategory from "../components/Book/BooksByCategory";


const Home = () => {

    return(
        <BooksByCategory/>
    )
};

export default Home;
