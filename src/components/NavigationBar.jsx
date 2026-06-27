import { Link, useNavigate } from 'react-router-dom';

// NavigationBar — left brand, centered links, cart badge on the right.
// Students build this out section by section:
//   - Section 14: basic structure and links
//   - Section 17: cart badge wired to useState
//   - Section 37: Context API so badge reflects app-wide cart state
function NavigationBar({ cartCount = 0 }) {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          🎬 Summit Theater
        </Link>
      </div>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/account">Account</Link>
        <Link to="/api-lab">API Lab</Link>
      </nav>

      <div className="navbar-actions">
        <button
          className="cart-btn"
          onClick={() => navigate('/cart')}
          aria-label={`Cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
        >
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}

export default NavigationBar;
