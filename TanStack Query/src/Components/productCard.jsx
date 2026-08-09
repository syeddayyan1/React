
const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "35px",
        width: "250px",
          }}
        
    >
      <img
        src={product.image}
        alt={product.title}
        width="150"
        height="150"
      />

      <h3>{product.title}</h3>

      <p>
        <strong>Price:</strong> ${product.price}
      </p>

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <button className="add-cart-btn">Add to Cart</button>
    </div>
  );
};

export default ProductCard;