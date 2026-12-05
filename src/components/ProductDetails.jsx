import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loading from "./Loading.jsx";

function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [addedToCart, setAddedToCart] = useState(false);

  // tracks how many times user reties fetching product details
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setStatus("loading");

        setProduct(null);
        const response = await fetch(
          `https://fakestoreapi.com/products/${productId}`,
        );

        // handle unsuccessful http responses
        if (!response.ok) {
          throw new Error("Product not found");
        }

        //convert API response into javascript data
        setProduct(await response.json());

        // mark request as successful
        setStatus("success");
      } catch (error){
        console.error("Error fetching Product : ", error);
        // Display error UI instead of crashing
        setStatus("error");
      }
    };

    loadProduct();
    // retry when retryCount changes, fetch when productId changes
  }, [productId, retryCount]);

  if (status === "loading") {
    return <Loading />;
  }
  

  if (status === "error" || !product) {
    return (
      <main className="product-details">
        <div className="products-message" role="alert">
          <h1>Unable to load product</h1>
          <p>
            Something went wrong while fetching this product. Please try again.
          </p>

          <button
            type="button"
            onClick={() => setRetryCount((prev) => prev + 1)}
          >
            Try Again
          </button>

          <Link className="back-link" to="/">
            ← Back to products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-details">
      <Link className="back-link" to="/">
        ← Back to products
      </Link>
      <section className="product-details-card">
        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="product-details-content">
          <p className="product-category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-details-price">${product.price.toFixed(2)}</p>
          <p className="product-description">{product.description}</p>
          <div className="product-rating">
            <span aria-label={`${product.rating.rate} out of 5 stars`}>
              ★ {product.rating.rate}
            </span>
            <span>{product.rating.count} reviews</span>
          </div>
          <button
            className="add-to-cart-button"
            type="button"
            onClick={() => setAddedToCart(true)}
          >
            {addedToCart ? "Added to cart ✓" : "Add to Cart"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
