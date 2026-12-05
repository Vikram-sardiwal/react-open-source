import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "./Loading.jsx";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  // used to trigger another API request when user clicks try again
  const [retryCount,setRetryCount] = useState(0);

  useEffect(() => {
    const loadProducts = async () => {
      setStatus("loading");
      setProducts([]);
      try {
        // make API request to fetch all the products
        const response = await fetch(PRODUCTS_URL);

        //fetch only rejects automatically network errors
        // we will manually handle http errors such as 400 and 500
        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();
        setProducts(data);
        setStatus("success");
      } catch (error){
        setStatus("error");
      }
    };

    loadProducts();
  }, [retryCount]);

  return (
    <main className="products-page">
      <section className="products-hero">
        <p className="eyebrow">Curated essentials</p>
        <h1>Find something you&apos;ll love.</h1>
        <p>Browse our collection and select a product to see all the details.</p>
      </section>

      {status === "loading" && <Loading />}
      {status === "error" && (
        <div className="products-message" role="alert">
          <p>We couldn&apos;t load the products. Please Check your connection and try again.</p>

          <button 
          type="button"
          onClick={() => setRetryCount((prev) => prev + 1)}>
            Try Again
          </button>
        </div>
      )}
      {status === "success" && (
        <section className="product-grid" aria-label="Products">
          {products.map((product) => (
            <Link
              className="product-card"
              to={`/products/${product.id}`}
              key={product.id}
            >
              <div className="product-card-image">
                <img src={product.image} alt="" />
              </div>
              <div className="product-card-content">
                <p className="product-category">{product.category}</p>
                <h2>{product.title}</h2>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <span className="view-product">View details <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}

export default ProductList;
