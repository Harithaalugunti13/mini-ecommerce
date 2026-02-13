import { Link } from "react-router-dom";
import styles from "../styles/ProductCard.module.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt="" />
      <h4>{product.title}</h4>
      <p>₹{(product.price * 83).toFixed(0)}</p>
      <Link to={`/products/${product.id}`}>View</Link>
      <button onClick={() => addToCart(product)}>Add</button>
    </div>
  );
}

export default ProductCard;
