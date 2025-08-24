import React from 'react';
import './Header.css';
import {Link} from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <div className="header__container">

                {/* לוגו */}
                <div className="header__logo">
                    📚 <span>ספריית הזהב</span>
                </div>

                <nav className="header__nav">
                    <ul>
                        <li><Link to="/">בית</Link></li>
                        <li><Link to="/books">ספרים</Link></li>
                        <li><Link to="/categories">קטגוריות</Link></li>
                        <li><Link to="/about">אודות</Link></li>
                    </ul>
                </nav>

                <div className="header__actions">
                    <Link to="/cart" className="header__icon-btn" aria-label="עגלה">
                        🛒
                    </Link>
                    <Link to="/login" className="header__icon-btn" aria-label="התחברות">
                        👤
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
