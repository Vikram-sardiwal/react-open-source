function ProductSkeleton() {
  return (
    <div className="product-card product-skeleton" aria-hidden="true">
      <div className="product-card-image skeleton-image" />

      <div className="product-card-content">
        <div className="skeleton-category" />
        <div className="skeleton-title" />
        <div className="skeleton-price" />
        <div className="skeleton-details" />
      </div>
    </div>
  );
}

export default ProductSkeleton;