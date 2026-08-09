import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../Api/productsApi";
import ProductCard from "./productCard";

const Products = () => {
  const {data,isLoading,isError,error} = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>{error.message}</h1>;
  }

  return (
      <div className="products-grid">
     {
     data.map((product)=> (<ProductCard key={product.id} product={product}/>
     ))
     }
      </div>
  );
};

export default Products;