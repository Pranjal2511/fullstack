import { useState } from 'react';
import Header from './components/header';
import Cart from './components/cart';
import ProductList from './components/ProductList';
import './App.css'; 

export default function App() {
  const [cart, setCart] = useState([]);
  const [totalAmt, setAmount] = useState(0);

  const product = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://th.bing.com/th/id/OIP.EA_8YDK_jPYhgOQqc_q4TgHaF3?w=217&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 2,
      name: "Mobile Phone",
      price: 5000,
      image: "https://th.bing.com/th/id/OIP.y3dfC0ymsBf5WlBpliOLBgHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 3,
      name: "Speaker",
      price: 500,
      image: "https://th.bing.com/th/id/OIP.TzYNbKSc-CTLRGYlgfQj0AHaI9?w=156&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    }
  ];

  function addToCart(product) {
    setCart([...cart, product]);
    setAmount(totalAmt + product.price);
  }

  function removeFromCart(index) {
    const updatecart = cart.filter((_, i) => i !== index);
    setCart(updatecart);
  }

  const total = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div>
      <Header cartCount={cart.length} />


      <div className="search-box">
        <input type="text" placeholder="Search product" />
        <button>Search</button>
      </div>

      <ProductList product={product} addToCart={addToCart} />

      <Cart
        cart={cart}
        removeProduct={removeFromCart}
        totalAmount={total}
      />
    </div>
  );
}