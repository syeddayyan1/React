export const fetchProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return data;
};