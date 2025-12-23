import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { plants } from '../data/plants';
import { Plus } from 'lucide-react';

const ProductList = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    const categories = [...new Set(plants.map((plant) => plant.category))];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const isItemInCart = (id) => {
        return cartItems.some((item) => item.id === id);
    };

    return (
        <div className="product-list-container">
            <div className="container">
                <h1 className="page-title">Our Beautiful Plants</h1>

                {categories.map((category) => (
                    <section key={category} className="category-section">
                        <h2 className="category-name">{category} Plants</h2>
                        <div className="plants-grid">
                            {plants
                                .filter((plant) => plant.category === category)
                                .map((plant) => (
                                    <div key={plant.id} className="plant-card glass-morphism">
                                        <div className="plant-image-container">
                                            <img src={plant.image} alt={plant.name} className="plant-image" />
                                        </div>
                                        <div className="plant-info">
                                            <h3 className="plant-name">{plant.name}</h3>
                                            <p className="plant-description">{plant.description}</p>
                                            <p className="plant-price">${plant.price}</p>
                                            <button
                                                className="add-to-cart-btn"
                                                disabled={isItemInCart(plant.id)}
                                                onClick={() => handleAddToCart(plant)}
                                            >
                                                {isItemInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
