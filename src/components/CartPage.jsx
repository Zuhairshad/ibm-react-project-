import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { incrementItem, decrementItem, removeItem } from '../store/cartSlice';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';

const CartPage = () => {
    const { items, totalQuantity } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalCost = items.reduce((total, item) => total + item.price * item.quantity, 0);

    const handleCheckout = () => {
        alert('Checkout functionality is coming soon!');
    };

    return (
        <div className="cart-page-container">
            <div className="container">
                <h1 className="page-title">Your Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="empty-cart glass-morphism">
                        <p>Your cart is empty.</p>
                        <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
                            <ArrowLeft size={18} />
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="cart-content">
                        <div className="cart-summary glass-morphism">
                            <div className="summary-details">
                                <p>Total Items: <strong>{totalQuantity}</strong></p>
                                <p>Total Cost: <strong>${totalCost}</strong></p>
                            </div>
                            <div className="summary-actions">
                                <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
                                    Continue Shopping
                                </button>
                                <button className="checkout-btn" onClick={handleCheckout}>
                                    Checkout
                                </button>
                            </div>
                        </div>

                        <div className="cart-items">
                            {items.map((item) => (
                                <div key={item.id} className="cart-item glass-morphism">
                                    <div className="cart-item-image">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="cart-item-details">
                                        <h3>{item.name}</h3>
                                        <p className="unit-price">Unit Price: ${item.price}</p>
                                        <p className="subtotal">Subtotal: ${item.price * item.quantity}</p>
                                        <div className="quantity-controls">
                                            <button onClick={() => dispatch(decrementItem(item.id))}>
                                                <Minus size={16} />
                                            </button>
                                            <span className="quantity">{item.quantity}</span>
                                            <button onClick={() => dispatch(incrementItem(item.id))}>
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <button className="delete-btn" onClick={() => dispatch(removeItem(item.id))}>
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
