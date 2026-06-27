// CheckoutPage — students build the checkout form here.
// By end of course: .checkout-form with validation, loading state,
// confirmation state, and intentional post-purchase routing.

function CheckoutPage() {
  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>
      <form className="checkout-form">
        {/* TODO: add payment and contact fields with validation (section 45) */}
        <p className="starter-note">Checkout form coming soon — built in section 45.</p>
        <button type="submit" disabled>Place Order</button>
      </form>
    </div>
  );
}

export default CheckoutPage;
