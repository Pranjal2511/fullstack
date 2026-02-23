export default function Header({ cartCount }) {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          src="https://www.bing.com/th/id/OIP.83xk2Me5b5C07gLl9EDLEgHaHa?w=199&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2"
          alt="Ecom Logo"
          className="logo-img"
        />
        <h2>React Demo App</h2>
      </div>

      <p>Cart Item: {cartCount}</p>
    </div>
  );
}