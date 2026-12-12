import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from './cartSlice';
import { Link } from 'react-router-dom';

const products = [
  { id: 1, name: 'Monstera Deliciosa', price: 45000, category: 'Grandes', image: 'https://images.unsplash.com/photo-1614594970813-1b8e34839e20?w=200' },
  { id: 2, name: 'Palma Areca', price: 85000, category: 'Grandes', image: 'https://images.unsplash.com/photo-1597055181300-e363a9d699f1?w=200' },
  { id: 3, name: 'Sansevieria', price: 25000, category: 'Medianas', image: 'https://images.unsplash.com/photo-1593482892290-6a78d2c2e62e?w=200' },
  { id: 4, name: 'Potos', price: 18000, category: 'Medianas', image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a7b30?w=200' },
  { id: 5, name: 'Suculenta', price: 12000, category: 'Pequeñas', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200' },
  { id: 6, name: 'Cactus', price: 10000, category: 'Pequeñas', image: 'https://images.unsplash.com/photo-1518636539715-481546b9e696?w=200' }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [addedIds, setAddedIds] = React.useState([]);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    if (!addedIds.includes(product.id)) {
      setAddedIds([...addedIds, product.id]);
    }
  };

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="products-container">
      <nav>
        <h2 style={{color: '#90EE90'}}>🌿 Paradise Nursery</h2>
        <div>
          <Link to="/">Inicio</Link>
          <Link to="/productos">Plantas</Link>
          <Link to="/carrito" className="cart-icon">🛒 <span className="cart-count">{cartCount}</span></Link>
        </div>
      </nav>

      <h2>Nuestras Plantas</h2>
      
      {categories.map(category => (
        <div key={category} className="category">
          <h3>{category}</h3>
          <div className="products-grid">
            {products.filter(p => p.category === category).map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p>${product.price.toLocaleString()}</p>
                <button
                  className="add-btn"
                  onClick={() => handleAdd(product)}
                  disabled={addedIds.includes(product.id)}
                >
                  {addedIds.includes(product.id) ? '✓ Agregado' : 'Agregar al Carrito'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;