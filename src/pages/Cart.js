import styles from "../styles/Page.module.css";

function Cart({ cart }) {
  const total = cart.reduce((sum, item) =>
    sum + item.price * 83 * item.qty, 0);

  return (
    <div className={styles.cart}>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <h4>{item.title}</h4>
              <p>Qty: {item.qty}</p>
              <p>₹{(item.price * 83 * item.qty).toFixed(0)}</p>
            </div>
          ))}
          <h2>Total: ₹{total.toFixed(0)}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;
