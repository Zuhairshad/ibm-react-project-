import React from 'react';
import { useSelector } from 'react-redux';
import { ShoppingCart, Leaf } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const location = useLocation();

    if (location.pathname === '/') return null;

    return (
        <header className="header glass-morphism">
            <div className="container header-container">
                <Link to="/products" className="logo">
                    <Leaf className="logo-icon" />
                    <span>Paradise Nursery</span>
                </Link>
                <nav className="nav-links">
                    <Link to="/products">Plants</Link>
                    <Link to="/cart" className="cart-icon-container">
                        <ShoppingCart />
                        {totalQuantity > 0 && <span className="cart-count">{totalQuantity}</span>}
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
