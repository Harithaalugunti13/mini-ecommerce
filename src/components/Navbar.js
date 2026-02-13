import { Link } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

function Navbar({ logout, cartCount }) {
  return (
    <div className={styles.nav}>
      <h2>🛍 MyShop</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
