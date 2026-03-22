import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Page</h2>
      <p>Scanned Product ID:</p>
      <strong>{id}</strong>
    </div>
  );
};

export default Product;
