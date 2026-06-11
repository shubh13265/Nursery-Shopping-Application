import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';
import CartItem from './CartItem';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Calculate total items in cart for the navbar
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://images.unsplash.com/photo-1593482892290-f54927eba704?auto=format&fit=crop&w=300&q=80", description: "Produces oxygen at night, improving air quality.", cost: "$15" },
        { name: "Spider Plant", image: "https://images.unsplash.com/photo-1616409204899-7f613c748286?auto=format&fit=crop&w=300&q=80", description: "Filters formaldehyde and xylene from the air.", cost: "$12" },
        { name: "Peace Lily", image: "https://images.unsplash.com/photo-1593482892601-529a674403cd?auto=format&fit=crop&w=300&q=80", description: "Removes mold spores and purifies the air.", cost: "$18" },
        { name: "Boston Fern", image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1c?auto=format&fit=crop&w=300&q=80", description: "Adds humidity to the air and removes toxins.", cost: "$20" },
        { name: "Rubber Plant", image: "https://images.unsplash.com/photo-1620127807580-eb28532982d5?auto=format&fit=crop&w=300&q=80", description: "Easy to care for and improves indoor air quality.", cost: "$17" },
        { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d736bb?auto=format&fit=crop&w=300&q=80", description: "Purifies the air and has healing properties for skin.", cost: "$14" }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://images.unsplash.com/photo-1611909023032-2d6b3134bcba?auto=format&fit=crop&w=300&q=80", description: "Calming scent, used in aromatherapy.", cost: "$20" },
        { name: "Jasmine", image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=300&q=80", description: "Sweet fragrance, promotes relaxation.", cost: "$18" },
        { name: "Rosemary", image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d736bb?auto=format&fit=crop&w=300&q=80", description: "Invigorating scent, often used in cooking.", cost: "$15" },
        { name: "Mint", image: "https://images.unsplash.com/photo-1600411833196-5a4477b64a1c?auto=format&fit=crop&w=300&q=80", description: "Refreshing aroma, used in teas and garnishes.", cost: "$12" },
        { name: "Lemon Balm", image: "https://images.unsplash.com/photo-1593482892290-f54927eba704?auto=format&fit=crop&w=300&q=80", description: "Citrusy scent, relieves stress and promotes sleep.", cost: "$14" },
        { name: "Hyacinth", image: "https://images.unsplash.com/photo-1616409204899-7f613c748286?auto=format&fit=crop&w=300&q=80", description: "Beautiful blooming flower with a strong, sweet scent.", cost: "$22" }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1611909023032-2d6b3134bcba?auto=format&fit=crop&w=300&q=80", description: "Thrives in low light and requires minimal watering.", cost: "$25" },
        { name: "Pothos", image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=300&q=80", description: "Tolerates neglect and can grow in various conditions.", cost: "$10" },
        { name: "Cast Iron Plant", image: "https://images.unsplash.com/photo-1593482892601-529a674403cd?auto=format&fit=crop&w=300&q=80", description: "Hardy plant that survives low light and infrequent watering.", cost: "$20" },
        { name: "Succulents", image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d736bb?auto=format&fit=crop&w=300&q=80", description: "Drought-tolerant plants with unique shapes and colors.", cost: "$18" },
        { name: "Aglaonema", image: "https://images.unsplash.com/photo-1620127807580-eb28532982d5?auto=format&fit=crop&w=300&q=80", description: "Requires minimal care and adds color to indoor spaces.", cost: "$22" },
        { name: "Jade Plant", image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1c?auto=format&fit=crop&w=300&q=80", description: "Succulent that needs infrequent watering and bright light.", cost: "$15" }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div>
      <div className="navbar">
        <div className="navbar-logo" onClick={() => window.location.reload()}>
           <span className="logo-icon">🌿</span>
           <div className="logo-text">
              <h3>Paradise Nursery</h3>
              <p>Where Green Meets Serenity</p>
           </div>
        </div>
        <div className="navbar-links">
          <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Plants</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(true); }}>
            <span className="cart-icon">🛒</span>
            {totalCartItems > 0 && <span className="cart-count">{totalCartItems}</span>}
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index} className="category-section">
              <h2 className="category-title">{category.category}</h2>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div key={plantIndex} className="product-card">
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <p className="product-cost">{plant.cost}</p>
                    <button 
                      className={`add-to-cart-btn ${isAddedToCart(plant.name) ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAddedToCart(plant.name)}
                    >
                      {isAddedToCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
