
const ProductCard = ({ product }) => {
    return (
      
<div className="product-card">
            
    <div className="product-image">
        <img src={product.image} alt={product.title} />
    </div>

    <div className="product-info">
                
        <p className="product-category">{product.category}</p>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price}</p>
        <button className="product-button">
          Add to Cart
        </button>
                
    </div>
            
</div>
  );
};

export default ProductCard;