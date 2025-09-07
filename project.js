import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

const ProductCard = ({ name, price, image, inStock, onAddToCart }) => (
  <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem' }}>
    <img src={image} alt={name} style={{ width: '100px' }} />
    <h3>{name}</h3>
    <p>₹{price}</p>
    {inStock ? (
      <button onClick={onAddToCart}>Add to Cart</button>
    ) : (
      <span style={{ color: 'red' }}>Out of Stock</span>
    )}
  </div>
);

const ProductList = ({ cartItems, setCartItems }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <ProductCard
          key={product.id}
          name={product.title}
          price={product.price}
          image={product.image}
          inStock={product.rating.count > 0}
          onAddToCart={() => handleAddToCart(product)}
        />
      ))}
    </div>
  );
};

const Cart = ({ cartItems }) => (
  <div>
    <h2>Your Cart</h2>
    {cartItems.length === 0 ? (
      <p>Cart is empty</p>
    ) : (
      cartItems.map((item, index) => (
        <div key={index}>
          <p>{item.title} - ₹{item.price}</p>
        </div>
      ))
    )}
  </div>
);

const CheckoutForm = () => {
  const [formData, setFormData] = useState({ address: '', payment: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed!\nAddress: ${formData.address}\nPayment: ${formData.payment}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <label>
        Address:
        <input name="address" value={formData.address} onChange={handleChange} required />
      </label>
      <br />
      <label>
        Payment Details:
        <input name="payment" value={formData.payment} onChange={handleChange} required />
      </label>
      <br />
      <button type="submit">Place Order</button>
    </form>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} style={{ width: '150px' }} />
      <p>₹{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
};

const Navigation = () => (
  <nav style={{ marginBottom: '1rem' }}>
    <Link to="/products">Products</Link> |{' '}
    <Link to="/cart">Cart</Link> |{' '}
    <Link to="/checkout">Checkout</Link>
  </nav>
);

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>
      <div style={{ padding: '1rem' }}>
        <Navigation />
        <Routes>
          <Route path="/products" element={<ProductList cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} />} />
          <Route path="/checkout" element={<CheckoutForm />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<p>Welcome to the E-Commerce Storefront</p>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;


