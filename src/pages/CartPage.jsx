// CartPage — students build the cart summary here.
// By end of course: .cart-summary, line items, subtotal + tax + total,
// empty-cart state, and a link to /checkout.

function CartPage() {
  return (
    <div className="page cart-page">
      <h1>Your Cart</h1>
      <div className="cart-summary">
        {/* TODO: render cart items (section 47) */}
        <p className="cart-empty">Your cart is empty. <a href="/">Browse movies</a> to add tickets.</p>
      </div>
    </div>
  );
}

export default CartPage;
