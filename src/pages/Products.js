import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="products-container">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Products;