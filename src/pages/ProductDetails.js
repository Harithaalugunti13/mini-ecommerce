import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "../styles/Page.module.css";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h2 className={styles.center}>Loading...</h2>;

  return (
    <div className={styles.details}>
      <img src={product.image} alt="" />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>₹{(product.price * 83).toFixed(0)}</h3>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetails;
